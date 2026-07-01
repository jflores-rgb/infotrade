import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import {
    EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL,
    dataURL, FN_UPDATE_OBJ_PARAM, FN_DEVOLVER_OBJ_PARAM, FN_DEVOLVER_PATH_PARAM, MENSAJE_SIN_RESULTADOS,
    FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, FN_GENERA_AUDITORIA, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_ANIO,
    FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, API_URL, SEPARADOR, FN_FORMATEAR_NUMERO, MOSTRAR_REGISTROS, MOSTRAR_REGISTROS_DEF, NP1ESTILOS,
    FN_RECUPERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03, FN_FORMATEAR_NUMERO_VAR_FOB
} from '../../Constantes';
import Filtro from '../Filtros/FiltroExpEvolucionPartida';
import TabExpoPartida from '../Tabs/TabExpoPartida';
import HeaderReportesB from '../Comunes/HeaderReportesB';
import FooterSesion from '../Comunes/FooterSesion';
import MenuLateral from '../Comunes/MenuLateral';
import { BrowserRouter as Router, Link } from "react-router-dom";
import $ from "jquery";
import { json2excel } from '../../utils/json2excel';
import ReactHTMLTableToExcel from 'react-html-table-to-excel';
//Google Analytics
import ReactGA from 'react-ga';
import TituloData from '../Comunes/TituloData';
import ParamsData from '../Comunes/Params';
//Google Analytics
// var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
// //ReactGA.initialize('UA-8757140-5');
// ReactGA.initialize(CodigoGoogleAnalytics);
// ReactGA.pageview(window.location.pathname);

