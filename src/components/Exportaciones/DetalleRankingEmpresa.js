import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, dataDEFAULT, dataURL, FN_UPDATE_OBJ_PARAM, FN_DEVOLVER_OBJ_PARAM, FN_DEVOLVER_PATH_PARAM, FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, MENSAJE_SIN_RESULTADOS, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_ANIO, ACTUALIZADO_AL_MES_F, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, API_URL, SEPARADOR, FN_FORMATEAR_NUMERO, MOSTRAR_REGISTROS, MOSTRAR_REGISTROS_DEF, NADM1ESTILOS, NP1ESTILOS, FN_GENERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03, FN_FORMATEAR_NUMERO_VAR_FOB } from '../../Constantes';
import Filtro from '../Filtros/FiltroExpRankingEmp';
import TituloData from '../Comunes/TituloData';
import ParamsData from '../Comunes/Params';
import TabExpoEmpresa from '../Tabs/TabExpoEmpresa';
import HeaderReportesB from '../Comunes/HeaderReportesB';
import FooterSesion from '../Comunes/FooterSesion';
import MenuLateral from '../Comunes/MenuLateral';
import { BrowserRouter as Router, Link } from "react-router-dom";
import $ from "jquery";
import { json2excel } from '../../utils/json2excel';
import ReactHTMLTableToExcel from 'react-html-table-to-excel';
//Google Analytics
import ReactGA from 'react-ga';

//Google Analytics
var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
//ReactGA.initialize('UA-8757140-5');
// ReactGA.initialize(CodigoGoogleAnalytics);
// ReactGA.pageview(window.location.pathname);

