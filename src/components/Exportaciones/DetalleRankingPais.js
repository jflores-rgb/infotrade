import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, dataDEFAULT, dataURL, FN_UPDATE_OBJ_PARAM, FN_DEVOLVER_OBJ_PARAM, FN_DEVOLVER_PATH_PARAM, FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, MENSAJE_SIN_RESULTADOS, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_ANIO, ACTUALIZADO_AL_MES_F, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, API_URL, SEPARADOR, FN_FORMATEAR_NUMERO, MOSTRAR_REGISTROS, MOSTRAR_REGISTROS_DEF, NP1ESTILOS, NADM1ESTILOS, FN_GENERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03, FN_FORMATEAR_NUMERO_VAR_FOB } from '../../Constantes';
import Filtro from '../Filtros/FiltroExpRankingPaisCustom';
import TabExpoPais from '../Tabs/TabExpoPais';
import TituloData from '../Comunes/TituloData';
import ParamsData from '../Comunes/Params';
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

export default class DetalleRankingPais extends React.Component {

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
            , col3: "Bloque▲"
            , col4: "País▲"
            , col6: "Valor FOB USD▼"
            , option: 'AGBloque'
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
            , dNumeroDocumento: ""
            , dRazonSocial: ""
            , dMesInicial: ""
            , dMesFin: ""
            , dAnio: ""
            , dCodigoPais: ""
            , dPais: ""
            , dCodigoPartida: ""
            , dDescripcionPartida: ""
            , dCodigoUbigeo: ""
            , dUbigeo: ""
            , dDatoFiltro: ""
            , dTipoDatoFiltro: ""
            , dPathname: ""
            , dIndicador: ""
            , valoresURL: [{
                A1AnioInicialURL: ""
                , A1AnioFinalURL: ""
                , A1CodigoSectorURL: ""
                , A1DescripcionSectorURL: ""
                , AnioURL: ""
                , MesInicialURL: ""
                , MesFinURL: ""
                , CodigoGrupoURL: ""
                , CodigoSectorURL: ""
                , CodigoSectorPPURL: ""
                , CodigoPartidaURL: ""
                , DescripcionPartidaURL: ""
                , RucURL: ""
                , RazonSocialURL: ""
                , CodigoBloqueURL: ""
                , FobURL: ""
                , CodigoUbigeoURL: ""
                , IsParameterURL: false
            }]
            , msgGeneralReporte: ''
            , dAMValorFOBVAR: ''
            , dTOTALValorFOBVAR: ''
            , dContribucion_ValorFOBVAR: ''
            , audit: {}