export default class DetalleEvolucionPartida extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            Lista: []
            , ListaParcial: []
            , resultado: []
            , resultadoTotales: []
            , resultadoPartidas: []
            , MostrarRegistros: []
            , DatosPartida: []
            , ValorOpcion: ""
            , col3: "Descripción▲"
            , col5: "Valor FOB USD▼"
            , Ocultar: "true"
            , dRegresar: "Volver >>>"
            , dFOB: ""
            , dPESONETO: ""
            , dRegistrosMostrados: 0
            , dAnio: ""
            , dMesInicial: ""
            , dMesFin: ""

            , dAnioInicial: ""
            , dAnioFinal: ""
            , dCodigoPartida: ""
            , dDescripcionPartida: ""
            , dCodigoBloque: ""
            , dDescripcionBloque: ""
            , dCodigoContinente: ""
            , dDescripcionContinente: ""
            , dCodigoPais: ""
            , dDescripcionPais: ""
            , dCodigoUbigeo: ""
            , dDescripcionUbigeo: ""

            , dCOUDE: ""
            , dCUODE_DESC: ""
            , dSECTOR: ""
            , dSECTOR_DESC: ""
            , dTIPO: ""
            , dFECHA_INICIO: ""
            , dFECHA_FIN: ""
            , dDatoFiltro: ""
            , dTipoDatoFiltro: ""
            , valoresURL: [{
                AnioInicialURL: ""
                , AnioFinalURL: ""
                , CodigoPartidaURL: ""
                , DescripcionPartidaURL: ""
                , CodigoBloqueURL: ""
                , DescripcionBloqueURL: ""
                , CodigoContinenteURL: ""
                , DescripcionContinenteURL: ""
                , CodigoPaisURL: ""
                , DescripcionPaisURL: ""
                , CodigoUbigeoURL: ""
                , DescripcionUbigeoURL: ""
                , isParameterURL: false
            }]
            , msgGeneralReporte: ''
            , AnioInicial: "1994"
            , AnioFinal: "2020"
            , paramsUrl: {}
            , audit: {}
        }
        // this.fnObtenerParametroMsgGeneralReporte();
        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnDevolverSearch = this.fnDevolverSearch.bind(this);
        this.fnChangeControl = this.fnChangeControl.bind(this);
        this.fnChangeControlInput = this.fnChangeControlInput.bind(this);


    }

    fnDevolverSearch(pPartida, pPartidaDescripcion, pCodigoPais, pPais, pCodigoUbigeo, pUbigeo, pDatoFiltro, pTipoDatoFiltro) {
        var vAnio = document.getElementById("FIL_anioinicio").value;
        var vMesInicial = document.getElementById("FIL_anioinicio").value;
        var vMesFin = document.getElementById("FIL_anioinicio").value;
        //var vCodigoUbigeo = document.getElementById("REG_departamento").value;

        var vSeparador = SEPARADOR;
        var vTrama = "";
        vTrama = vTrama +
            pPartida + vSeparador +
            pPartidaDescripcion + vSeparador +
            pCodigoPais + vSeparador +
            pPais + vSeparador +
            pCodigoUbigeo + vSeparador +
            pUbigeo + vSeparador +
            pDatoFiltro + vSeparador +
            pTipoDatoFiltro + vSeparador +
            vAnio + vSeparador +
            vMesInicial + vSeparador +
            vMesFin;

        return encodeURIComponent(vTrama);
    }

    fnDevolverSearching(pPartida, pPartidaDescripcion, pBloque, pCodigoUbigeo, pAnioInicial, pAnioFinal, pIndicador) {
        var vURL = decodeURIComponent(this.props.location.search.substring(1));

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnio, pAnioFinal);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnioInicioFiltro, this.state.paramsUrl.filtro_anioinicio);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesInicioFiltro, this.state.paramsUrl.filtro_mesinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesFinFiltro, this.state.paramsUrl.filtro_mesfin);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnioFinFiltro, this.state.paramsUrl.filtro_aniofin);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaFiltro, this.state.paramsUrl.filtro_partida);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaDescripcionFiltro, this.state.paramsUrl.filtro_partidadescripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iContinente, this.state.paramsUrl.filtro_continente);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iContinenteDescripcion, this.state.paramsUrl.filtro_continente_descripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisFiltro, this.state.paramsUrl.filtro_pais);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisDescripcionFiltro, this.state.paramsUrl.filtro_pais_descripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucFiltro, this.state.paramsUrl.filtro_ruc);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucDescripcionFiltro, this.state.paramsUrl.filtro_rucdescripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iUbigeo, this.state.paramsUrl.filtro_ubigeo);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iUbigeoDescripcion, this.state.paramsUrl.filtro_ubigeodescripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFiscal, this.state.paramsUrl.filtro_fiscal);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iBloque, this.state.paramsUrl.filtro_bloque);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iBloqueDescripcion, this.state.paramsUrl.filtro_bloque_descripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageNivel, 0);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPagePath, "");
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageDireccion, dataURL.DIRECCION_SIGUIENTE);

        return encodeURIComponent(vURL);
    }

    fnDevolverSearch02(pDatoFiltro, pTipoDatoFiltro) {
        var vSeparador = SEPARADOR;
        var vTrama = "";
        vTrama = vTrama +
            pDatoFiltro + vSeparador +
            pTipoDatoFiltro;

        return encodeURIComponent(vTrama);
    }

    fnDevolver(pCodigoPais, pPais, pCodigoUbigeo, pUbigeo, pDatoFiltro, pTipoDatoFiltro, pAnio, pMesInicial, pMesfin) {
        var vSeparador = SEPARADOR;
        var vTrama = "";
        vTrama = vTrama +
            pCodigoPais + vSeparador +
            pPais + vSeparador +
            pCodigoUbigeo + vSeparador +
            pUbigeo + vSeparador +
            pDatoFiltro + vSeparador +
            pTipoDatoFiltro + vSeparador +
            pAnio + vSeparador +
            pMesInicial + vSeparador +
            pMesfin;

        return encodeURIComponent(vTrama);
    }

    fnDevolver02() {

        var vURL = decodeURIComponent(this.props.location.search.substring(1));

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnioInicioFiltro, this.state.paramsUrl.filtro_anioinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnioFinFiltro, this.state.paramsUrl.filtro_aniofin);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaFiltro, this.state.paramsUrl.filtro_partida);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaDescripcionFiltro, this.state.paramsUrl.filtro_partidadescripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iContinente, this.state.paramsUrl.filtro_continente);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iContinenteDescripcion, this.state.paramsUrl.filtro_continente_descripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisFiltro, this.state.paramsUrl.filtro_pais);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisDescripcionFiltro, this.state.paramsUrl.filtro_pais_descripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucFiltro, this.state.paramsUrl.filtro_ruc);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucDescripcionFiltro, this.state.paramsUrl.filtro_rucdescripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iUbigeo, this.state.paramsUrl.filtro_ubigeo);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iUbigeoDescripcion, this.state.paramsUrl.filtro_ubigeodescripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iBloque, this.state.paramsUrl.filtro_bloque);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iBloqueDescripcion, this.state.paramsUrl.filtro_bloque_descripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFiscal, this.state.paramsUrl.filtro_fiscal);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageNivel, parseInt(this.state.paramsUrl.filtro_page_nivel, 0) + 1);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPagePath, this.state.paramsUrl.filtro_page_path);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageDireccion, dataURL.DIRECCION_SIGUIENTE);



        return encodeURIComponent(vURL);


        // let vA1AnioInicial = this.state.dAnioInicial;
        // let vA1AnioFinal = this.state.dAnioFinal;
        // let vA1CodigoPartida = this.state.dCodigoPartida;
        // let vA1DescripcionPartida = this.state.dDescripcionPartida;
        // let vA1CodigoPais = this.state.dCodigoPais;
        // let vA1DescripcionPais = this.state.dDescripcionPais;
        // let vA1CodigoContinente = this.state.dCodigoContinente;
        // let vA1DescripcionContinente = this.state.dDescripcionContinente;
        // let vA1CodigoBloque = this.state.dCodigoBloque;
        // let vA1DescripcionBloque = this.state.dDescripcionBloque;
        // let vA1CodigoUbigeo = this.state.dCodigoUbigeo;
        // let vA1DescripcionUbigeo = this.state.dDescripcionUbigeo; 
        // let vAnioInicial = vA1AnioInicial;
        // let vAnioFinal = vA1AnioFinal;
        // let vCodigoPartida = vA1CodigoPartida;
        // let vDescripcionPartida = vA1DescripcionPartida;
        // let vCodigoBloque = vA1CodigoBloque;
        // let vDescripcionBloque = vA1DescripcionBloque;
        // let vCodigoContinente = vA1CodigoContinente;
        // let vDescripcionContinente = vA1DescripcionContinente;
        // let vCodigoPais = vA1CodigoPais;
        // let vDescripcionPais = vA1DescripcionPais;
        // let vCodigoUbigeo = vA1CodigoUbigeo;
        // let vDescripcionUbigeo = vA1DescripcionUbigeo; 
        // var vSeparador = SEPARADOR;
        // var vTrama = ""; 
        // vTrama = vTrama +
        //     vA1AnioInicial + vSeparador +
        //     vA1AnioFinal + vSeparador +
        //     vA1CodigoPartida + vSeparador +
        //     vA1DescripcionPartida + vSeparador +
        //     vA1CodigoPais + vSeparador +
        //     vA1DescripcionPais + vSeparador +
        //     vA1CodigoContinente + vSeparador +
        //     vA1DescripcionContinente + vSeparador +
        //     vA1CodigoBloque + vSeparador +
        //     vA1DescripcionBloque + vSeparador +
        //     vA1CodigoUbigeo + vSeparador +
        //     vA1DescripcionUbigeo + vSeparador + 
        //     vAnioInicial + vSeparador +
        //     vAnioFinal + vSeparador +
        //     vCodigoPartida + vSeparador +
        //     vDescripcionPartida + vSeparador +
        //     vCodigoBloque + vSeparador +
        //     vDescripcionBloque + vSeparador +
        //     vCodigoContinente + vSeparador +
        //     vDescripcionContinente + vSeparador +
        //     vCodigoPais + vSeparador +
        //     vDescripcionPais + vSeparador +
        //     vCodigoUbigeo + vSeparador +
        //     vDescripcionUbigeo; 
        // return encodeURIComponent(vTrama);
    }

    fnDevolverSearching03(pPartida, pPartidaDescripcion, pBloque, pCodigoUbigeo, pAnioInicial, pAnioFinal, pIndicador) {

        var vURL = decodeURIComponent(this.props.location.search.substring(1));

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnio, pAnioFinal);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnioInicioFiltro, this.state.paramsUrl.filtro_anioinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnioFinFiltro, this.state.paramsUrl.filtro_aniofin);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaFiltro, this.state.paramsUrl.filtro_partida);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaDescripcionFiltro, this.state.paramsUrl.filtro_partidadescripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iContinente, this.state.paramsUrl.filtro_continente);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iContinenteDescripcion, this.state.paramsUrl.filtro_continente_descripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesInicioFiltro, this.state.paramsUrl.filtro_mesinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesFinFiltro, this.state.paramsUrl.filtro_mesfin);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisFiltro, this.state.paramsUrl.filtro_pais);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisDescripcionFiltro, this.state.paramsUrl.filtro_pais_descripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucFiltro, this.state.paramsUrl.filtro_ruc);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucDescripcionFiltro, this.state.paramsUrl.filtro_rucdescripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iUbigeo, this.state.paramsUrl.filtro_ubigeo);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iUbigeoDescripcion, this.state.paramsUrl.filtro_ubigeodescripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFiscal, this.state.paramsUrl.filtro_fiscal);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iBloque, this.state.paramsUrl.filtro_bloque);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iBloqueDescripcion, this.state.paramsUrl.filtro_bloque_descripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageNivel, 0);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPagePath, "");
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageDireccion, dataURL.DIRECCION_SIGUIENTE);



        return encodeURIComponent(vURL);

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
            var vCODIGO_PAGINA = "EXP_EVOLUCION_PARTIDA";
            var vCODIGO_SUBPAGINA = "";

            let audit = {
                vUSUARIO: vUSUARIO,
                vCODIGO_OPCION: vCODIGO_OPCION,
                vCODIGO_PAGINA: vCODIGO_PAGINA,
                vCODIGO_SUBPAGINA: vCODIGO_SUBPAGINA,
                vURL: `${API_URL}user/RegistrarAuditoria`
            }

            // //Google Analytics
            // var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
            // //ReactGA.initialize('UA-8757140-5');
            // ReactGA.initialize(CodigoGoogleAnalytics);
            // ReactGA.pageview(window.location.pathname + window.location.search + vUSUARIO);

            FN_GENERA_AUDITORIA(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);

            var vURL = decodeURIComponent(this.props.location.search.substring(1));
            let dataPage = FN_DEVOLVER_OBJ_PARAM(vURL);
            debugger
            var paramsUrl = {
                filtro_anio: dataPage.pAnio
                , filtro_periodo: (dataPage.pPeriodoMes == "" || dataPage.pPeriodoMes == undefined) ? "00" : dataPage.pPeriodoMes
                , filtro_anioinicio: (dataPage.pAnioInicioFiltro == "" || dataPage.pAnioInicioFiltro == undefined) ? ACTUALIZADO_AL_ANIO : dataPage.pAnioInicioFiltro
                , filtro_mesinicio: (dataPage.pMesInicioFiltro == "" || dataPage.pMesInicioFiltro == undefined) ? "01" : dataPage.pMesInicioFiltro
                , filtro_aniofin: (dataPage.pAnioFinFiltro == "" || dataPage.pAnioFinFiltro == undefined) ? ACTUALIZADO_AL_ANIO : dataPage.pAnioFinFiltro
                , filtro_mesfin: (dataPage.pMesFinFiltro == "" || dataPage.pMesFinFiltro == undefined) ? "12" : dataPage.pMesFinFiltro
                , filtro_sector: (dataPage.pSector == "" || dataPage.pSector == undefined) ? "00" : dataPage.pSector
                , filtro_sectorcompleto: (dataPage.pSectorDescripcion == "" || dataPage.pSectorDescripcion == undefined) ? "00" : dataPage.pSectorDescripcion

                , filtro_sector_promperu: (dataPage.pSectorPromperu == "" || dataPage.pSectorPromperu == undefined) ? "00" : dataPage.pSectorPromperu
                , filtro_sector_promperu_completo: (dataPage.pSectorPromperuDescripcion == "" || dataPage.pSectorPromperuDescripcion == undefined) ? "00" : dataPage.pSectorPromperuDescripcion

                , filtro_grupo: dataPage.pGrupo
                , filtro_grupo_descripcion: dataPage.pGrupoDescripcion
                , filtro_partida: dataPage.pPartidaFiltro == undefined ? "" : dataPage.pPartidaFiltro
                , filtro_partidadescripcion: dataPage.pPartidaDescripcionFiltro == undefined ? "" : dataPage.pPartidaDescripcionFiltro
                , filtro_ruc: (dataPage.pRucFiltro == "" || dataPage.pRucFiltro == undefined) ? "" : dataPage.pRucFiltro
                , filtro_rucdescripcion: (dataPage.pRucDescripcionFiltro == "" || dataPage.pRucDescripcionFiltro == undefined) ? "" : dataPage.pRucDescripcionFiltro

                , filtro_pais: dataPage.pPaisFiltro == undefined ? "" : dataPage.pPaisFiltro
                , filtro_pais_descripcion: dataPage.pPaisDescripcionFiltro == undefined ? "" : dataPage.pPaisDescripcionFiltro

                , filtro_continente: dataPage.pContinente == undefined ? "00" : dataPage.pContinente
                , filtro_continente_descripcion: dataPage.pContinenteDescripcion == undefined ? "" : dataPage.pContinenteDescripcion
                , filtro_tamanio: (dataPage.pTamanioEmpresa == "" || dataPage.pTamanioEmpresa == undefined) ? "00" : dataPage.pTamanioEmpresa
                , filtro_tamanio_descripcion: (dataPage.pTamanioEmpresaDescripcion == "" || dataPage.pTamanioEmpresaDescripcion == undefined) ? "" : dataPage.pTamanioEmpresaDescripcion
                , filtro_fiscal: (dataPage.pFiscal == "" || dataPage.pFiscal == undefined) ? "false" : dataPage.pFiscal

                , filtro_bloque: dataPage.pBloque == undefined ? "00" : dataPage.pBloque
                , filtro_bloque_descripcion: dataPage.pBloqueDescripcion == undefined ? "" : dataPage.pBloqueDescripcion
                , filtro_fob: dataPage.pFob

                , filtro_ubigeo: (dataPage.pUbigeo == undefined || dataPage.pUbigeo == "") ? "00" : dataPage.pUbigeo
                , filtro_ubigeodescripcion: dataPage.pUbigeoDescripcion == undefined ? "" : dataPage.pUbigeoDescripcion
                , filtro_opcion: dataPage.pOpcionFiltro == undefined ? "Partida" : dataPage.pOpcionFiltro
                , filtro_opcion_data: dataPage.pOpcionFiltroData
                , filtro_page_nivel: dataPage.pPageNivel == undefined ? 0 : dataPage.pPageNivel
                , filtro_page_path: dataPage.pPagePath == undefined ? "detEvolucionPartida" : FN_DEVOLVER_PATH_PARAM(dataPage.pPagePath, "detEvolucionPartida", dataPage.pPageNivel, dataPage.pPageDireccion)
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


            fnRegistrarAuditoriaGlobal(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);
        }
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

        const url = `${API_URL}Exportaciones/ExportacionEvolucionPartidaListar`;

        let vAnioInicial = this.state.paramsUrl.filtro_anioinicio; //this.state.valoresURL[0].AnioInicialURL;
        let vAnioFinal = this.state.paramsUrl.filtro_aniofin; //this.state.valoresURL[0].AnioFinalURL;
        let vCodigoPartida = this.state.paramsUrl.filtro_partida; //this.state.valoresURL[0].CodigoPartidaURL;
        let vDescripcionPartida = this.state.paramsUrl.filtro_partidadescripcion; //this.state.valoresURL[0].DescripcionPartidaURL;
        let vCodigoPais = this.state.paramsUrl.filtro_pais; //this.state.valoresURL[0].CodigoPaisURL;
        let vDescripcionPais = this.state.paramsUrl.filtro_pais_descripcion; //this.state.valoresURL[0].DescripcionPaisURL;
        let vCodigoContinente = this.state.paramsUrl.filtro_continente; //this.state.valoresURL[0].CodigoContinenteURL;
        let vDescripcionContinente = this.state.paramsUrl.filtro_continente_descripcion; //this.state.valoresURL[0].DescripcionContinenteURL;
        let vCodigoBloque = this.state.paramsUrl.filtro_bloque; //this.state.valoresURL[0].CodigoBloqueURL;
        let vDescripcionBloque = this.state.paramsUrl.filtro_bloque_descripcion; //this.state.valoresURL[0].DescripcionBloqueURL;
        let vCodigoUbigeo = this.state.paramsUrl.filtro_ubigeo; //this.state.valoresURL[0].CodigoUbigeoURL;
        let vDescripcionUbigeo = this.state.paramsUrl.filtro_ubigeo; //this.state.valoresURL[0].DescripcionUbigeoURL;
        var vFiscal = this.state.paramsUrl.filtro_fiscal == "true"
        let vExportacionExcel = "N";

        // if (tipo == "C") {
        //     this.setState({ ValorOpcion: MOSTRAR_REGISTROS_DEF });
        //     vAnioInicial = document.getElementById("FIL_anioinicio").value;
        //     vAnioFinal = document.getElementById("FIL_aniofin").value;
        //     vCodigoPartida = document.getElementById("FIL_codigoPartida").value;
        //     vDescripcionPartida = document.getElementById("FIL_descripcionPartida").value;
        //     vCodigoPais = document.getElementById("FIL_Pais").value;
        //     vDescripcionPais = $("FIL_Pais").find('option:selected').text();
        //     vCodigoContinente = document.getElementById("FIL_Continente").value;
        //     vDescripcionContinente = $("FIL_Continente").find('option:selected').text();
        //     vCodigoBloque = document.getElementById("FIL_Bloque").value;
        //     vDescripcionBloque = $("FIL_Bloque").find('option:selected').text();
        //     vCodigoUbigeo = document.getElementById("FIL_Ubigeo").value;
        //     vDescripcionUbigeo = $("FIL_Ubigeo").find('option:selected').text();
        // }

        if (vCodigoPartida == "") {
            alert("Tiene que elegir necesariamente una partida...");
            return;
        }

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                CodigoPaisConsulta: vCodigoPais,
                Partida: vCodigoPartida,
                CodigoContinente: vCodigoContinente,
                CodigoBloque: vCodigoBloque,
                CodigoUbigeo: vCodigoUbigeo,
                Anio1Consulta: vAnioInicial,
                Anio2Consulta: vAnioFinal,
                UbigeoFiscal: vFiscal,
                ExportacionExcel: vExportacionExcel
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {
                this.setState({
                    resultado: datos.data.vResult
                    , resultadoTotales: datos.data.vResultTotales
                });

                this.setState({ dAnioInicial: vAnioInicial });
                this.setState({ dAnioFinal: vAnioFinal });
                this.setState({ dCodigoPartida: vCodigoPartida });
                this.setState({ dDescripcionPartida: vDescripcionPartida });
                this.setState({ dCodigoPais: vCodigoPais });
                this.setState({ dDescripcionPais: vDescripcionPais });
                this.setState({ dCodigoContinente: vCodigoContinente });
                this.setState({ dDescripcionContinente: vDescripcionContinente });
                this.setState({ dCodigoBloque: vCodigoBloque });
                this.setState({ dDescripcionBloque: vDescripcionBloque });
                this.setState({ dCodigoUbigeo: vCodigoUbigeo });
                this.setState({ dDescripcionCodigoUbigeo: vDescripcionUbigeo });

                if (this.state.resultado.length > 0) {
                    this.setState({ Ocultar: "" });

                    var vFOB = 0;
                    var vPESONETO = 0;
                    var vTOTALREGISTROS = 0;
                    let vValorFob = 0;

                    if (this.state.resultadoTotales[0].TOTAL_REGISTROS > parseInt(this.state.ValorOpcion))
                        vTOTALREGISTROS = parseInt(this.state.ValorOpcion);
                    else
                        vTOTALREGISTROS = this.state.resultadoTotales[0].TOTAL_REGISTROS;

                    this.setState({ dRegistrosMostrados: vTOTALREGISTROS });

                    for (let i = 0; i < vTOTALREGISTROS; i++) {
                        var sRes = this.state.resultado[i];
                        vPESONETO = parseFloat(vPESONETO) + this.state.resultado[i].PESONETO;
                        vFOB = parseFloat(vFOB) + this.state.resultado[i].FOB;
                        vValorFob = parseFloat(vValorFob) + this.state.resultado[i].VALOR_FOB_VAR;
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

        this.fnDatosPartidaLeer(vCodigoPartida);
    }

    fnCalcularToTalXPFobVar() {

        let sCantidadRegistros = parseInt(document.getElementById("FEE_NumeroRegistros").value);
        let sumaVarFobAnio = 0;
        let sumaVarFobAnioAnt = 0;
        //console.log(this.state.resultado.slice(0,sCantidadRegistros));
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
        let vValorFob = 0;

        if (sCantidadRegistros > sTotalRegistros) {
            this.setState({ dRegistrosMostrados: sTotalRegistros });

            for (let i = 0; i < sTotalRegistros; i++) {
                var sRes = this.state.resultado[i];
                vPESONETO = parseFloat(vPESONETO) + this.state.resultado[i].PESONETO;
                vFOB = parseFloat(vFOB) + this.state.resultado[i].FOB;
                vValorFob = parseFloat(vValorFob) + this.state.resultado[i].VALOR_FOB_VAR;
                this.state.ListaParcial.push(sRes);
            }
        }

        if (sCantidadRegistros < sTotalRegistros) {
            this.setState({ dRegistrosMostrados: sCantidadRegistros });

            for (let i = 0; i < sCantidadRegistros; i++) {
                var sRes = this.state.resultado[i];
                vPESONETO = parseFloat(vPESONETO) + this.state.resultado[i].PESONETO;
                vFOB = parseFloat(vFOB) + this.state.resultado[i].FOB;
                vValorFob = parseFloat(vValorFob) + this.state.resultado[i].VALOR_FOB_VAR;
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


    fnDatosPartidaLeer = (pPARTIDA) => {

        const url = `${API_URL}Comunes?TipoConsulta=EjecutarDatosPartidaLeer&PARTIDA=` + pPARTIDA;

        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    DatosPartida: data.vResult
                });

                if (this.state.DatosPartida.length > 0) {
                    var vCOUDE = this.state.DatosPartida[0].CUODE;
                    var vCUODE_DESC = this.state.DatosPartida[0].CUODE_DESC;
                    var vSECTOR = this.state.DatosPartida[0].SECTOR;
                    var vSECTOR_DESC = this.state.DatosPartida[0].DESCRIPCION_SECTOR;
                    var vTIPO = this.state.DatosPartida[0].TIPO;
                    var vFECHA_INICIO = this.state.DatosPartida[0].FECHA_INICIO;
                    var vFECHA_FIN = this.state.DatosPartida[0].FECHA_FIN;

                    this.setState({ dCOUDE: vCOUDE });
                    this.setState({ dCUODE_DESC: vCUODE_DESC });
                    this.setState({ dSECTOR: vSECTOR });
                    this.setState({ dSECTOR_DESC: vSECTOR_DESC });
                    this.setState({ dTIPO: vTIPO });
                    this.setState({ dFECHA_INICIO: vFECHA_INICIO });
                    this.setState({ dFECHA_FIN: vFECHA_FIN });
                }

            }).catch(error => {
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

    fnChangeAnioInicio = (e) => {

        this.setState({ AnioInicial: e.target.value });
    }

    fnChangeAnioFin = (e) => {
        this.setState({
            AnioFinal: e.target.value
        });
    }


    fnChangeControl(e) {
        let datafilter = this.state.paramsUrl;
        if (e.target.id == "FIL_valorFOB")
            datafilter.filtro_fob = e.target.value;
        if (e.target.id == "FIL_anioinicio")
            datafilter.filtro_anioinicio = e.target.value;
        else if (e.target.id == "FIL_aniofin")
            datafilter.filtro_aniofin = e.target.value;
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
        else if (e.target.id == "FIL_Pais") {
            datafilter.filtro_pais = e.target.value;
            datafilter.filtro_pais_descripcion = e.target.options[e.target.selectedIndex].text;
        }
        else if (e.target.id == "FIL_Ubigeo") {
            datafilter.filtro_ubigeo = e.target.value;
            datafilter.filtro_ubigeodescripcion = e.target.options[e.target.selectedIndex].text;
        }
        else if (e.target.id == "FIL_Continente") {
            datafilter.filtro_continente = e.target.value;
            datafilter.filtro_continente_descripcion = e.target.options[e.target.selectedIndex].text;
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

        var sCodigoPartida = this.state.dCodigoPartida;
        var sPartida = this.state.dDescripcionPartida;
        var sBloque = this.state.dCodigoBloque;
        var sAnioInicial = this.state.dAnioInicial;
        var sAnioFinal = this.state.dAnioFinal;
        var sCodigoUbigeo = this.state.dCodigoUbigeo;
        var sIndicador = "DetEvoPart"

        var sCOUDE = this.state.dCOUDE;
        var sCUODE_DESC = this.state.dCUODE_DESC
        var sSECTOR = this.state.dSECTOR;
        var sSECTOR_DESC = this.state.dSECTOR_DESC;
        var sTIPO = this.state.dTIPO;
        var sFECHA_INICIO = this.state.dFECHA_INICIO;
        var sFECHA_FIN = this.state.dFECHA_FIN;

        var sCol3 = this.state.col3;
        var sCol5 = this.state.col5;
        var sAnio = this.state.dAnio;
        var sMesInicial = this.state.dMesInicial;
        var sMesFin = this.state.dMesFin;
        var sDatoFiltro = this.state.dDatoFiltro;
        var sTipoDatoFiltro = this.state.dTipoDatoFiltro;
        var sRegistrosMostrados = this.state.dRegistrosMostrados;
        var sRegresar = this.state.dRegresar;

        return (

            <React.Fragment>
                <HeaderReportesB></HeaderReportesB>
                <MenuLateral></MenuLateral>
                <section style={NP1ESTILOS} className="content-wrapper">
                    <TabExpoPartida history={this.props.history.push} paramsUrl={this.state.paramsUrl} />
                    <div className="content-header">
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    {/* <h1 className="m-0 text-dark">Detalle de Exportacion por:</h1> */}
                                    {/* <h1 className="m-0 text-dark">Detalle de Exportacion</h1> */}
                                    <h1 style={{ fontSize: '22px' }} className="m-0 text-dark">Evolución de las exportaciones por Partida</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Estadísticas de Exportación</li>
                                        <li className="breadcrumb-item active">Evolución por Partida</li>
                                    </ol>
                                </div>
                            </div>
                            <div className="row mb-2">
                                <div className="col-sm-9">
                                    {/* <h1 style={{ fontSize: '14px' }} className="m-0 text-dark"><strong>{MENSAJE_ACTUALIZACION_01} {MENSAJE_ACTUALIZACION_02}</strong> {MENSAJE_ACTUALIZACION_03}</h1> 
                                    */}

                                    <TituloData />
                                </div>
                            </div>

                        </div>
                    </div>
                    <section className="content">
                        <div className="container-fluid">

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
                                        <ReactHTMLTableToExcel className="btn btn-success" table="tblEvolucionPartida" filename="RptExpEvolucionPartida" sheet="Sheet" buttonText="Exportar a Excel" />
                                    </label>
                                </div>

                                <hr />
                                <div className="row">



                                </div>

                                <div id="div_puntonavegacion" className="estilo_navegacion">
                                    <b>Partida :</b>&nbsp;{this.state.paramsUrl.filtro_partida}&nbsp;&nbsp;&nbsp;&nbsp;
                                    <b><Link style={{ borderBottom: '1px solid currentColor' }} to={{ pathname: "/detEvolucionMensualPartida", search: this.fnDevolver02() }}  >[ver evolución mensual]</Link></b>
                                </div>
                                <div id="div_puntonavegacion" className="estilo_navegacion">
                                    <b>Descripcíon :</b>&nbsp;{this.state.paramsUrl.filtro_partidadescripcion}&nbsp;&nbsp;
                                </div>
                                <div id="div_puntonavegacion" className="estilo_navegacion">
                                    <b>Cuode :</b>&nbsp;{sCOUDE} | {sCUODE_DESC}&nbsp;&nbsp;
                                </div>
                                <div id="div_puntonavegacion" className="estilo_navegacion">
                                    <b>Sector :</b>&nbsp;{this.state.paramsUrl.filtro_sector} | {this.state.paramsUrl.filtro_sectorcompleto}&nbsp;&nbsp;
                                </div>
                                <div id="div_puntonavegacion" className="estilo_navegacion">
                                    <b>Tipo :</b>&nbsp;{sTIPO}&nbsp;&nbsp;
                                </div>
                                <div id="div_puntonavegacion" className="estilo_navegacion">
                                    <b>Fecha inicio / fin :</b>&nbsp;{sFECHA_INICIO} / {sFECHA_FIN}&nbsp;&nbsp;
                                </div>
                                <div id="div_puntonavegacion" className="estilo_navegacion">
                                    <b><Link style={{ borderBottom: '1px solid currentColor' }} to={{ pathname: "/detEvolucionDetPartida", search: this.fnDevolver02(`${sDatoFiltro}`, `${sDatoFiltro}`, `${sDatoFiltro}`, `${sDatoFiltro}`, `${sDatoFiltro}`, `${sTipoDatoFiltro}`, `${sAnio}`, `${sMesInicial}`, `${sMesFin}`) }}  >[Ver detalle: países y empresas]</Link></b>
                                </div>

                                {/* <hr style={{ border: '1px solid' }} /> */}
                                <hr />

                                <div className="form-group row" hidden={this.state.Ocultar} >
                                    <label ><span className="label-red">Seleccionar cantidad de registros</span></label>
                                    <select name="FEE_NumeroRegistros" id="FEE_NumeroRegistros" value={this.state.ValorOpcion} className="selectReg" onChange={this.fnMostrarRegistros}>
                                        {this.state.MostrarRegistros.map(registro => <option key={registro.VALOR} value={registro.VALOR}>{registro.TEXTO}</option>)}
                                    </select>
                                </div>

                                <div className="table-responsive" id="resultadoBusqueda" hidden={this.state.Ocultar}>

                                    <table id="tblEvolucionPartida" className="table table-bordered">

                                        <table className="table table-bordered">
                                            <thead>
                                                <tr key="">
                                                    <th scope="col">#</th>
                                                    <th scope="col">Año</th>
                                                    <th scope="col">Número de Países</th>
                                                    <th scope="col">Numero de Empresas</th>
                                                    <th scope="col">Peso Neto Kg.</th>
                                                    <th scope="col" onClick={() => this.sortBy5('FOB')}><Link>{sCol5}</Link></th>
                                                    <th scope="col">VAR% AÑO ACTUAL / AÑO ANTERIOR</th>
                                                </tr>

                                            </thead>
                                            <tbody>

                                                {this.state.Lista.map(resu =>
                                                    <tr key={resu.INDICE}>
                                                        <td className="">{resu.INDICE}</td>
                                                        <td className="">{resu.ANIO}</td>
                                                        <td> <Link to={{ pathname: "/detRankingPais", search: this.fnDevolverSearching(`${sCodigoPartida}`, `${sPartida}`, `${sBloque}`, `${sCodigoUbigeo}`, `${sAnioInicial}`, `${resu.ANIO}`, `${sIndicador}`) }} >{resu.NPAIS}</Link></td>

                                                        <td> <Link to={{ pathname: "/detRankingEmpresa", search: this.fnDevolverSearching03(`${sCodigoPartida}`, `${sPartida}`, `${sBloque}`, `${sCodigoUbigeo}`, `${sAnioInicial}`, `${resu.ANIO}`, `${sIndicador}`) }} >{resu.NDOCUMENTOS}</Link></td>
                                                        <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.PESONETO, 2, "N")}</td>
                                                        <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.FOB, 2, "N")}</td>
                                                        <td className="table_td_right">{FN_FORMATEAR_NUMERO_VAR_FOB(resu.VALOR_FOB_VAR)}</td>
                                                    </tr>
                                                )}

                                            </tbody>

                                            <tfoot>

                                                {this.state.resultadoTotales.map(resuTotal =>
                                                    <tr key={resuTotal.INDICE}>
                                                        <td className="table_td_text" colSpan="4">MOSTRADOS {sRegistrosMostrados} REGISTROS DE {resuTotal.TOTAL_REGISTROS}</td>
                                                        <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTALXP_PESONETO, 2, "N")}</td>
                                                        <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTALXP_FOB, 2, "N")}</td>
                                                        <td className="table_td_right2">{FN_FORMATEAR_NUMERO_VAR_FOB(resuTotal.TOTALXP_FOB_VAR)}</td>
                                                    </tr>
                                                )}

                                                {this.state.resultadoTotales.map(resuTotal =>
                                                    <tr key={resuTotal.INDICE}>
                                                        <td className="table_td_text" colSpan="4">TOTAL DE LOS {resuTotal.TOTAL_REGISTROS} REGISTROS</td>
                                                        <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTAL_PESONETO, 2, "N")}</td>
                                                        <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTAL_FOB, 2, "N")}</td>
                                                        <td className="table_td_right2">{FN_FORMATEAR_NUMERO_VAR_FOB(resuTotal.TOTAL_FOB_VAR)}</td>
                                                    </tr>
                                                )}

                                            </tfoot>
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