export default class DetalleRankingEmpresa extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            Lista: []
            , ListaParcial: []
            , resultado: []
            , resultadoTotales: []
            , resultadoPartidas: []
            , MostrarRegistros: []
            , ValorOpcion: ""
            , option: 'AGPais'
            , col3: "Empresa▲"
            , col5: "Valor FOB USD▼"
            , dRegresar: "Volver >>>"
            , Ocultar: "true"
            , dFOB: ""
            , dPESONETO: ""
            , dContribucion_PesoNeto: ""
            , dContribucion_ValorFOB: ""
            , dAMPesoNeto: ""
            , dAMValorFOB: ""
            , dTOTALPesoNeto: ""
            , dTOTALValorFOB: ""
            , dRegistrosMostrados: 0
            , dMesInicial: ""
            , dMesFin: ""
            , dAnio: ""
            , dCodigoPartida: ""
            , dDescripcionPartida: ""
            , dCodigoPais: ""
            , dPais: ""
            , dCodigoUbigeo: ""
            , dUbigeo: ""
            , dDatoFiltro: ""
            , dTipoDatoFiltro: ""
            , valoresURL: [{
                CodigoPaisURL: ""
                , PaisURL: ""
                , TipoProcesoURL: ""
                , AnioURL: ""
                , MesInicialURL: ""
                , MesFinURL: ""
                , CodigoSectorURL: ""

                , CodigoPartidaURL: ""
                , PartidaURL: ""
                , BloqueURL: ""
                , CodigoUbigeoURL: ""
                , AnioInicialURL: ""
                , AnioFinalURL: ""
                , IndicadorURL: ""
                , urlPag: ""
            }]
            , msgGeneralReporte: ''
            , dAMValorFOBVAR: ''
            , dTOTALValorFOBVAR: ''
            , dContribucion_ValorFOBVAR: ''
            , audit: {}
            , paramsUrl: {
                filtro_pais: ""
                , filtro_anioinicio: ""
                , filtro_mesinicio: ""
                , filtro_aniofin: ""
                , filtro_mesfin: ""
                , filtro_sector: ""
                , filtro_sectorcompleto: ""
                , filtro_sector_promperu: ""
                , filtro_sector_promperu_completo: ""
                , filtro_grupo: ""
                , filtro_grupo_descripcion: ""
                , filtro_partida: ""
                , filtro_partidadescripcion: ""
                , filtro_ruc: ""
                , filtro_rucdescripcion: ""
                , filtro_bloque: ""
                , filtro_bloque_descripcion: ""
                , filtro_fob: null
                , filtro_opcion: ""
                , filtro_opcion_data: ""
                , filtro_page_nivel: 0
                , filtro_page_path: ""
                , filtro_page_direccion: ""
                , filtro_ubigeo: ""
                , filtro_ubigeodescripcion: ""
            },
        }
        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnExportaDatos = this.fnExportaDatos.bind(this);
        this.fnDevolverSearch = this.fnDevolverSearch.bind(this);
        this.fnChangeControl = this.fnChangeControl.bind(this);
        this.fnChangeControlInput = this.fnChangeControlInput.bind(this);


    }

    componentDidMount() {

        const Script08 = document.createElement("script");
        Script08.src = "js/utils.js";
        Script08.async = true;
        document.body.appendChild(Script08);

        this.setState({
            MostrarRegistros: MOSTRAR_REGISTROS
            , ValorOpcion: MOSTRAR_REGISTROS_DEF
        });
        document.body.className = "hold-transition sidebar-mini layout-fixed";
        var datosSession = FN_RECUPERA_TOKEN();

        if (datosSession == null) {
            alert("Sesión expirada, por favor vuelva a ingresar sus credenciales");
            window.location.href = '/login';
            // const spinner = document.getElementById("spinner");
            // spinner.removeAttribute('hidden');
            // $("#div_mensaje_spinner").html("Sesión expirada, por favor vuelva a ingresar sus credenciales");
            // setTimeout(function () {
            //     window.location.href = '/login';
            // }, 2000);
        }
        else {
            var vUSUARIO = datosSession.username;
            var vCODIGO_OPCION = "REPORTES";
            var vCODIGO_PAGINA = "EXP_RAN_POR_EMPRESA";
            var vCODIGO_SUBPAGINA = "";

            // //Google Analytics
            // var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
            // //ReactGA.initialize('UA-8757140-5');
            ReactGA.initialize(CodigoGoogleAnalytics);
            // ReactGA.pageview(window.location.pathname + window.location.search + vUSUARIO);

            let audit = {
                vUSUARIO,
                vCODIGO_OPCION,
                vCODIGO_PAGINA,
                vCODIGO_SUBPAGINA,
                vURL: `${API_URL}user/RegistrarAuditoria`
            }

            FN_GENERA_AUDITORIA(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);

            //this.fnConsultarFiltros("1", "I");

            setTimeout(function () {
                /* Ponga todo su código aquí, que desea ejecutar después de un tiempo de retraso. */
                /* alert("La alerta se muestra después de 5 segundos de retraso.") */
            }, 5000);

            fnRegistrarAuditoriaGlobal(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);
            // this.fnObtenerParametroMsgGeneralReporte();

            var vURL = decodeURIComponent(this.props.location.search.substring(1));
            let dataPage = FN_DEVOLVER_OBJ_PARAM(vURL);

            var paramsUrl = {
                filtro_anio: (dataPage.pAnio == "" || dataPage.pAnio == undefined) ? ACTUALIZADO_AL_ANIO : dataPage.pAnio
                , filtro_anioinicio: dataPage.pAnioInicioFiltro
                , filtro_mesinicio: (dataPage.pMesInicioFiltro == "" || dataPage.pMesInicioFiltro == undefined) ? dataDEFAULT.MES_INICIO : dataPage.pMesInicioFiltro
                , filtro_aniofin: dataPage.pAnioFinFiltro
                , filtro_mesfin: (dataPage.pMesFinFiltro == "" || dataPage.pMesFinFiltro == undefined) ? ACTUALIZADO_AL_MES_F : dataPage.pMesFinFiltro
                , filtro_sector: dataPage.pSector
                , filtro_sectorcompleto: dataPage.pSectorDescripcion

                , filtro_sector_promperu: (dataPage.pSectorPromperu == "" || dataPage.pSectorPromperu == undefined) ? "00" : dataPage.pSectorPromperu
                , filtro_sector_promperu_completo: (dataPage.pSectorPromperuDescripcion == "" || dataPage.pSectorPromperuDescripcion == undefined) ? "" : dataPage.pSectorPromperuDescripcion

                , filtro_pais: (dataPage.pPaisFiltro == "" || dataPage.pPaisFiltro == undefined) ? "" : dataPage.pPaisFiltro
                , filtro_pais_descripcion: (dataPage.pPaisDescripcionFiltro == "" || dataPage.pPaisDescripcionFiltro == undefined) ? "00" : dataPage.pPaisDescripcionFiltro
                , filtro_grupo: (dataPage.pGrupo == "" || dataPage.pGrupo == undefined) ? "00" : dataPage.pGrupo
                , filtro_grupo_descripcion: dataPage.pGrupoDescripcion
                , filtro_partida: dataPage.pPartidaFiltro
                , filtro_partidadescripcion: dataPage.pPartidaDescripcionFiltro
                , filtro_ruc: dataPage.pRucFiltro
                , filtro_rucdescripcion: dataPage.pRucDescripcionFiltro

                , filtro_bloque: dataPage.pBloque
                , filtro_bloque_descripcion: dataPage.pBloqueDescripcion
                , filtro_fob: dataPage.pFob


                , filtro_tamanio: (dataPage.pTamanioEmpresa == "" || dataPage.pTamanioEmpresa == undefined) ? "00" : dataPage.pTamanioEmpresa
                , filtro_tamanio_descripcion: (dataPage.pTamanioEmpresaDescripcion == "" || dataPage.pTamanioEmpresaDescripcion == undefined) ? "" : dataPage.pTamanioEmpresaDescripcion
                , filtro_fiscal: (dataPage.pFiscal == "" || dataPage.pFiscal == undefined) ? "false" : dataPage.pFiscal


                , filtro_ubigeo: (dataPage.pUbigeo == "" || dataPage.pUbigeo == undefined) ? "00" : dataPage.pUbigeo
                , filtro_ubigeodescripcion: dataPage.pUbigeoDescripcion
                , filtro_opcion: dataPage.pOpcionFiltroData
                , filtro_opcion_data: dataPage.pOpcionFiltroData
                , filtro_page_nivel: dataPage.pPageNivel == undefined ? 0 : dataPage.pPageNivel
                , filtro_page_path: (dataPage.pPagePath == undefined || dataPage.pPagePath == "") ? "detRankingEmpresa" : FN_DEVOLVER_PATH_PARAM(dataPage.pPagePath, "detRankingEmpresa", dataPage.pPageNivel, dataPage.pPageDireccion)
                , filtro_page_direccion: dataPage.pPageDireccion
                , flag_partida: (dataPage.pFlagPartida == undefined) ? false : dataPage.pFlagPartida
                , flag_empresa: (dataPage.pFlagEmpresa == undefined) ? false : dataPage.pFlagEmpresa
            }
            this.setState({
                paramsUrl, audit
            }, async () => {
                if (vURL)
                    this.fnConsultarFiltros("1", "J", 'init');
            });

        }
    }

    fnDevolverSearch(pAnio, pMesInicial, pMesFinal) {
        let urlPag = this.state.valoresURL[0].urlPag;
        var vSeparador = SEPARADOR;
        var vTrama = "";
        vTrama = vTrama +
            pAnio + vSeparador +
            pMesInicial + vSeparador +
            pMesFinal + vSeparador +
            urlPag;

        return encodeURIComponent(vTrama);
    }


    fnDevolverSearch03(pRuc, pRazonSocial, pPartida, pPartidaDescripcion, pCodigoUbigeo, pUbigeo, pParametro01, pParametro02) {

        var vURL = decodeURIComponent(this.props.location.search.substring(1));

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaFiltro, this.state.paramsUrl.filtro_partida);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaDescripcionFiltro, this.state.paramsUrl.filtro_partidadescripcion);




        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucFiltro, pRuc);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucDescripcionFiltro, pRazonSocial);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisFiltro, this.state.paramsUrl.filtro_pais);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisDescripcionFiltro, this.state.paramsUrl.filtro_pais_descripcion);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnio, this.state.paramsUrl.filtro_anio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnioInicioFiltro, this.state.paramsUrl.filtro_anioinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesInicioFiltro, this.state.paramsUrl.filtro_mesinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnioFinFiltro, this.state.paramsUrl.filtro_aniofin);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesFinFiltro, this.state.paramsUrl.filtro_mesfin);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iSector, this.state.paramsUrl.filtro_sector);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iSectorDescripcion, this.state.paramsUrl.filtro_sectorcompleto);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iSectorPromperu, this.state.paramsUrl.filtro_sector_promperu);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iSectorPromperuDescripcion, this.state.paramsUrl.filtro_sector_promperu_completo);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iGrupo, this.state.paramsUrl.filtro_grupo);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iGrupoDescripcion, this.state.paramsUrl.filtro_grupo_descripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFob, this.state.paramsUrl.filtro_fob);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iUbigeo, this.state.paramsUrl.filtro_ubigeo);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iUbigeoDescripcion, this.state.paramsUrl.filtro_ubigeodescripcion);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iTamanioEmpresa, this.state.paramsUrl.filtro_tamanio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iTamanioEmpresaDescripcion, this.state.paramsUrl.filtro_tamanio_descripcion);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFiscal, this.state.paramsUrl.filtro_fiscal);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iBloque, this.state.paramsUrl.filtro_bloque);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iBloqueDescripcion, this.state.paramsUrl.filtro_bloque_descripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPagePath, this.state.paramsUrl.filtro_page_path);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageDireccion, dataURL.DIRECCION_SIGUIENTE);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageNivel, parseInt(this.state.paramsUrl.filtro_page_nivel, 0) + 1);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFlagEmpresa, this.state.paramsUrl.flag_empresa);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFlagPartida, this.state.paramsUrl.flag_partida);
        return encodeURIComponent(vURL);



        // var vAnio = document.getElementById("FIL_anioinicio").value;
        // var vMesInicial = document.getElementById("FIL_mesinicio").value;
        // var vMesFin = document.getElementById("FIL_mesfin").value;
        // var vPais = document.getElementById("FIL_Pais").value;
        // let urlPag = this.state.valoresURL[0].urlPag;
        // var vSeparador = SEPARADOR;

        // var vTrama = "";
        // vTrama = vTrama +
        //     pRuc + vSeparador +
        //     pRazonSocial + vSeparador +
        //     pPartida + vSeparador +
        //     pPartidaDescripcion + vSeparador +
        //     pCodigoUbigeo + vSeparador +
        //     pUbigeo + vSeparador +
        //     pParametro01 + vSeparador +
        //     pParametro02 + vSeparador +
        //     vAnio + vSeparador +
        //     vMesInicial + vSeparador +
        //     vMesFin + vSeparador +
        //     vPais + vSeparador +
        //     urlPag;

        // return encodeURIComponent(vTrama);
    }

    // fnRegistrarAuditoria(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA) {
    //     const url = `${API_URL}user/RegistrarAuditoria`;

    //     axios.post(url,
    //         {
    //             "UsuarioAuditoria": vUSUARIO
    //             , "CodigoOpcionAuditoria": vCODIGO_OPCION
    //             , "CodigoPaginaAuditoria": vCODIGO_PAGINA
    //             , "CodigoSubPaginaAuditoria": vCODIGO_SUBPAGINA
    //         }
    //         , { headers: { 'Accept': 'application/json' } })
    //         .then((data) => {

    //             if (data.data.CODIGO_ERROR == "0") {
    //                 // alert("Auditoria correcta...");
    //             }
    //         })
    //         .catch(function (error) {
    //             console.log(error);
    //             alert('Error de comunicación');
    //         });
    // }

    fnConsultarFiltros = (pPaginacion, tipo, params) => {
        if (params != 'init')
            fnRegistrarAuditoriaConsulta(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_BUSCAR, this.state.paramsUrl);

        this.state.Lista = [];
        this.state.ListaParcial = [];

        const url = `${API_URL}Exportaciones/ExportacionRankingEmpresaListar`;

        var vCodigoPais = this.state.paramsUrl.filtro_pais //"";
        var vCodigoPartida = this.state.paramsUrl.filtro_partida //"";
        var vDescripcionPartida = this.state.paramsUrl.filtro_partidadescripcion //"";
        var vCodigoUbigeo = this.state.paramsUrl.filtro_ubigeo //"";
        var vUbigeo = this.state.paramsUrl.filtro_ubigeodescripcion //"";
        // var jUbigeo =               this.state.paramsUrl.filtro_pais //"";
        var vAnioInicial = this.state.paramsUrl.filtro_anio //"";
        var vMesInicial = this.state.paramsUrl.filtro_mesinicio //"";
        var vMesFinal = this.state.paramsUrl.filtro_mesfin //"";
        var vValorFOB = this.state.paramsUrl.filtro_fob //"";
        var vCodigoGrupo = this.state.paramsUrl.filtro_grupo //"";
        var vCodigoSector = this.state.paramsUrl.filtro_sector //"";
        var vCodigoSectorPP = this.state.paramsUrl.filtro_sector_promperu //""; 
        var vUbigeoFiscal = this.state.paramsUrl.filtro_fiscal == "true" //"";
        var vTamanioEmpresa = this.state.paramsUrl.filtro_tamanio   //"";
        var vExportacionExcel = "N";


        // if (tipo == "I") {
        //     vCodigoPais = "00";  
        //     vCodigoPartida = "00";
        //     vDescripcionPartida = "";
        //     vAnioInicial = this.state.valoresURL[0].AnioURL; 
        //     vMesInicial = this.state.valoresURL[0].MesInicialURL; 
        //     vMesFinal = this.state.valoresURL[0].MesFinURL;
        //     vValorFOB = "00";
        //     vCodigoUbigeo = "00";
        //     vUbigeo = "Todos los ubigeos";
        //     vCodigoGrupo = "00";
        //     vCodigoSector = "00";
        //     vCodigoSectorPP = "00";
        // }

        // if (tipo == "C") {
        this.setState({ ValorOpcion: MOSTRAR_REGISTROS_DEF });
        //     vCodigoPais = document.getElementById("FIL_Pais").value;
        //     vCodigoPartida = document.getElementById("FIL_codigoPartida").value;
        //     vDescripcionPartida = document.getElementById("FIL_descripcionPartida").value;
        //     vValorFOB = document.getElementById("FIL_valorFOB").value;
        //     vCodigoUbigeo = document.getElementById("FIL_Ubigeo").value;
        //     jUbigeo = document.getElementById("FIL_Ubigeo");
        //     vUbigeo = jUbigeo.options[jUbigeo.selectedIndex].text;
        //     vAnioInicial = document.getElementById("FIL_anioinicio").value;
        //     vMesInicial = document.getElementById("FIL_mesinicio").value;
        //     vMesFinal = document.getElementById("FIL_mesfin").value;
        //     vCodigoGrupo = document.getElementById("FIL_grupo").value;
        //     vCodigoSector = document.getElementById("FIL_sector").value;
        //     vCodigoSectorPP = document.getElementById("FIL_sectorPP").value;
        // }

        // if (tipo == "J") {
        //     this.setState({ ValorOpcion: MOSTRAR_REGISTROS_DEF });
        //     vCodigoPais = document.getElementById("FIL_Pais").value;
        //     vCodigoPartida = this.state.valoresURL[0].CodigoPartidaURL;
        //     vDescripcionPartida = this.state.valoresURL[0].PartidaURL;
        //     vValorFOB = document.getElementById("FIL_valorFOB").value;
        //     vCodigoUbigeo = this.state.valoresURL[0].CodigoUbigeoURL;
        //     jUbigeo = document.getElementById("FIL_Ubigeo");
        //     vUbigeo = jUbigeo.options[jUbigeo.selectedIndex].text;
        //     vAnioInicial = this.state.valoresURL[0].AnioURL;
        //     vMesInicial = "01";
        //     vMesFinal = "01";
        //     vCodigoGrupo = document.getElementById("FIL_grupo").value;
        //     vCodigoSector = document.getElementById("FIL_sector").value;
        //     vCodigoSectorPP = document.getElementById("FIL_sectorPP").value;
        // }

        // if (tipo == "P") {
        //     this.setState({ ValorOpcion: MOSTRAR_REGISTROS_DEF });
        //     vCodigoPais = this.state.valoresURL[0].CodigoPaisURL;
        //     vCodigoPartida = document.getElementById("FIL_codigoPartida").value;
        //     vDescripcionPartida = document.getElementById("FIL_descripcionPartida").value;
        //     vValorFOB = document.getElementById("FIL_valorFOB").value;
        //     vCodigoUbigeo = document.getElementById("FIL_Ubigeo").value;
        //     jUbigeo = document.getElementById("FIL_Ubigeo");
        //     vUbigeo = jUbigeo.options[jUbigeo.selectedIndex].text;
        //     vAnioInicial = this.state.valoresURL[0].AnioURL;
        //     vMesInicial = this.state.valoresURL[0].MesInicialURL;
        //     vMesFinal = this.state.valoresURL[0].MesFinURL;
        //     vCodigoGrupo = document.getElementById("FIL_grupo").value;
        //     vCodigoSector = document.getElementById("FIL_sector").value;
        //     vCodigoSectorPP = document.getElementById("FIL_sectorPP").value;
        // }


        // if (tipo == "Q") {
        //     this.setState({ ValorOpcion: MOSTRAR_REGISTROS_DEF });
        //     vCodigoPais = document.getElementById("FIL_Pais").value;
        //     vCodigoPartida = document.getElementById("FIL_codigoPartida").value;
        //     vDescripcionPartida = document.getElementById("FIL_descripcionPartida").value;
        //     vValorFOB = document.getElementById("FIL_valorFOB").value;
        //     vCodigoUbigeo = document.getElementById("FIL_Ubigeo").value;
        //     jUbigeo = document.getElementById("FIL_Ubigeo");
        //     vUbigeo = jUbigeo.options[jUbigeo.selectedIndex].text;
        //     vAnioInicial = this.state.valoresURL[0].AnioURL;
        //     vMesInicial = this.state.valoresURL[0].MesInicialURL;
        //     vMesFinal = this.state.valoresURL[0].MesFinURL;
        //     vCodigoGrupo = document.getElementById("FIL_grupo").value;
        //     vCodigoSector = this.state.valoresURL[0].CodigoSectorURL;
        //     vCodigoSectorPP = document.getElementById("FIL_sectorPP").value;
        // }

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');
        let paramsUrl = this.state.paramsUrl;
        paramsUrl.flag_partida = paramsUrl.filtro_partida != "";
        paramsUrl.flag_empresa = paramsUrl.filtro_ruc != "";

        this.setState({
            paramsUrl
        });
        axios.post(url,
            {
                CodigoPaisConsulta: vCodigoPais,
                Partida: vCodigoPartida,
                Anio1Consulta: vAnioInicial,
                Mes1Consulta: vMesInicial,
                Mes2Consulta: vMesFinal,
                ValorFOB: vValorFOB,
                CodigoUbigeo: vCodigoUbigeo,
                CodigoGrupo: vCodigoGrupo,
                CodigoSector: vCodigoSector,
                CodigoSectorPromperu: vCodigoSectorPP,
                UbigeoFiscal: vUbigeoFiscal,
                TamanioEmpresa: vTamanioEmpresa,
                ExportacionExcel: vExportacionExcel
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {
                this.setState({
                    resultado: datos.data.vResult
                    , resultadoTotales: datos.data.vResultTotales
                });

                this.setState({ dCodigoPartida: vCodigoPartida });
                this.setState({ dDescripcionPartida: vDescripcionPartida });

                this.setState({ dAnio: vAnioInicial });
                this.setState({ dMesInicial: vMesInicial });
                this.setState({ dMesFin: vMesFinal });

                this.setState({ dCodigoUbigeo: vCodigoUbigeo });
                this.setState({ dUbigeo: vUbigeo });

                var vContribucion_PesoNeto = "";
                var vContribucion_ValorFOB = "";
                var vAMPesoNeto = "";
                var vAMValorFOB = "";
                var vTOTALPesoNeto = "";
                var vTOTALValorFOB = "";
                let vContribucion_ValorFOBVAR = "";
                let vAMValorFOBVAR = "";
                let vTOTALValorFOBVAR = "";

                if (this.state.resultado.length > 0) {
                    vContribucion_PesoNeto = this.state.resultadoTotales[0].CONTRIBUCION_PESONETO;
                    vContribucion_ValorFOB = this.state.resultadoTotales[0].CONTRIBUCION_FOB;
                    vAMPesoNeto = this.state.resultadoTotales[0].TOTAL_PESONETO_AM;
                    vAMValorFOB = this.state.resultadoTotales[0].TOTAL_FOB_AM;
                    vTOTALPesoNeto = this.state.resultadoTotales[0].TOTAL_PESONETO;
                    vTOTALValorFOB = this.state.resultadoTotales[0].TOTAL_FOB;
                    vAMValorFOBVAR = this.state.resultadoTotales[0].TOTAL_FOB_VAR_AM;
                    vContribucion_ValorFOBVAR = this.state.resultadoTotales[0].CONTRIBUCION_FOB_VAR;
                    vTOTALValorFOBVAR = this.state.resultadoTotales[0].TOTAL_FOB_VAR;

                    this.setState({ dContribucion_PesoNeto: vContribucion_PesoNeto });
                    this.setState({ dContribucion_ValorFOB: vContribucion_ValorFOB });
                    this.setState({ dAMPesoNeto: vAMPesoNeto });
                    this.setState({ dAMValorFOB: vAMValorFOB });
                    this.setState({ dTOTALPesoNeto: vTOTALPesoNeto });
                    this.setState({ dTOTALValorFOB: vTOTALValorFOB });
                    this.setState({ dAMValorFOBVAR: vAMValorFOBVAR });
                    this.setState({ dContribucion_ValorFOBVAR: vContribucion_ValorFOBVAR });
                    this.setState({ dTOTALValorFOBVAR: vTOTALValorFOBVAR });

                    this.setState({ Ocultar: "" });

                    var vFOB = 0;
                    var vPESONETO = 0;
                    var vTOTALREGISTROS = 0;

                    if (this.state.resultadoTotales[0].TOTAL_REGISTROS > parseInt(this.state.ValorOpcion))
                        vTOTALREGISTROS = parseInt(this.state.ValorOpcion);
                    else
                        vTOTALREGISTROS = this.state.resultadoTotales[0].TOTAL_REGISTROS;

                    this.setState({ dRegistrosMostrados: vTOTALREGISTROS });

                    for (let i = 0; i < vTOTALREGISTROS; i++) {
                        var sRes = this.state.resultado[i];
                        vPESONETO = parseFloat(vPESONETO) + this.state.resultado[i].PESONETO;
                        vFOB = parseFloat(vFOB) + this.state.resultado[i].FOB;
                        this.state.ListaParcial.push(sRes);
                    }

                    this.state.resultadoTotales[0].TOTALXP_PESONETO = vPESONETO;
                    this.state.resultadoTotales[0].TOTALXP_FOB = vFOB;
                    this.fnCalcularToTalXPFobVar();
                    this.setState({ Lista: this.state.ListaParcial });
                }
                else {
                    this.setState({ Ocultar: "true" });
                    alert(MENSAJE_SIN_RESULTADOS);//this.state.msgGeneralReporte);
                }

                spinner.setAttribute('hidden', '');
            })
            .catch(function (error) {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });
    }


    fnMostrarRegistros = (e) => {

        this.setState({
            ValorOpcion: e.target.value
        })

        var sCantidadRegistros = parseInt(document.getElementById("FEE_NumeroRegistros").value);
        var sTotalRegistros = this.state.resultadoTotales[0].TOTAL_REGISTROS;

        this.state.Lista = [];
        this.state.ListaParcial = [];

        var vFOB = 0;
        var vPESONETO = 0;

        if (sCantidadRegistros > sTotalRegistros) {
            this.setState({ dRegistrosMostrados: sTotalRegistros });

            for (let i = 0; i < sTotalRegistros; i++) {
                var sRes = this.state.resultado[i];
                vPESONETO = parseFloat(vPESONETO) + this.state.resultado[i].PESONETO;
                vFOB = parseFloat(vFOB) + this.state.resultado[i].FOB;
                this.state.ListaParcial.push(sRes);
            }
        }

        if (sCantidadRegistros < sTotalRegistros) {
            this.setState({ dRegistrosMostrados: sCantidadRegistros });

            for (let i = 0; i < sCantidadRegistros; i++) {
                var sRes = this.state.resultado[i];
                vPESONETO = parseFloat(vPESONETO) + this.state.resultado[i].PESONETO;
                vFOB = parseFloat(vFOB) + this.state.resultado[i].FOB;
                this.state.ListaParcial.push(sRes);
            }
        }
        this.state.resultadoTotales[0].TOTALXP_PESONETO = vPESONETO;
        this.state.resultadoTotales[0].TOTALXP_FOB = vFOB;
        this.fnCalcularToTalXPFobVar();
        this.setState({ Lista: this.state.ListaParcial });
    }


    sortBy3(e) {
        var Col = this.state.col3;
        var longCol = Col.length;
        var orden = Col.substr(-1, longCol)
        var sResultado = "";
        if (orden == "▲") {
            this.state.col3 = Col.substr(0, longCol - 1) + "▼";
            sResultado = this.state.Lista.sort(this.sortDesc(e))
        }

        if (orden == "▼") {
            this.state.col3 = Col.substr(0, longCol - 1) + "▲";
            sResultado = this.state.Lista.sort(this.sortAsc(e))
        }
        this.setState({ Lista: sResultado });
    }


    sortBy5(e) {
        var Col = this.state.col5;
        var longCol = Col.length;
        var orden = Col.substr(-1, longCol)
        var sResultado = "";
        if (orden == "▲") {
            this.state.col5 = Col.substr(0, longCol - 1) + "▼";
            sResultado = this.state.Lista.sort(this.sortDesc(e))
        }

        if (orden == "▼") {
            this.state.col5 = Col.substr(0, longCol - 1) + "▲";
            sResultado = this.state.Lista.sort(this.sortAsc(e))
        }
        this.setState({ Lista: sResultado });
    }


    sortDesc(key) {
        return function (a, b) {
            if (a[key] < b[key])
                return 1;

            if (a[key] > b[key])
                return -1;

            return 0;
        };
    }


    sortAsc(key) {
        return function (a, b) {
            if (a[key] < b[key])
                return -1;

            if (a[key] > b[key])
                return 1;

            return 0;
        };
    }

    fnCambiarOpcion = (e) => {
        this.setState({
            option: e.target.value
        })

        if (e.target.value == "AGPais") {
            // window.location.href = '/detRankingEmpresa';
            this.props.history.push('detRankingEmpresa', { search: '' });
        }

        if (e.target.value == "AGBloque") {
            // window.location.href = '/detRankingEmpresaAgrupadoBloque';
            this.props.history.push('detRankingEmpresaAgrupadoBloque', { search: '' });
        }

        if (e.target.value == "AGContinente") {
            // window.location.href = '/detRankingEmpresaAgrupadoContinente';
            this.props.history.push('detRankingEmpresaAgrupadoContinente', { search: '' });
        }
        //this.fnConsultarFiltros("C");
    }


    fnExportaDatos = () => {

        fnRegistrarAuditoriaGlobal(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_EXPORTAR_A_EXCEL);
        const url = `${API_URL}Importaciones/ImportacionRankingEmpresaListarExcel`;

        var vCodigoPais = document.getElementById("FIL_Pais").value;
        var vCodigoPartida = document.getElementById("FIL_codigoPartida").value;
        var vValorFOB = document.getElementById("FIL_valorFOB").value;
        var vAnioInicial = document.getElementById("FIL_anioinicio").value;
        var vMesInicial = document.getElementById("FIL_mesinicio").value;
        var vMesFinal = document.getElementById("FIL_mesfin").value;
        var vCodigoGrupo = document.getElementById("FIL_grupo").value;
        var vCodigoSector = document.getElementById("FIL_sector").value;
        var vCodigoSectorPP = document.getElementById("FIL_sectorPP").value;
        var vExportacionExcel = "S";

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                CodigoPaisConsulta: vCodigoPais,
                Partida: vCodigoPartida,
                Anio1Consulta: vAnioInicial,
                Mes1Consulta: vMesInicial,
                Mes2Consulta: vMesFinal,
                ValorFOB: vValorFOB,
                CodigoGrupo: vCodigoGrupo,
                CodigoSector: vCodigoSector,
                CodigoSectorPromperu: vCodigoSectorPP,
                ExportacionExcel: vExportacionExcel
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {

                let data = datos.data.vResult;

                try {
                    json2excel({
                        data,
                        name: 'ReporteRankEmpresa',
                        formatDate: 'dd/mm/yyyy'
                    });
                } catch (e) {
                    alert('export error: ' + e);
                    console.error('export error: ' + e);
                }

                spinner.setAttribute('hidden', '');

            })
            .catch(function (error) {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });
    }

    // fnObtenerParametroMsgGeneralReporte() {
    //     const url = `${API_URL}Comunes/ObtenerParametroMensajeGeneralReporte`;

    //     axios.post(url
    //         , { headers: { 'Accept': 'application/json' } })
    //         .then((data) => {
    //             console.log(data);
    //             this.setState({ msgGeneralReporte: data.data.vResult.VALOR });
    //         })
    //         .catch(function (error) {
    //             console.log(error);
    //             alert('Error de comunicación');
    //         });
    // }

    fnCalcularToTalXPFobVar() {
        let sCantidadRegistros = parseInt(document.getElementById("FEE_NumeroRegistros").value);
        let sumaVarFobAnio = 0;
        let sumaVarFobAnioAnt = 0;
        this.state.resultado.slice(0, sCantidadRegistros).forEach(x => {
            sumaVarFobAnio += x.FOB;
            if (x.VALOR_FOB_VAR != 9999.99) {
                let fob = Number(x.FOB.toFixed(2));
                let valorFobVar = Number(x.VALOR_FOB_VAR) == -100 ? 100.1 : Number(x.VALOR_FOB_VAR.toFixed(2));
                let fobVarAnt = Number((fob * 100) / (valorFobVar + 100));
                sumaVarFobAnioAnt = sumaVarFobAnioAnt + fobVarAnt;
            }
        });
        let result = ((sumaVarFobAnio / sumaVarFobAnioAnt - 1) * 100).toFixed(2);
        this.state.resultadoTotales[0].TOTALXP_FOB_VAR = !isFinite(result) ? 9999.99 : result;
    }
    fnChangeControl(e) {
        let datafilter = this.state.paramsUrl;
        if (e.target.id == "FIL_valorFOB")
            datafilter.filtro_fob = e.target.value;
        if (e.target.id == "FIL_anioinicio")
            datafilter.filtro_anio = e.target.value;
        else if (e.target.id == "FIL_mesinicio")
            datafilter.filtro_mesinicio = e.target.value;
        else if (e.target.id == "FIL_mesfin")
            datafilter.filtro_mesfin = e.target.value;
        else if (e.target.id == "FIL_grupo") {
            datafilter.filtro_grupo = e.target.value;
            datafilter.filtro_grupo_descripcion = e.target.options[e.target.selectedIndex].text;
        }
        else if (e.target.id == "FIL_sector") {
            datafilter.filtro_sector = e.target.value;
            datafilter.filtro_sectorcompleto = e.target.options[e.target.selectedIndex].text;
        }
        else if (e.target.id == "FIL_sectorPP") {
            datafilter.filtro_sector_promperu = e.target.value;
            datafilter.filtro_sector_promperu_completo = e.target.options[e.target.selectedIndex].text;
        }
        else if (e.target.id == "FIL_Bloque") {
            datafilter.filtro_bloque = e.target.value;
            datafilter.filtro_bloque_descripcion = e.target.options[e.target.selectedIndex].text;
        }
        else if (e.target.id == "FIL_Ubigeo") {
            datafilter.filtro_ubigeo = e.target.value;
            datafilter.filtro_ubigeodescripcion = e.target.options[e.target.selectedIndex].text;
        }
        else if (e.target.id == "FIL_grupo") {
            datafilter.filtro_grupo = e.target.value;
            datafilter.filtro_grupo_descripcion = e.target.options[e.target.selectedIndex].text;
        }
        else if (e.target.id == "FIL_Pais") {
            datafilter.filtro_pais = e.target.value;
            datafilter.filtro_pais_descripcion = e.target.options[e.target.selectedIndex].text;
        } else if (e.target.id == "FIL_Tamanio") {
            datafilter.filtro_tamanio = e.target.value;
            datafilter.filtro_tamanio_descripcion = e.target.options[e.target.selectedIndex].text;
        } else if (e.target.id == "FIL_Fiscal") {
            if (datafilter.filtro_fiscal == 'false')
                datafilter.filtro_fiscal = 'true'
            else
                datafilter.filtro_fiscal = 'false'
        }
        this.setState({
            paramsUrl: datafilter
        });

    }

    fnChangeControlInput(input, value, text) {

        let datafilter = this.state.paramsUrl;
        if (input == "HDF_RadioCodigoPartida") {
            datafilter.filtro_partida = value;
            datafilter.filtro_partidadescripcion = text;
        }
        else if (input == "HDF_RadioNroDocEmpresa") {
            datafilter.filtro_ruc = value;
            datafilter.filtro_rucdescripcion = text;
        }
        this.setState({
            paramsUrl: datafilter
        });
    }
    render() {

        var sContribucion_PesoNeto = this.state.dContribucion_PesoNeto;
        var sContribucion_ValorFOB = this.state.dContribucion_ValorFOB;
        var sAMPesoNeto = this.state.dAMPesoNeto;
        var sAMValorFOB = this.state.dAMValorFOB;
        var sTOTALPesoNeto = this.state.dTOTALPesoNeto;
        var sTOTALValorFOB = this.state.dTOTALValorFOB;
        let sAMValorFOBVAR = this.state.dAMValorFOBVAR;
        let sTOTALValorFOBVAR = this.state.dTOTALValorFOBVAR;
        let sContribucion_ValorFOBVAR = this.state.dContribucion_ValorFOBVAR;

        var sCol3 = this.state.col3;
        var sCol5 = this.state.col5;
        var sRegresar = this.state.dRegresar;
        var sCodigoPartida = this.state.dCodigoPartida;
        var sDescripcionPartida = this.state.dDescripcionPartida;
        var sAnio = this.state.dAnio;
        var sMesInicial = this.state.dMesInicial;
        var sMesFin = this.state.dMesFin;
        var sCodigoUbigeo = this.state.dCodigoUbigeo;
        var sUbigeo = this.state.dUbigeo;

        var sParametro01 = "";
        var sParametro02 = "";
        var sRegistrosMostrados = this.state.dRegistrosMostrados;
        let urlPag = this.state.valoresURL[0].urlPag;

        return (

            <React.Fragment>
                <HeaderReportesB></HeaderReportesB>
                <MenuLateral></MenuLateral>

                <section style={NP1ESTILOS} className="content-wrapper">
                    <TabExpoEmpresa history={this.props.history.push} paramsUrl={this.state.paramsUrl} />
                    <div className="content-header">
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    <h1 style={{ fontSize: '26px' }} className="m-0 text-dark">Ranking de Exportación por Empresas</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Estadísticas de Exportación</li>
                                        <li className="breadcrumb-item active">Ranking por empresas</li>
                                    </ol>
                                </div>
                            </div>
                            <div className="row mb-2">
                                <div className="col-sm-9">
                                    {/* <h1 style={{ fontSize: '14px' }} className="m-0 text-dark"><strong>{MENSAJE_ACTUALIZACION_01} {MENSAJE_ACTUALIZACION_02}</strong> {MENSAJE_ACTUALIZACION_03}</h1> */}
                                    <TituloData />
                                </div>
                            </div>
                        </div>
                    </div>
                    <section className="content">
                        <div className="container-fluid">

                            <div className="row">
                                <div className="col-sm-12">
                                    <div className="form-group mt-2">
                                        <div className="form-row">
                                            <div className="custom-control custom-radio col-form-label">
                                                <label>
                                                    <a>Filtrar por : &nbsp;&nbsp;</a>
                                                    <input type="radio" id="FAD_RadioEmpresaAgrupadoPais" value="AGPais" checked={this.state.option == "AGPais"} onChange={this.fnCambiarOpcion} />&nbsp;&nbsp;<a style={NADM1ESTILOS} >País</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                    <input type="radio" id="FAD_RadioEmpresaAgrupadoBloque" value="AGBloque" checked={this.state.option == "AGBloque"} onChange={this.fnCambiarOpcion} />&nbsp;&nbsp;<a style={NADM1ESTILOS} >Bloque económico</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                    <input type="radio" id="FAD_RadioEmpresaAgrupadoContinente" value="AGContinente" checked={this.state.option == "AGContinente"} onChange={this.fnCambiarOpcion} />&nbsp;&nbsp;<a style={NADM1ESTILOS} >Continente</a>
                                                    <input type="hidden" defaultValue="" id="FAD_RadioEmpresa" />
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <ParamsData Params={this.state.paramsUrl} />
                            <Filtro fnChangeControl={this.fnChangeControl} fnChangeControlInput={this.fnChangeControlInput} paramsUrl={this.state.paramsUrl} ValoresURL={this.state.valoresURL[0]} />

                            <form>

                                <div className="form-group text-center mt-4">
                                    <button type="button" className="btn btn-danger" id="FPB_consultar" onClick={() => this.fnConsultarFiltros(1, "C", true)} ><i className="fas fa-search"></i> Consultar</button>
                                    &nbsp;&nbsp;
                                    <label
                                        id="paramsAudit"
                                        vUSUARIO={this.state.audit.vUSUARIO}
                                        vCODIGO_OPCION={this.state.audit.vCODIGO_OPCION}
                                        vCODIGO_PAGINA={this.state.audit.vCODIGO_PAGINA}
                                        vCODIGO_SUBPAGINA={this.state.audit.vCODIGO_SUBPAGINA}
                                        vEVENTO={EVENTO_EXPORTAR_A_EXCEL}
                                        vURL={this.state.audit.vURL}
                                        hidden={this.state.Ocultar}>
                                        <ReactHTMLTableToExcel className="btn btn-success" table="tblRankingEmpresa" filename="RptRankingEmpresa" sheet="Sheet" buttonText="Exportar a Excel" />
                                    </label>
                                </div>
                                {/* {urlPag != '' ?
                                <div>
                                    <hr/>

                                    <div className="row">
                                        <div className="row col-sm-3">
                                            &nbsp;&nbsp;
                                            <p className="float-sm-right">&nbsp;&nbsp;&nbsp;<Link style={{ textDecoration: 'underline', fontWeight: 'bold', fontSize: '15px', fontFamily:'Helvetica' }} to={{ pathname: `${urlPag}`, search: this.fnDevolverSearch(`${sAnio}`,`${sMesInicial}`,`${sMesFin}`)}}>{sRegresar}</Link></p>                                                                                                            
                                        </div>                
                                    </div>
                                </div>
                                : '' } */}

                                <hr />

                                <div className="form-group row" hidden={this.state.Ocultar} >
                                    <label ><span className="label-red">Seleccionar cantidad de registros</span></label>
                                    <select name="FEE_NumeroRegistros" id="FEE_NumeroRegistros" value={this.state.ValorOpcion} className="selectReg" onChange={this.fnMostrarRegistros}>
                                        {this.state.MostrarRegistros.map(registro => <option key={registro.VALOR} value={registro.VALOR}>{registro.TEXTO}</option>)}
                                    </select>
                                </div>

                                <div className="table-responsive" id="resultadoBusqueda" hidden={this.state.Ocultar}>

                                    <table id="tblRankingEmpresa" className="table table-bordered">

                                        <table className="table table-bordered">
                                            <thead>
                                                <tr key="">
                                                    <th scope="col">#</th>
                                                    <th scope="col">RUC</th>
                                                    <th scope="col" onClick={() => this.sortBy3('RAZONSOCIAL')}><Link>{sCol3}</Link></th>
                                                    <th scope="col">Peso Neto Kg.</th>
                                                    <th scope="col" onClick={() => this.sortBy5('FOB')}><Link>{sCol5}</Link></th>
                                                    <th scope="col">VAR % {sAnio != '' ? (sAnio + "/" + (Number(sAnio) - 1)) : ""}</th>
                                                </tr>

                                            </thead>
                                            <tbody>
                                                {this.state.Lista.map(resu =>
                                                    <tr key={resu.INDICE}>
                                                        <td className="">{resu.INDICE}</td>
                                                        <td className=""> <Link to={{ pathname: "/detRankingEmpresaEmp", search: this.fnDevolverSearch03(`${resu.RUC}`, `${resu.RAZONSOCIAL}`, `${sCodigoPartida}`, `${sDescripcionPartida}`, `${sCodigoUbigeo}`, `${sUbigeo}`, `${sParametro01}`, `${sParametro02}`) }} >{resu.RUC}</Link></td>
                                                        <td className="">{resu.RAZONSOCIAL}</td>
                                                        <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.PESONETO, 2, "N")}</td>
                                                        <td style={{ textAlign: "right" }}>{FN_FORMATEAR_NUMERO(resu.FOB, 2, "N")}</td>
                                                        <td className="table_td_right">{FN_FORMATEAR_NUMERO_VAR_FOB(resu.VALOR_FOB_VAR)}</td>
                                                    </tr>
                                                )}
                                            </tbody>

                                            <tfoot>

                                                {this.state.resultadoTotales.map(resuTotal =>
                                                    <tr key={resuTotal.INDICE}>
                                                        <td className="table_td_text" colSpan="3">MOSTRADOS {sRegistrosMostrados} REGISTROS DE {resuTotal.TOTAL_REGISTROS}</td>
                                                        <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTALXP_PESONETO, 2, "N")}</td>
                                                        <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTALXP_FOB, 2, "N")}</td>
                                                        <td className="table_td_right2">{FN_FORMATEAR_NUMERO_VAR_FOB(resuTotal.TOTALXP_FOB_VAR)}</td>
                                                    </tr>
                                                )}

                                                {this.state.resultadoTotales.map(resuTotal =>
                                                    <tr key={resuTotal.INDICE}>
                                                        <td className="table_td_text" colSpan="3">TOTAL DE LOS {resuTotal.TOTAL_REGISTROS} REGISTROS</td>
                                                        <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTAL_PESONETO, 2, "N")}</td>
                                                        <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTAL_FOB, 2, "N")}</td>
                                                        <td className="table_td_right2">{FN_FORMATEAR_NUMERO_VAR_FOB(resuTotal.TOTAL_FOB_VAR)}</td>
                                                    </tr>
                                                )}

                                            </tfoot>

                                        </table>

                                        <br></br>

                                        <table className="table table-bordered">
                                            <thead>
                                                <tr key="1">
                                                    <th scope="col"></th>
                                                    <th scope="col">Peso Neto Kg.</th>
                                                    <th scope="col">Valor FOB USD</th>
                                                    <th scope="col">VAR % {sAnio != '' ? (sAnio + "/" + (Number(sAnio) - 1)) : ""}</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                <tr key="1">
                                                    <td className="table02_td_st"><strong>Total Período : </strong>Año {sAnio} Mes inicio : {sMesInicial} Mes final : {sMesFin}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(sAMPesoNeto, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(sAMValorFOB, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO_VAR_FOB(sAMValorFOBVAR)}</td>
                                                </tr>
                                                <tr key="2">
                                                    <td className="table02_td_st"><strong>Total de la Consulta</strong></td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(sTOTALPesoNeto, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(sTOTALValorFOB, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO_VAR_FOB(sTOTALValorFOBVAR)}</td>
                                                </tr>
                                                <tr key="3">
                                                    <td className="table02_td_st"><strong>Contribución : </strong>Total de la consulta / Total período * 100</td>
                                                    <td className="table_td_right">{sContribucion_PesoNeto}%</td>
                                                    <td className="table_td_right">{sContribucion_ValorFOB}%</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO_VAR_FOB(sContribucion_ValorFOBVAR)}</td>
                                                </tr>
                                            </tbody>
                                        </table>

                                    </table>

                                </div>

                                {/* <div className="">

                                    {this.state.resultadototales.map(resutotal =>
                                        <Paginacion clickHandler={this.fnConsultarFiltros} key={"1"} totalregistros={resutotal.TOTAL_REGISTROS} paginactual={document.getElementById("FPB_paginacion").value} />
                                    )}

                                </div> */}
                            </form>
                        </div>
                    </section>
                </section>

                <FooterSesion></FooterSesion>
                <div hidden id="spinner">
                    <span id="div_mensaje_spinner" className="div_comentario_spinner">
                    </span>
                </div>
            </React.Fragment>

        )
    }
}

