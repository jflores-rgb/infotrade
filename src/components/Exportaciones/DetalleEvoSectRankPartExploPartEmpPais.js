import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, FN_DEVOLVER_PATH_URL, dataURL, FN_UPDATE_OBJ_PARAM, FN_DEVOLVER_OBJ_PARAM, FN_DEVOLVER_PATH_PARAM, FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_ANIO, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, API_URL, SEPARADOR, FN_FORMATEAR_NUMERO, MOSTRAR_REGISTROS, MOSTRAR_REGISTROS_DEF, NP1ESTILOS, FN_RECUPERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03, FN_FORMATEAR_NUMERO_VAR_FOB } from '../../Constantes';
import Filtro from '../Filtros/FiltroExpExploracionPartEmpPais';
import HeaderReportesB from '../Comunes/HeaderReportesB';
import FooterSesion from '../Comunes/FooterSesion';
import MenuLateral from '../Comunes/MenuLateral';
import TituloData from '../Comunes/TituloData';
import ParamsData from '../Comunes/Params';
import { BrowserRouter as Router, Link } from "react-router-dom";
import $ from "jquery";
import { json2excel } from '../../utils/json2excel';
//Google Analytics
import ReactGA from 'react-ga';

//Google Analytics
var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
//ReactGA.initialize('UA-8757140-5');
// ReactGA.initialize(CodigoGoogleAnalytics);
// ReactGA.pageview(window.location.pathname);