            , paramsUrl: {
                filtro_pais: ""
                , filtro_anioinicio: ""
                , filtro_anio: dataDEFAULT.ANIO_DEFAULT
                , filtro_mesinicio: dataDEFAULT.MES_INICIO
                , filtro_aniofin: ""
                , filtro_mesfin: dataDEFAULT.MES_FIN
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
                , filtro_fob: 0
                , filtro_opcion: ""
                , filtro_opcion_data: ""
                , filtro_page_nivel: 0
                , filtro_page_path: ""
                , filtro_page_direccion: ""
                , filtro_ubigeo: ""
                , filtro_ubigeodescripcion: ""
                , flag_partida: false
                , flag_empresa: false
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
            var vCODIGO_PAGINA = "EXP_RAN_POR_PAIS";
            var vCODIGO_SUBPAGINA = "";

            // //Google Analytics
            // var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
            // //ReactGA.initialize('UA-8757140-5');
            ReactGA.initialize(CodigoGoogleAnalytics);
            // ReactGA.pageview(window.location.pathname + window.location.search + vUSUARIO);

            FN_GENERA_AUDITORIA(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);

            let audit = {
                vUSUARIO: vUSUARIO,
                vCODIGO_OPCION: vCODIGO_OPCION,
                vCODIGO_PAGINA: vCODIGO_PAGINA,
                vCODIGO_SUBPAGINA: vCODIGO_SUBPAGINA,
                vURL: `${API_URL}user/RegistrarAuditoria`
            }

            //this.fnConsultarFiltros("1", "I");

            setTimeout(function () {
                /* Ponga todo su código aquí, que desea ejecutar después de un tiempo de retraso. */
                /* alert("La alerta se muestra después de 5 segundos de retraso.") */
            }, 5000);

            fnRegistrarAuditoriaGlobal(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);
            // this.fnObtenerParametroMsgGeneralReporte();


            var vURL = decodeURIComponent(this.props.location.search.substring(1));
            let dataPage = FN_DEVOLVER_OBJ_PARAM(vURL);
            debugger
            var paramsUrl = {
                filtro_anio: (dataPage.pAnio == "" || dataPage.pAnio == undefined) ? ACTUALIZADO_AL_ANIO : dataPage.pAnio
                , filtro_anioinicio: dataPage.pAnioInicioFiltro
                , filtro_mesinicio: (dataPage.pMesInicioFiltro == "" || dataPage.pMesInicioFiltro == undefined) ? dataDEFAULT.MES_INICIO : dataPage.pMesInicioFiltro
                , filtro_aniofin: dataPage.pAnioFinFiltro
                , filtro_mesfin: (dataPage.pMesFinFiltro == "" || dataPage.pMesFinFiltro == undefined) ? ACTUALIZADO_AL_MES_F : dataPage.pMesFinFiltro
                , filtro_sector: (dataPage.pSector == undefined || dataPage.pSector == "") ? "00" : dataPage.pSector
                , filtro_sectorcompleto: dataPage.pSectorDescripcion

                , filtro_sector_promperu: dataPage.pSectorPromperu == undefined ? "00" : dataPage.pSectorPromperu
                , filtro_sector_promperu_completo: dataPage.pSectorPromperuDescripcion
                , filtro_grupo: dataPage.pGrupo
                , filtro_grupo_descripcion: dataPage.pGrupoDescripcion
                , filtro_partida: (dataPage.pPartidaFiltro == "" || dataPage.pPartidaFiltro == undefined) ? "" : dataPage.pPartidaFiltro
                , filtro_partidadescripcion: (dataPage.pPartidaDescripcionFiltro == "" || dataPage.pPartidaDescripcionFiltro == undefined) ? "" : dataPage.pPartidaDescripcionFiltro
                , filtro_ruc: (dataPage.pRucFiltro == "" || dataPage.pRucFiltro == undefined) ? "" : dataPage.pRucFiltro
                , filtro_rucdescripcion: (dataPage.pRucDescripcionFiltro == "" || dataPage.pRucDescripcionFiltro == undefined) ? "" : dataPage.pRucDescripcionFiltro
                , filtro_tamanio: (dataPage.pTamanioEmpresa == "" || dataPage.pTamanioEmpresa == undefined) ? "00" : dataPage.pTamanioEmpresa
                , filtro_tamanio_descripcion: (dataPage.pTamanioEmpresaDescripcion == "" || dataPage.pTamanioEmpresaDescripcion == undefined) ? "" : dataPage.pTamanioEmpresaDescripcion
                , filtro_fiscal: (dataPage.pFiscal == "" || dataPage.pFiscal == undefined) ? "false" : dataPage.pFiscal

                , filtro_bloque: dataPage.pBloque == undefined ? "00" : dataPage.pBloque
                , filtro_bloque_descripcion: dataPage.pBloqueDescripcion == undefined ? "" : dataPage.pBloqueDescripcion
                , filtro_fob: dataPage.pFob == undefined ? "" : dataPage.pFob
                , filtro_ubigeo: (dataPage.pUbigeo == "" || dataPage.pUbigeo == undefined) ? "00" : dataPage.pUbigeo
                , filtro_ubigeodescripcion: dataPage.pUbigeoDescripcion
                , filtro_pais: (dataPage.pPaisFiltro == "" || dataPage.pPaisFiltro == undefined) ? "" : dataPage.pPaisFiltro
                , filtro_pais_descripcion: (dataPage.pPaisDescripcionFiltro == "" || dataPage.pPaisDescripcionFiltro == undefined) ? "" : dataPage.pPaisDescripcionFiltro

                , filtro_opcion: dataPage.pOpcionFiltroData
                , filtro_opcion_data: dataPage.pOpcionFiltroData
                , filtro_page_nivel: dataPage.pPageNivel == undefined ? 0 : dataPage.pPageNivel
                , filtro_page_path: (dataPage.pPagePath == undefined || dataPage.pPagePath == "") ? "detRankingPais" : FN_DEVOLVER_PATH_PARAM(dataPage.pPagePath, "detRankingPais", dataPage.pPageNivel, dataPage.pPageDireccion)
                , filtro_page_direccion: dataPage.pPageDireccion
                , flag_partida: (dataPage.pFlagPartida == undefined) ? false : dataPage.pFlagPartida
                , flag_empresa: (dataPage.pFlagEmpresa == undefined) ? false : dataPage.pFlagEmpresa
            }
            this.setState({
                paramsUrl, audit
            }, async () => {
                if (vURL)
                    this.fnConsultarFiltros("1", "F", 'init');
            });

            // var vParameter = this.state.valoresURL[0].IsParameterURL;/*
            // if(vParameter)
            // {
            //     this.fnConsultarFiltros(1, "F");
            // }  

        }
    }

    fnDevolverSearch(pPartida, pPartidaDescripcion, pCodigoPais, pPais, pRuc, pRazonSocial, pCodigoUbigeo, pUbigeo, pParametro01, pParametro02) {


        var vURL = decodeURIComponent(this.props.location.search.substring(1));

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFlagPartida, this.state.paramsUrl.filtro_partida != "");
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFlagEmpresa, this.state.paramsUrl.filtro_ruc != "");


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
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaFiltro, this.state.paramsUrl.filtro_partida);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaDescripcionFiltro, this.state.paramsUrl.filtro_partidadescripcion);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucFiltro, this.state.paramsUrl.filtro_ruc);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucDescripcionFiltro, this.state.paramsUrl.filtro_rucdescripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iBloque, this.state.paramsUrl.filtro_bloque);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iBloqueDescripcion, this.state.paramsUrl.filtro_bloque_descripcion);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFob, this.state.paramsUrl.filtro_fob);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iUbigeo, this.state.paramsUrl.filtro_ubigeo);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iUbigeoDescripcion, this.state.paramsUrl.filtro_ubigeodescripcion);
        // vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisFiltro, this.state.paramsUrl.filtro_pais);
        // vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisDescripcionFiltro, this.state.paramsUrl.filtro_pais_descripcion);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFiscal, this.state.paramsUrl.filtro_fiscal);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisFiltro, pCodigoPais);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisDescripcionFiltro, pPais);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPagePath, this.state.paramsUrl.filtro_page_path);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageDireccion, dataURL.DIRECCION_SIGUIENTE);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageNivel, parseInt(this.state.paramsUrl.filtro_page_nivel, 0) + 1);

        return encodeURIComponent(vURL);
    }

    fnDevolverSearching(pRuc, pRazonSocial, pCodigoPais, pPais, pCodigoUbigeo, pUbigeo, pParametro01, pParametro02) {


        var vURL = decodeURIComponent(this.props.location.search.substring(1));
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisFiltro, pCodigoPais);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisDescripcionFiltro, pPais);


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
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaFiltro, this.state.paramsUrl.filtro_partida);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaDescripcionFiltro, this.state.paramsUrl.filtro_partidadescripcion);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucFiltro, this.state.paramsUrl.filtro_ruc);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucDescripcionFiltro, this.state.paramsUrl.filtro_rucdescripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iBloque, this.state.paramsUrl.filtro_bloque);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iBloqueDescripcion, this.state.paramsUrl.filtro_bloque_descripcion);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFob, this.state.paramsUrl.filtro_fob);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFiscal, this.state.paramsUrl.filtro_fiscal);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iUbigeo, this.state.paramsUrl.filtro_ubigeo);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iUbigeoDescripcion, this.state.paramsUrl.filtro_ubigeodescripcion);
        // vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisFiltro, this.state.paramsUrl.filtro_pais);
        // vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisDescripcionFiltro, this.state.paramsUrl.filtro_pais_descripcion);
        // vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFiscal, this.state.paramsUrl.filtro_fiscal);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iOpcionFiltro, this.state.paramsUrl.filtro_opcion);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iOpcionFiltroData, this.state.paramsUrl.pOpcionFiltroData);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPagePath, this.state.paramsUrl.filtro_page_path);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageDireccion, dataURL.DIRECCION_SIGUIENTE);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageNivel, parseInt(this.state.paramsUrl.filtro_page_nivel, 0) + 1);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFlagPartida, this.state.paramsUrl.filtro_partida != "");
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFlagEmpresa, this.state.paramsUrl.filtro_ruc != "");

        return encodeURIComponent(vURL);
    }


    //OPCION INFORMACION
    fnDevolverSearch02(pCodigoPais, pPais) {

        var vURL = decodeURIComponent(this.props.location.search.substring(1));

        // , flag_partida: (dataPage.pFlagPartida == undefined) ? false : dataPage.pFlagPartida
        // , flag_empresa: (dataPage.pFlagEmpresa == undefined) ? false : dataPage.pFlagEmpresa

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFlagPartida, this.state.paramsUrl.filtro_partida != "");
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFlagEmpresa, this.state.paramsUrl.filtro_ruc != "");


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisFiltro, pCodigoPais);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisDescripcionFiltro, pPais);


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
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaFiltro, this.state.paramsUrl.filtro_partida);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaDescripcionFiltro, this.state.paramsUrl.filtro_partidadescripcion);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucFiltro, this.state.paramsUrl.filtro_ruc);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucDescripcionFiltro, this.state.paramsUrl.filtro_rucdescripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iBloque, this.state.paramsUrl.filtro_bloque);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iBloqueDescripcion, this.state.paramsUrl.filtro_bloque_descripcion);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFob, this.state.paramsUrl.filtro_fob);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iUbigeo, this.state.paramsUrl.filtro_ubigeo);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iUbigeoDescripcion, this.state.paramsUrl.filtro_ubigeodescripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iOpcionFiltro, this.state.paramsUrl.filtro_opcion);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iOpcionFiltroData, this.state.paramsUrl.pOpcionFiltroData);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPagePath, this.state.paramsUrl.filtro_page_path);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageDireccion, dataURL.DIRECCION_SIGUIENTE);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageNivel, parseInt(this.state.paramsUrl.filtro_page_nivel, 0) + 1);
        return encodeURIComponent(vURL);


        // let vA1AnioInicial = this.state.valoresURL[0].A1AnioInicialURL;
        // let vA1AnioFinal = this.state.valoresURL[0].A1AnioFinalURL;
        // let vA1CodigoSector = this.state.valoresURL[0].A1CodigoSectorURL;
        // let vA1DescripcionSector = this.state.valoresURL[0].A1DescripcionSectorURL; 
        // let vAnio = document.getElementById("FIL_anioinicio").value;
        // let vMesInicial = document.getElementById("FIL_mesinicio").value;
        // let vMesFinal = document.getElementById("FIL_mesfin").value;
        // let vCodigoGrupo = document.getElementById("FIL_grupo").value;
        // let vCodigoSector = document.getElementById("FIL_sector").value;
        // let vCodigoSectorPP = document.getElementById("FIL_sectorPP").value;
        // let vCodigoPartida = document.getElementById("FIL_codigoPartida").value;
        // let vDescripcionPartida = document.getElementById("FIL_descripcionPartida").value;
        // let vNumeroDocumento = document.getElementById("FIL_nroDocumentoEmpresa").value;
        // let vRazonSocial = document.getElementById("FIL_razonSocialEmpresa").value;
        // let vCodigoBloque = document.getElementById("FIL_Bloque").value;
        // let vFOB = document.getElementById("FIL_valorFOB").value;
        // let vCodigoUbigeo = document.getElementById("FIL_Ubigeo").value; 
        // var vSeparador = SEPARADOR;
        // var vTrama = ""; 
        // vTrama = vTrama + 
        //     vA1AnioInicial + vSeparador +
        //     vA1AnioFinal + vSeparador +
        //     vA1CodigoSector + vSeparador +
        //     vA1DescripcionSector + vSeparador + 
        //     vAnio + vSeparador +
        //     vMesInicial + vSeparador +
        //     vMesFinal + vSeparador +
        //     vCodigoGrupo + vSeparador +
        //     vCodigoSector + vSeparador +
        //     vCodigoSectorPP + vSeparador +
        //     vCodigoPartida + vSeparador +
        //     vDescripcionPartida + vSeparador +
        //     vNumeroDocumento + vSeparador +
        //     vRazonSocial + vSeparador +
        //     vCodigoBloque + vSeparador +
        //     vFOB + vSeparador +
        //     vCodigoUbigeo + vSeparador + 
        //     pCodigoPais; 
        // return encodeURIComponent(vTrama);
    }

    fnDevolverSearch03(pRuc, pRazonSocial, pCodigoPais, pPais, pCodigoUbigeo, pUbigeo, pParametro01, pParametro02) {
        var vAnio = document.getElementById("FIL_anioinicio").value;
        var vMesInicial = document.getElementById("FIL_mesinicio").value;
        var vMesFin = document.getElementById("FIL_mesfin").value;

        var vSeparador = SEPARADOR;
        var vTrama = "";
        vTrama = vTrama +
            pRuc + vSeparador +
            pRazonSocial + vSeparador +
            pCodigoPais + vSeparador +
            pPais + vSeparador +
            pCodigoUbigeo + vSeparador +
            pUbigeo + vSeparador +
            pParametro01 + vSeparador +
            pParametro02 + vSeparador +
            vAnio + vSeparador +
            vMesInicial + vSeparador +
            vMesFin;

        return encodeURIComponent(vTrama);
    }

    fnRegistrarAuditoria(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA) {
        const url = `${API_URL}user/RegistrarAuditoria`;

        axios.post(url,
            {
                "UsuarioAuditoria": vUSUARIO
                , "CodigoOpcionAuditoria": vCODIGO_OPCION
                , "CodigoPaginaAuditoria": vCODIGO_PAGINA
                , "CodigoSubPaginaAuditoria": vCODIGO_SUBPAGINA
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((data) => {

                if (data.data.CODIGO_ERROR == "0") {
                    // alert("Auditoria correcta...");
                }
            })
            .catch(function (error) {
                console.log(error);
                alert('Error de comunicación');
            });
    }

    fnConsultarFiltros = (pPaginacion, tipo, params) => {
        if (params != 'init')
            fnRegistrarAuditoriaConsulta(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_BUSCAR, this.state.paramsUrl);

        this.state.Lista = [];
        this.state.ListaParcial = [];

        const url = `${API_URL}Exportaciones/ExportacionRankingPaisListar`;

        var vCodigoBloque = "";
        var vCodigoPartida = "";
        var vDescripcionPartida = "";
        var vNumeroDocumento = "";
        var vRazonSocial = "";
        var vCodigoUbigeo = "";
        var vUbigeo = "";
        var jUbigeo = "";
        var vAnioInicial = "";
        var vMesInicial = "";
        var vMesFinal = "";
        var vValorFOB = "";
        var vCodigoGrupo = "";
        var vCodigoSector = "";
        var vCodigoSectorPP = "";
        var vExportacionExcel = "N";


        if (tipo == "I") {
            vCodigoBloque = "00";
            vCodigoPartida = "00";
            vDescripcionPartida = "";
            vNumeroDocumento = "00";
            vRazonSocial = "";
            vAnioInicial = this.state.paramsUrl.filtro_anioinicio; //this.state.valoresURL[0].AnioURL;
            vMesInicial = this.state.paramsUrl.filtro_mesinicio;  //this.state.valoresURL[0].MesInicialURL;
            vMesFinal = this.state.paramsUrl.filtro_mesfin;     //this.state.valoresURL[0].MesFinURL;
            vValorFOB = "00";
            vCodigoUbigeo = "00";
            vUbigeo = "Todos los ubigeos";
            vCodigoGrupo = "00";
            vCodigoSector = "00";
            vCodigoSectorPP = "00";
        }


        if (tipo == "C") {
            this.setState({ ValorOpcion: MOSTRAR_REGISTROS_DEF });
            vCodigoBloque = this.state.paramsUrl.filtro_bloque;     //document.getElementById("FIL_Bloque").value;
            vCodigoPartida = this.state.paramsUrl.filtro_partida;     //document.getElementById("FIL_codigoPartida").value;
            vDescripcionPartida = this.state.paramsUrl.filtro_partidadescripcion;     //document.getElementById("FIL_descripcionPartida").value;
            vNumeroDocumento = this.state.paramsUrl.filtro_ruc;     //document.getElementById("FIL_nroDocumentoEmpresa").value;
            vRazonSocial = this.state.paramsUrl.filtro_rucdescripcion;     //document.getElementById("FIL_razonSocialEmpresa").value;
            vValorFOB = this.state.paramsUrl.filtro_fob;     //document.getElementById("FIL_valorFOB").value;
            vCodigoUbigeo = this.state.paramsUrl.filtro_ubigeo;     //document.getElementById("FIL_Ubigeo").value;
            // jUbigeo =                   document.getElementById("FIL_Ubigeo");
            vUbigeo = this.state.paramsUrl.filtro_ubigeodescripcion;     //jUbigeo.options[jUbigeo.selectedIndex].text;
            vAnioInicial = this.state.paramsUrl.filtro_anio; //document.getElementById("FIL_anioinicio").value;
            vMesInicial = this.state.paramsUrl.filtro_mesinicio;  //document.getElementById("FIL_mesinicio").value;
            vMesFinal = this.state.paramsUrl.filtro_mesfin;     //document.getElementById("FIL_mesfin").value;
            vCodigoGrupo = this.state.paramsUrl.filtro_grupo;     //document.getElementById("FIL_grupo").value;
            vCodigoSector = this.state.paramsUrl.filtro_sector;     //document.getElementById("FIL_sector").value;
            vCodigoSectorPP = this.state.paramsUrl.filtro_sector_promperu;     //document.getElementById("FIL_sectorPP").value;
        }


        if (tipo == "J") {
            this.setState({ ValorOpcion: MOSTRAR_REGISTROS_DEF });
            vCodigoBloque = this.state.paramsUrl.filtro_bloque;     //this.state.valoresURL[0].BloqueURL;
            vCodigoPartida = this.state.paramsUrl.filtro_partida;     //this.state.valoresURL[0].CodigoPartidaURL;
            vDescripcionPartida = this.state.paramsUrl.filtro_partidadescripcion;     //this.state.valoresURL[0].PartidaURL;
            vNumeroDocumento = this.state.paramsUrl.filtro_ruc;     //document.getElementById("FIL_nroDocumentoEmpresa").value;
            vRazonSocial = this.state.paramsUrl.filtro_rucdescripcion;     //document.getElementById("FIL_razonSocialEmpresa").value;
            vValorFOB = this.state.paramsUrl.filtro_fob;     //document.getElementById("FIL_valorFOB").value;
            vCodigoUbigeo = this.state.paramsUrl.filtro_ubigeo;     //this.state.valoresURL[0].CodigoUbigeoURL;
            // jUbigeo =                   document.getElementById("FIL_Ubigeo");
            vUbigeo = this.state.paramsUrl.filtro_ubigeodescripcion;     //jUbigeo.options[jUbigeo.selectedIndex].text;
            vAnioInicial = this.state.paramsUrl.filtro_anio; //this.state.valoresURL[0].AnioURL;
            vMesInicial = "01";
            vMesFinal = "01";
            vCodigoGrupo = this.state.paramsUrl.filtro_grupo;     //document.getElementById("FIL_grupo").value;
            vCodigoSector = this.state.paramsUrl.filtro_sector;     //document.getElementById("FIL_sector").value;
            vCodigoSectorPP = this.state.paramsUrl.filtro_sector_promperu;     //document.getElementById("FIL_sectorPP").value;
        }


        if (tipo == "P") {
            this.setState({ ValorOpcion: MOSTRAR_REGISTROS_DEF });
            vCodigoBloque = this.state.paramsUrl.filtro_bloque;     //document.getElementById("FIL_Bloque").value;
            vCodigoPartida = this.state.paramsUrl.filtro_partida;     //document.getElementById("FIL_codigoPartida").value;
            vDescripcionPartida = this.state.paramsUrl.filtro_partidadescripcion;     //document.getElementById("FIL_descripcionPartida").value;
            vNumeroDocumento = this.state.paramsUrl.filtro_ruc;     //document.getElementById("FIL_nroDocumentoEmpresa").value;
            vRazonSocial = this.state.paramsUrl.filtro_rucdescripcion;     //document.getElementById("FIL_razonSocialEmpresa").value;
            vValorFOB = this.state.paramsUrl.filtro_fob;     //document.getElementById("FIL_valorFOB").value;
            vCodigoUbigeo = this.state.paramsUrl.filtro_ubigeo;     //document.getElementById("FIL_Ubigeo").value;
            // jUbigeo =                   document.getElementById("FIL_Ubigeo");
            vUbigeo = this.state.paramsUrl.filtro_ubigeodescripcion;     //jUbigeo.options[jUbigeo.selectedIndex].text;
            vAnioInicial = this.state.paramsUrl.filtro_anio; //this.state.valoresURL[0].AnioURL;
            vMesInicial = this.state.paramsUrl.filtro_mesinicio;  //this.state.valoresURL[0].MesInicialURL;
            vMesFinal = this.state.paramsUrl.filtro_mesfin;     //this.state.valoresURL[0].MesFinURL;
            vCodigoGrupo = this.state.paramsUrl.filtro_grupo;     //document.getElementById("FIL_grupo").value;
            vCodigoSector = this.state.paramsUrl.filtro_sector;     //this.state.valoresURL[0].CodigoSectorURL;
            vCodigoSectorPP = this.state.paramsUrl.filtro_sector_promperu;     //document.getElementById("FIL_sectorPP").value;
        }

        if (tipo == "F") {
            vCodigoBloque = this.state.paramsUrl.filtro_bloque;     //this.state.valoresURL[0].CodigoBloqueURL;
            vCodigoPartida = this.state.paramsUrl.filtro_partida;     //this.state.valoresURL[0].CodigoPartidaURL;
            vDescripcionPartida = this.state.paramsUrl.filtro_partidadescripcion;     //this.state.valoresURL[0].DescripcionPartidaURL;
            vNumeroDocumento = this.state.paramsUrl.filtro_ruc;     //this.state.valoresURL[0].RucURL;
            vRazonSocial = this.state.paramsUrl.filtro_rucdescripcion;     //this.state.valoresURL[0].RazonSocialURL;
            vValorFOB = this.state.paramsUrl.filtro_fob;     //this.state.valoresURL[0].FobURL;
            vCodigoUbigeo = this.state.paramsUrl.filtro_ubigeo;     //this.state.valoresURL[0].CodigoUbigeoURL;
            vAnioInicial = this.state.paramsUrl.filtro_anio; //this.state.valoresURL[0].AnioURL;
            vMesInicial = this.state.paramsUrl.filtro_mesinicio;  //this.state.valoresURL[0].MesInicialURL;
            vMesFinal = this.state.paramsUrl.filtro_mesfin;     //this.state.valoresURL[0].MesFinURL;
            vCodigoGrupo = this.state.paramsUrl.filtro_grupo;     //this.state.valoresURL[0].CodigoGrupoURL;
            vCodigoSector = this.state.paramsUrl.filtro_sector;     //this.state.valoresURL[0].CodigoSectorURL;
            vCodigoSectorPP = this.state.valoresURL[0].CodigoSectorPPURL;
        }

        let vPais = this.state.paramsUrl.filtro_pais;
        let vUbigeoFiscar = this.state.paramsUrl.filtro_fiscal == "true";

        if (vCodigoPartida != "") {
            this.setState({ dPathname: "/detExploracionPaisEmpPartDua" });
            this.setState({ dIndicador: "1" });
        }

        if (vNumeroDocumento != "" || (vNumeroDocumento == "" && vCodigoPartida == "")) {
            this.setState({ dPathname: "/detRankingPaisExploPaisEmpPart" });
            this.setState({ dIndicador: "2" });
        }
        let paramsUrl = this.state.paramsUrl;
        paramsUrl.flag_partida = paramsUrl.filtro_partida != "";
        paramsUrl.flag_empresa = paramsUrl.filtro_ruc != "";

        this.setState({
            paramsUrl
        });
        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                CodigoBloque: vCodigoBloque,
                NumeroDocumento: vNumeroDocumento == "" ? "00" : vNumeroDocumento,
                Partida: vCodigoPartida == "" ? "00" : vCodigoPartida,
                Anio1Consulta: vAnioInicial,
                Mes1Consulta: vMesInicial,
                Mes2Consulta: vMesFinal,
                ValorFOB: vValorFOB == "" ? "00" : vValorFOB,
                CodigoUbigeo: vCodigoUbigeo,
                CodigoGrupo: vCodigoGrupo == "" ? "00" : vCodigoGrupo,
                CodigoSector: vCodigoSector,
                CodigoSectorPromperu: vCodigoSectorPP,
                CodigoPaisConsulta: vPais == "" ? "00" : vPais,
                UbigeoFiscal: vUbigeoFiscar,
                ExportacionExcel: vExportacionExcel
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {
                this.setState({
                    resultado: datos.data.vResult
                    , resultadoTotales: datos.data.vResultTotales
                });

                this.setState({ dNumeroDocumento: vNumeroDocumento });
                this.setState({ dRazonSocial: vRazonSocial });
                this.setState({ dCodigoPartida: vCodigoPartida });
                this.setState({ dDescripcionPartida: vDescripcionPartida });

                this.setState({ dAnio: vAnioInicial });
                this.setState({ dMesInicial: vMesInicial });
                this.setState({ dMesFin: vMesFinal });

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


    sortBy4(e) {
        var Col = this.state.col4;
        var longCol = Col.length;
        var orden = Col.substr(-1, longCol)
        var sResultado = "";
        if (orden == "▲") {
            this.state.col4 = Col.substr(0, longCol - 1) + "▼";
            sResultado = this.state.Lista.sort(this.sortDesc(e))
        }

        if (orden == "▼") {
            this.state.col4 = Col.substr(0, longCol - 1) + "▲";
            sResultado = this.state.Lista.sort(this.sortAsc(e))
        }
        this.setState({ Lista: sResultado });
    }


    sortBy6(e) {
        var Col = this.state.col6;
        var longCol = Col.length;
        var orden = Col.substr(-1, longCol)
        var sResultado = "";
        if (orden == "▲") {
            this.state.col6 = Col.substr(0, longCol - 1) + "▼";
            sResultado = this.state.Lista.sort(this.sortDesc(e))
        }

        if (orden == "▼") {
            this.state.col6 = Col.substr(0, longCol - 1) + "▲";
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

        if (e.target.value == "AGBloque") {
            // window.location.href = '/detRankingPais';
            this.props.history.push('detRankingPais', { search: '' });
        }

        if (e.target.value == "AGContinente") {
            // window.location.href = '/detRankingPaisAgrupadoContinente';
            this.props.history.push('detRankingPaisAgrupadoContinente', { search: '' });
        }
        //this.fnConsultarFiltros("C");
    }


    fnExportaDatos = () => {

        fnRegistrarAuditoriaGlobal(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_EXPORTAR_A_EXCEL);
        const url = `${API_URL}Importaciones/ImportacionRankingPaisListarExcel`;

        var vCodigoBloque = document.getElementById("FIL_Bloque").value;
        var vCodigoPartida = document.getElementById("FIL_codigoPartida").value;
        var vNumeroDocumento = document.getElementById("FIL_nroDocumentoEmpresa").value;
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
                CodigoBloque: vCodigoBloque,
                NumeroDocumento: vNumeroDocumento,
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
                        name: 'ReporteImpRankPais',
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
    //             this.setState({ "msgGeneralReporte": data.data.vResult.VALOR });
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
        } else if (e.target.id == "FIL_Tamanio") {
            datafilter.filtro_tamanio = e.target.value;
            datafilter.filtro_tamanio_descripcion = e.target.options[e.target.selectedIndex].text;
        } else if (e.target.id == "FIL_Fiscal") {
            if (datafilter.filtro_fiscal == 'false')
                datafilter.filtro_fiscal = 'true'
            else
                datafilter.filtro_fiscal = 'false'
        } else if (e.target.id == "FIL_Pais") {
            datafilter.filtro_pais = e.target.value;
            datafilter.filtro_pais_descripcion = e.target.options[e.target.selectedIndex].text;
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
        var sCol4 = this.state.col4;
        var sCol6 = this.state.col6;
        var sAnio = this.state.dAnio;
        var sRegresar = this.state.dRegresar;
        var sMesInicial = this.state.dMesInicial;
        var sMesFin = this.state.dMesFin;
        var sCodigoUbigeo = "00";
        var sUbigeo = "Todos los ubigeos";
        var sNumeroDocumento = this.state.dNumeroDocumento;
        var sRazonSocial = this.state.dRazonSocial;
        var sCodigoPartida = this.state.dCodigoPartida;
        var sDescripcionPartida = this.state.dDescripcionPartida;
        var sParametro01 = "";
        var sParametro02 = "";
        var sRegistrosMostrados = this.state.dRegistrosMostrados;

        var sPathname = this.state.dPathname;

        var sIndicador = this.state.dIndicador;

        return (

            <React.Fragment>
                <HeaderReportesB></HeaderReportesB>
                <MenuLateral></MenuLateral>

                <section style={NP1ESTILOS} className="content-wrapper">

                    <TabExpoPais history={this.props.history.push} paramsUrl={this.state.paramsUrl} />
                    <div className="content-header">
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    <h1 style={{ fontSize: '26px' }} className="m-0 text-dark">Ranking de Exportación por Países</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Estadísticas de Exportación</li>
                                        <li className="breadcrumb-item active">Ranking por países</li>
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
                                                    <input type="radio" id="FAD_RadioPaisAgrupadoBloque" value="AGBloque" checked={this.state.option == "AGBloque"} onChange={this.fnCambiarOpcion} />&nbsp;&nbsp;<a style={NADM1ESTILOS} >Bloque económico</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                    <input type="radio" id="FAD_RadioPaisAgrupadoContinente" value="AGContinente" checked={this.state.option == "AGContinente"} onChange={this.fnCambiarOpcion} />&nbsp;&nbsp;<a style={NADM1ESTILOS} >Continente</a>
                                                    <input type="hidden" defaultValue="" id="FAD_RadioPais" />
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
                                    <button type="button" className="btn btn-danger" id="FPB_consultar" onClick={() => this.fnConsultarFiltros(1, "C")} ><i className="fas fa-search"></i> Consultar</button>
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
                                        <ReactHTMLTableToExcel className="btn btn-success" table="tblRankingPais" filename="RptRankingPais" sheet="Sheet" buttonText="Exportar a Excel" />
                                    </label>
                                </div>

                                <hr />
                                <div className="form-group row" hidden={this.state.Ocultar} >
                                    <label ><span className="label-red">Seleccionar cantidad de registros</span></label>
                                    <select name="FEE_NumeroRegistros" id="FEE_NumeroRegistros" value={this.state.ValorOpcion} className="selectReg" onChange={this.fnMostrarRegistros}>
                                        {this.state.MostrarRegistros.map(registro => <option key={registro.VALOR} value={registro.VALOR}>{registro.TEXTO}</option>)}
                                    </select>
                                </div>

                                <div className="table-responsive" id="resultadoBusqueda" hidden={this.state.Ocultar}>

                                    <table id="tblRankingPais" className="table table-bordered">

                                        <table className="table table-bordered">
                                            <thead>
                                                <tr key="">
                                                    <th scope="col">#</th>
                                                    <th scope="col">Código</th>
                                                    <th scope="col" onClick={() => this.sortBy3('BLOQUE_PAIS')}><Link>{sCol3}</Link></th>
                                                    <th scope="col"></th>
                                                    <th scope="col" onClick={() => this.sortBy4('PAIS')}><Link>{sCol4}</Link></th>
                                                    <th scope="col">Peso Neto Kg.</th>
                                                    <th scope="col" onClick={() => this.sortBy6('FOB')}><Link>{sCol6}</Link></th>
                                                    <th scope="col">VAR % {sAnio != '' ? (sAnio + "/" + (Number(sAnio) - 1)) : ""}</th>
                                                </tr>

                                            </thead>
                                            <tbody>
                                                {this.state.Lista.map(resu =>
                                                    <tr key={resu.INDICE}>
                                                        <td className="">{resu.INDICE}</td>
                                                        {/* <td className="">{resu.CODIGO_PAIS}</td> */}

                                                        {/* <td className=""> <Link to={{ pathname: "/detExploracionPaisEmpPart", search: this.fnDevolverSearch03(`${sNumeroDocumento}`, `${sRazonSocial}`, `${resu.CODIGO_PAIS}`,`${resu.PAIS}`, `${sCodigoUbigeo}`, `${sUbigeo}`, `${sParametro01}`, `${sParametro02}`) }} >{resu.CODIGO_PAIS}</Link></td> */}

                                                        <td className="table_td_right">{(sIndicador == "1") ?
                                                            <Link to={{ pathname: sPathname, search: this.fnDevolverSearch(`${sCodigoPartida}`, `${sDescripcionPartida}`, `${resu.CODIGO_PAIS}`, `${resu.PAIS}`, `${sNumeroDocumento}`, `${sRazonSocial}`, `${sCodigoUbigeo}`, `${sUbigeo}`, `${sParametro01}`, `${sParametro02}`) }} >{resu.CODIGO_PAIS}</Link> :
                                                            <Link to={{ pathname: sPathname, search: this.fnDevolverSearching(`${sNumeroDocumento}`, `${sRazonSocial}`, `${resu.CODIGO_PAIS}`, `${resu.PAIS}`, `${sCodigoUbigeo}`, `${sUbigeo}`, `${sParametro01}`, `${sParametro02}`) }} >{resu.CODIGO_PAIS}</Link>}</td>

                                                        <td className="">{resu.BLOQUE_PAIS}</td>
                                                        {/* <td className="">{resu.LinkINFORMACIONPAIS}</td> */}
                                                        <td className=""> <Link to={{ pathname: "/expExploracionPaisInformacion", search: this.fnDevolverSearch02(`${resu.CODIGO_PAIS}`, `${resu.PAIS}`) }} >{resu.LinkINFORMACIONPAIS}</Link></td>
                                                        <td className="">{resu.PAIS}</td>
                                                        <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.PESONETO, 2, "N")}</td>
                                                        <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.FOB, 2, "N")}</td>
                                                        <td className="table_td_right">{FN_FORMATEAR_NUMERO_VAR_FOB(resu.VALOR_FOB_VAR)}</td>
                                                    </tr>
                                                )}
                                            </tbody>

                                            <tfoot>

                                                {this.state.resultadoTotales.map(resuTotal =>
                                                    <tr key={resuTotal.INDICE}>
                                                        <td className="table_td_text" colSpan="5">MOSTRADOS {sRegistrosMostrados} REGISTROS DE {resuTotal.TOTAL_REGISTROS}</td>
                                                        <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTALXP_PESONETO, 2, "N")}</td>
                                                        <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTALXP_FOB, 2, "N")}</td>
                                                        <td className="table_td_right2">{FN_FORMATEAR_NUMERO_VAR_FOB(resuTotal.TOTALXP_FOB_VAR)}</td>
                                                    </tr>
                                                )}

                                                {this.state.resultadoTotales.map(resuTotal =>
                                                    <tr key={resuTotal.INDICE}>
                                                        <td className="table_td_text" colSpan="5">TOTAL DE LOS {resuTotal.TOTAL_REGISTROS} REGISTROS</td>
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