export default class DetalleEvoSectRankPartExploPartEmpPais extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            resultado: []
            , resultadoTotales: []
            , Lista: []
            , ListaParcial: []
            , data: []
            , MostrarRegistros: []
            , ValorOpcion: ""
            , Ocultar: "true"
            , dRegresar: "Volver >>>"
            , dNumeroDocumento: ""
            , dRazonSocial: ""
            , dPartida: ""
            , dPartidaDescripcion: ""
            , dCodigoUbigeo: ""
            , dUbigeo: ""
            , dDatoFiltro: ""
            , dTipoDatoFiltro: ""
            , dMesInicial: ""
            , dMesFin: ""
            , dAnio: ""
            , col3: "Nombre del País▲"
            , col5: "Valor FOB USD▼"
            , dRegistrosMostrados: 0
            , valoresURL: [{
                A1AnioInicialURL: ""
                , A1AnioFinalURL: ""
                , A1CodigoSectorURL: ""
                , A1DescripcionSectorURL: ""
                //
                , A2AnioURL: ""
                , A2MesInicialURL: ""
                , A2MesFinURL: ""
                , A2CodigoGrupoURL: ""
                , A2CodigoSectorURL: ""
                , A2CodigoSectorPPURL: ""
                , A2CodigoPaisURL: ""
                , A2DescripcionPaisURL: ""
                , A2RucURL: ""
                , A2RazonSocialURL: ""
                , A2FobURL: ""
                , A2CodigoUbigeoURL: ""
                , A2DescripcionUbigeoURL: ""
                , AnioURL: ""
                , MesInicialURL: ""
                , MesFinalURL: ""
                , CodigoUbigeoURL: ""
                , DescripcionUbigeoURL: ""
                , RucURL: ""
                , RazonSocialURL: ""
                , CodigoPartidaURL: ""
                , DescripcionPartidaURL: ""
                , UrlPagURL: ""
            }]
            , msgGeneralReporte: ''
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

    }


    componentDidMount() {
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
            var datosAuditoria = FN_RECUPERA_AUDITORIA();
            datosAuditoria.CODIGO_SUBPAGINA = "EXP_EJE_EXPLORACION_PARTIDA_EMP_PAIS";

            let audit = {
                vUSUARIO: datosAuditoria.USUARIO,
                vCODIGO_OPCION: datosAuditoria.CODIGO_OPCION,
                vCODIGO_PAGINA: datosAuditoria.CODIGO_PAGINA,
                vCODIGO_SUBPAGINA: datosAuditoria.CODIGO_SUBPAGINA,
                vURL: `${API_URL}user/RegistrarAuditoria`
            }

            // //Google Analytics
            // var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
            // //ReactGA.initialize('UA-8757140-5');
            ReactGA.initialize(CodigoGoogleAnalytics);
            // ReactGA.pageview(window.location.pathname + window.location.search + datosAuditoria.USUARIO);

            this.fnObtenerParametroMsgGeneralReporte();
            var vURL = decodeURIComponent(this.props.location.search.substring(1));
            let dataPage = FN_DEVOLVER_OBJ_PARAM(vURL);
            debugger
            var paramsUrl = {
                filtro_anio: dataPage.pAnio
                , filtro_anioinicio: dataPage.pAnioInicioFiltro
                , filtro_mesinicio: (dataPage.pMesInicioFiltro == "" || dataPage.pMesInicioFiltro == undefined) ? "01" : dataPage.pMesInicioFiltro
                , filtro_aniofin: dataPage.pAnioFinFiltro
                , filtro_mesfin: (dataPage.pMesFinFiltro == "" || dataPage.pMesFinFiltro == undefined) ? "12" : dataPage.pMesFinFiltro
                , filtro_sector: dataPage.pSector
                , filtro_sectorcompleto: dataPage.pSectorDescripcion
                , filtro_pais: dataPage.pPaisFiltro
                , filtro_pais_descripcion: dataPage.pPaisDescripcionFiltro

                , filtro_sector_promperu: (dataPage.pSectorPromperu == "" || dataPage.pSectorPromperu == undefined) ? "" : dataPage.pSectorPromperu
                , filtro_sector_promperu_completo: (dataPage.pSectorPromperuDescripcion == "" || dataPage.pSectorPromperuDescripcion == undefined) ? "" : dataPage.pSectorPromperuDescripcion
                , filtro_grupo: (dataPage.pGrupo == "" || dataPage.pGrupo == undefined) ? "" : dataPage.pGrupo
                , filtro_grupo_descripcion: (dataPage.pGrupoDescripcion == "" || dataPage.pGrupoDescripcion == undefined) ? "" : dataPage.pGrupoDescripcion
                , filtro_partida: dataPage.pPartidaFiltro
                , filtro_partidadescripcion: dataPage.pPartidaDescripcionFiltro
                , filtro_ruc: dataPage.pRucFiltro
                , filtro_rucdescripcion: dataPage.pRucDescripcionFiltro

                , filtro_bloque: dataPage.pBloque
                , filtro_bloque_descripcion: dataPage.pBloqueDescripcion
                , filtro_fob: (dataPage.pFob == "" || dataPage.pFob == undefined) ? "" : dataPage.pFob

                , filtro_ubigeo: (dataPage.pUbigeo == "" || dataPage.pUbigeo == undefined) ? "" : dataPage.pUbigeo
                , filtro_ubigeodescripcion: dataPage.pUbigeoDescripcion
                , filtro_opcion: dataPage.pOpcionFiltroData
                , filtro_opcion_data: dataPage.pOpcionFiltroData
                , filtro_page_nivel: dataPage.pPageNivel
                , filtro_page_path: FN_DEVOLVER_PATH_PARAM(dataPage.pPagePath, "detEvoSectRankPartExploPartEmpPais", dataPage.pPageNivel, dataPage.pPageDireccion)
                , filtro_page_direccion: dataPage.pPageDireccion
                , flag_partida: (dataPage.pFlagPartida == undefined) ? false : dataPage.pFlagPartida
                , flag_empresa: (dataPage.pFlagEmpresa == undefined) ? false : dataPage.pFlagEmpresa
            }
            this.setState({
                paramsUrl, audit
            }, async () => {
                if (vURL)
                    this.fnConsultarFiltros("1", "I", 'init');
            });


            fnRegistrarAuditoriaGlobal(datosAuditoria.USUARIO, datosAuditoria.CODIGO_OPCION, datosAuditoria.CODIGO_PAGINA, datosAuditoria.CODIGO_SUBPAGINA);
        }

        const Script08 = document.createElement("script");
        Script08.src = "js/utils.js";
        Script08.async = true;
        document.body.appendChild(Script08);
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

        const url = `${API_URL}Exportaciones/ExportacionesExploracionPartidaEmpresaPaisListar`;
        var vNumeroDocumento = this.state.paramsUrl.filtro_ruc; //this.state.valoresURL[0].RucURL; 
        var vPartida = this.state.paramsUrl.filtro_partida; //this.state.valoresURL[0].CodigoPartidaURL; 
        var vCodigoUbigeo = this.state.paramsUrl.filtro_ubigeo; //this.state.valoresURL[0].CodigoUbigeoURL; 
        var vAnioInicial = this.state.paramsUrl.filtro_anio; //this.state.valoresURL[0].AnioURL; 
        var vMesInicial = this.state.paramsUrl.filtro_mesinicio; //this.state.valoresURL[0].MesInicialURL; 
        var vMesFinal = this.state.paramsUrl.filtro_mesfin; //this.state.valoresURL[0].MesFinalURL;  
        var vExportacionExcel = "N";

        var vRazonSocial = this.state.valoresURL[0].RazonSocialURL;
        var vPartidaDescripcion = this.state.valoresURL[0].DescripcionPartidaURL;


        var vUbigeo = "";
        if (vCodigoUbigeo == "00" || vCodigoUbigeo == "")
            vUbigeo = "Todos los departamentos";
        else
            vUbigeo = this.state.paramsUrl.pUbigeoDescripcion; //this.state.valoresURL[0].DescripcionUbigeoURL;  

        if (tipo == "C") {
            this.setState({ ValorOpcion: MOSTRAR_REGISTROS_DEF });
            // vAnioInicial = document.getElementById("FPB_anioinicio").value;
            // vMesInicial = document.getElementById("FPB_mesinicio").value;
            // vMesFinal = document.getElementById("FPB_mesfin").value;
        }

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');



        axios.post(url,
            {
                NumeroDocumento: vNumeroDocumento,
                Partida: vPartida,
                CodigoUbigeo: vCodigoUbigeo,
                Anio1Consulta: vAnioInicial,
                Mes1Consulta: vMesInicial,
                Mes2Consulta: vMesFinal,
                ExportacionExcel: vExportacionExcel
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {
                this.setState({
                    resultado: datos.data.vResult,
                    resultadoTotales: datos.data.vResultTotales
                });

                this.setState({ dPartida: vPartida });
                this.setState({ dPartidaDescripcion: vPartidaDescripcion });
                this.setState({ dNumeroDocumento: vNumeroDocumento });
                this.setState({ dRazonSocial: vRazonSocial });
                this.setState({ dCodigoUbigeo: vCodigoUbigeo });
                this.setState({ dUbigeo: vUbigeo });
                //this.setState({dDatoFiltro: vDatoFiltro});
                //.setState({dTipoDatoFiltro: vTipoDatoFiltro});
                this.setState({ dAnio: vAnioInicial });
                this.setState({ dMesInicial: vMesInicial });
                this.setState({ dMesFin: vMesFinal });

                if (this.state.resultado.length > 0) {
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
                    alert(this.state.msgGeneralReporte);
                }

                //    if(this.state.resultadototales[0].TOTAL_REGISTROS > 0)
                //         this.setState({Ocultar: ""});
                //    else
                //         this.setState({Ocultar: "true"});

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


    fnDevolverSearch(pCodigoPais, pPais, pRuc, pRazonSocial, pPartida, pPartidaDescripcion, pCodigoUbigeo, pUbigeo, pDatoFiltro, pTipoDatoFiltro) {

        var vURL = decodeURIComponent(this.props.location.search.substring(1));

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisFiltro, pCodigoPais);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisDescripcionFiltro, pPais);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaFiltro, this.state.paramsUrl.filtro_partida);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaDescripcionFiltro, this.state.paramsUrl.filtro_partidadescripcion);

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
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucFiltro, this.state.paramsUrl.filtro_ruc);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucDescripcionFiltro, this.state.paramsUrl.filtro_rucdescripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFob, this.state.paramsUrl.filtro_fob);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iUbigeo, this.state.paramsUrl.filtro_ubigeo);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iUbigeoDescripcion, this.state.paramsUrl.filtro_ubigeodescripcion);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPagePath, this.state.paramsUrl.filtro_page_path);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageDireccion, dataURL.DIRECCION_SIGUIENTE);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageNivel, parseInt(this.state.paramsUrl.filtro_page_nivel, 0) + 1);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFlagEmpresa, this.state.paramsUrl.flag_empresa);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFlagPartida, this.state.paramsUrl.flag_partida);

        return encodeURIComponent(vURL);

    }


    fnDevolver(pPartida, pAnio, pMesInicial, pMesfin, dCodigoUbigeo, dUbigeo) {
        var vSeparador = SEPARADOR;
        var vTrama = "";
        vTrama = vTrama +
            pPartida + vSeparador +
            // dCodigoUbigeo + vSeparador +
            // dUbigeo + vSeparador +
            pAnio + vSeparador +
            pMesInicial + vSeparador +
            pMesfin;

        return encodeURIComponent(vTrama);
    }


    fnDevolverSearch02(pPartida, pPartidaDescripcion, pCodigoUbigeo, pUbigeo, pDatoFiltro, pTipoDatoFiltro, pAnio, pMesInicial, pMesFin) {
        var vURL = decodeURIComponent(this.props.location.search.substring(1));
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnio, this.state.paramsUrl.filtro_anio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesInicioFiltro, this.state.paramsUrl.filtro_mesinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesFinFiltro, this.state.paramsUrl.filtro_mesfin);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPagePath, this.state.paramsUrl.filtro_page_path);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageDireccion, dataURL.DIRECCION_VOLVER);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageNivel, parseInt(this.state.paramsUrl.filtro_page_nivel, 0) - 1);

        if (!this.state.paramsUrl.flag_empresa || this.state.paramsUrl.flag_empresa == "false") {
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucFiltro, "");
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucDescripcionFiltro, "");
        } else {
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucFiltro, this.state.paramsUrl.filtro_ruc);
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucDescripcionFiltro, this.state.paramsUrl.filtro_rucdescripcion);
        }

        if (!this.state.paramsUrl.flag_partida || this.state.paramsUrl.flag_partida == "false") {
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaFiltro, "");
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaDescripcionFiltro, "");
        } else {
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaFiltro, this.state.paramsUrl.filtro_partida);
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaDescripcionFiltro, this.state.paramsUrl.filtro_partidadescripcion);
        }

        return encodeURIComponent(vURL);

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


    fnExportaDatos = () => {
        fnRegistrarAuditoriaGlobal(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_EXPORTAR_A_EXCEL);
        const url = `${API_URL}Exportaciones/ExportacionesExploracionPartidaEmpresaPaisListarExcel`;

        // var vNumeroDocumento = this.state.valoresURL[0].RucURL;
        // var vPartida = this.state.valoresURL[0].PartidaURL;
        // var vCodigoUbigeo = this.state.valoresURL[0].CodigoUbigeoURL;
        // var vAnioInicial = document.getElementById("FPB_anioinicio").value;
        // var vMesInicial = document.getElementById("FPB_mesinicio").value;
        // var vMesFinal = document.getElementById("FPB_mesfin").value;
        var vNumeroDocumento = this.state.paramsUrl.filtro_ruc; //this.state.valoresURL[0].RucURL; 
        var vPartida = this.state.paramsUrl.filtro_partida; //this.state.valoresURL[0].CodigoPartidaURL; 
        var vCodigoUbigeo = this.state.paramsUrl.filtro_ubigeo; //this.state.valoresURL[0].CodigoUbigeoURL; 
        var vAnioInicial = this.state.paramsUrl.filtro_anio; //this.state.valoresURL[0].AnioURL; 
        var vMesInicial = this.state.paramsUrl.filtro_mesinicio; //this.state.valoresURL[0].MesInicialURL; 
        var vMesFinal = this.state.paramsUrl.filtro_mesfin;

        var vExportacionExcel = "S";

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                NumeroDocumento: vNumeroDocumento,
                Partida: vPartida,
                CodigoUbigeo: vCodigoUbigeo,
                Anio1Consulta: vAnioInicial,
                Mes1Consulta: vMesInicial,
                Mes2Consulta: vMesFinal,
                ExportacionExcel: vExportacionExcel
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {

                let data = datos.data.vResult;

                try {
                    json2excel({
                        data,
                        name: 'RepPartEmpPais',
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

    fnObtenerParametroMsgGeneralReporte() {
        const url = `${API_URL}Comunes/ObtenerParametroMensajeGeneralReporte`;

        axios.post(url
            , { headers: { 'Accept': 'application/json' } })
            .then((data) => {
                console.log(data);
                this.setState({ "msgGeneralReporte": data.data.vResult.VALOR });
            })
            .catch(function (error) {
                console.log(error);
                alert('Error de comunicación');
            });
    }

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
        if (e.target.id == "FPB_anioinicio")
            datafilter.filtro_anio = e.target.value;
        else if (e.target.id == "FPB_mesinicio")
            datafilter.filtro_mesinicio = e.target.value;
        else if (e.target.id == "FPB_mesfin")
            datafilter.filtro_mesfin = e.target.value;
        else if (e.target.id == "FIL_pais") {
            datafilter.filtro_pais = e.target.value;
            datafilter.filtro_pais_descripcion = e.target.options[e.target.selectedIndex].text;
        }
        else if (e.target.id == "FIL_region") {
            datafilter.filtro_region = e.target.value;
            datafilter.filtro_region_descripcion = e.target.options[e.target.selectedIndex].text;
        }
        this.setState({
            paramsUrl: datafilter
        });

    }

    render() {

        var sPartida = this.state.dPartida;
        var sPartidaDescripcion = this.state.dPartidaDescripcion;
        var sRuc = this.state.dNumeroDocumento;
        var sRazonSocial = this.state.dRazonSocial;
        var sUbigeo = this.state.dUbigeo;
        var sCodigoUbigeo = this.state.dCodigoUbigeo
        var sDatoFiltro = this.state.dDatoFiltro;
        var sTipoDatoFiltro = this.state.dTipoDatoFiltro;
        var sAnio = this.state.dAnio;
        var sMesInicial = this.state.dMesInicial;
        var sMesFin = this.state.dMesFin;
        var sCol3 = this.state.col3;
        var sCol5 = this.state.col5;
        var sRegistrosMostrados = this.state.dRegistrosMostrados;
        var sRegresar = this.state.dRegresar;

        let sUrlRegresar = this.state.valoresURL[0].urlPag2;
        let URL_OLD = FN_DEVOLVER_PATH_URL(this.state.paramsUrl.filtro_page_path, parseInt(this.state.paramsUrl.filtro_page_nivel, 0) - 1)

        return (

            <React.Fragment>
                <HeaderReportesB></HeaderReportesB>
                <MenuLateral></MenuLateral>
                <section style={NP1ESTILOS} className="content-wrapper">
                    <div className="content-header">
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    {/* <h1 className="m-0 text-dark">Detalle de Exportacion por:</h1> */}
                                    {/* <h1 className="m-0 text-dark">Detalle de Exportacion</h1> */}
                                    <h1 className="m-0 text-dark">Exploración por Partidas</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        {/* <li className="breadcrumb-item">Estadísticas de Exportación</li> */}
                                        <li className="breadcrumb-item active">Exploración por Partidas</li>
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
                            <ParamsData Params={this.state.paramsUrl} />
                            <Filtro fnChangeControl={this.fnChangeControl} paramsUrl={this.state.paramsUrl} ValoresURL={this.state.valoresURL[0]} />

                            <form>

                                <div className="form-group text-center mt-4">
                                    <button type="button" className="btn btn-danger" id="FPB_consultar" onClick={() => this.fnConsultarFiltros(1, "C")} ><i className="fas fa-search"></i> Consultar</button>
                                    &nbsp;<button type="button" hidden={this.state.Ocultar} className="btn btn-success" onClick={this.fnExportaDatos}><i className="fas fa-download"></i> Exportar a Excel</button>
                                </div>

                                <hr />

                                <div className="row">

                                    {/* <div className="row col-sm-4">
                                        &nbsp;&nbsp;&nbsp;&nbsp;
                                        <h3>Ubigeo : </h3><p className="float-sm-right">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{sUbigeo}</p> 
                                    </div>    */}

                                    {/* <div className="row col-sm-8">
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                        <h3>Partida : </h3><p className="float-sm-right">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{sPartida}   |   {sPartidaDescripcion}</p> 
                                    </div> */}

                                    {/* <div className="row col-sm-9">
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                        <h3>Empresa : </h3><p className="float-sm-right">&nbsp;&nbsp;&nbsp;&nbsp;{sRazonSocial} (RUC: {sRuc} )</p> 
                                    </div>   */}

                                    <div className="row col-sm-4">
                                        &nbsp;&nbsp;
                                        <p className="float-sm-right">&nbsp;&nbsp;&nbsp;<Link style={{ textDecoration: 'underline', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Helvetica' }} to={{ pathname: `/${URL_OLD}`, search: this.fnDevolverSearch02(`${sPartida}`, `${sPartidaDescripcion}`, `${sCodigoUbigeo}`, `${sUbigeo}`, `${sDatoFiltro}`, `${sTipoDatoFiltro}`, `${sAnio}`, `${sMesInicial}`, `${sMesFin}`) }}>{sRegresar}</Link></p>
                                        {/* <p className="float-sm-right">&nbsp;&nbsp;&nbsp;<a href="javascript:;" className='backPage' id="backPage" style={{ textDecoration: 'underline', fontWeight: 'bold', fontSize: '15px', fontFamily:'Helvetica' }} >{sRegresar}</a></p>                                                                                                             */}
                                    </div>

                                    {/* <div className="row col-sm-12">
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                        <h3>Partida : </h3><p className="float-sm-right">&nbsp;&nbsp;&nbsp;{sPartida}  </p>  &nbsp;&nbsp;&nbsp;&nbsp;
                                        <h3>Empresa : </h3><p className="float-sm-right">&nbsp;&nbsp;&nbsp;{sRuc}  |  {sRazonSocial}  </p>  &nbsp;&nbsp;&nbsp;&nbsp;
                                        <h3>Ubigeo : </h3><p className="float-sm-right">&nbsp;&nbsp;&nbsp; {sUbigeo}  </p>                                       
                                    </div>                             */}
                                </div>

                                <div id="div_puntonavegacion" className="estilo_navegacion">
                                    <b>Partida :</b> {sPartida}   |   {sPartidaDescripcion}&nbsp;&nbsp;<b>Empresa :</b> {sRazonSocial} (RUC: {sRuc})&nbsp;&nbsp;<b>Ubigeo :</b> {sUbigeo}
                                </div>

                                <hr />

                                <div className="form-group row" hidden={this.state.Ocultar} >
                                    <label ><span className="label-red">Seleccionar cantidad de registros</span></label>
                                    <select name="FEE_NumeroRegistros" id="FEE_NumeroRegistros" value={this.state.ValorOpcion} className="selectReg" onChange={this.fnMostrarRegistros}>
                                        {this.state.MostrarRegistros.map(registro => <option key={registro.VALOR} value={registro.VALOR}>{registro.TEXTO}</option>)}
                                    </select>
                                </div>

                                <div className="table-responsive" id="resultadoBusqueda" hidden={this.state.Ocultar} >

                                    <table className="table table-bordered">
                                        <thead>
                                            <tr key="">
                                                <th scope="col">#</th>
                                                <th scope="col">Código</th>
                                                <th scope="col" onClick={() => this.sortBy3('PAIS')}><Link>{sCol3}</Link></th>
                                                <th scope="col">Peso Neto Kg.</th>
                                                <th scope="col" onClick={() => this.sortBy5('FOB')}><Link>{sCol5}</Link></th>
                                                <th scope="col">VAR % {sAnio != '' ? (sAnio + "/" + (Number(sAnio) - 1)) : ""}</th>
                                            </tr>

                                        </thead>
                                        <tbody>

                                            {this.state.Lista.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    <td className="">{resu.INDICE}</td>
                                                    <td className="">{resu.CODIGO_PAIS}</td>
                                                    <td> <Link to={{ pathname: "/detEvoSectRankPartExploPartEmpPaisDua", search: this.fnDevolverSearch(`${resu.CODIGO_PAIS}`, `${resu.PAIS}`, `${sRuc}`, `${sRazonSocial}`, `${sPartida}`, `${sPartidaDescripcion}`, `${sCodigoUbigeo}`, `${sUbigeo}`, `${sDatoFiltro}`, `${sTipoDatoFiltro}`) }} >{resu.PAIS}</Link></td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.FOB, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO_VAR_FOB(resu.VALOR_FOB_VAR)}</td>
                                                </tr>
                                            )}

                                        </tbody>

                                        <tfoot>
                                            {this.state.resultadoTotales.map(resuTotal =>
                                                <tr key={resuTotal.INDICE}>
                                                    <td className="table_td_text" colSpan="3">MOSTRADOS {sRegistrosMostrados} REGISTROS DE {resuTotal.TOTAL_REGISTROS} </td>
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

                                        {/* <tfoot>
                                            {this.state.resultadototales.map(resutotal =>
                                                <tr key={resutotal.INDICE}><th key={resutotal.INDICE}>
                                                    TOTAL REGISTROS: {FN_FORMATEAR_NUMERO(resutotal.TOTAL_REGISTROS, 0, "N")} &nbsp;&nbsp;&nbsp;&nbsp;TOTAL FOB: {FN_FORMATEAR_NUMERO(resutotal.TOTAL_FOB, 2, "N")} &nbsp;&nbsp;&nbsp;&nbsp;TOTAL PESO NETO: {FN_FORMATEAR_NUMERO(resutotal.TOTAL_PESONETO, 3, "N")}
                                                </th></tr>
                                            )}

                                        </tfoot> */}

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

