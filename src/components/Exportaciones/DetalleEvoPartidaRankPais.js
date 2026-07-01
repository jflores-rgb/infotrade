import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_ANIO, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, API_URL, SEPARADOR, FN_FORMATEAR_NUMERO, MOSTRAR_REGISTROS, MOSTRAR_REGISTROS_DEF, NP1ESTILOS, NADM1ESTILOS, FN_GENERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03, FN_FORMATEAR_NUMERO_VAR_FOB } from '../../Constantes';
import Filtro from '../Filtros/FiltroExpRankingPais';
import HeaderReportesB from '../Comunes/HeaderReportesB';
import FooterSesion from '../Comunes/FooterSesion';
import MenuLateral from '../Comunes/MenuLateral';
import { BrowserRouter as Router, Link } from "react-router-dom";
import TituloData from '../Comunes/TituloData';
import ParamsData from '../Comunes/Params';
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

export default class DetalleEvoPartidaRankPais extends React.Component {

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
            , dCodigoPais: ""
            , dPais: ""
            , dUbigeo: ""
            //
            , dAnio: ""
            , dMesFin: ""
            , dMesInicial: ""
            , dCodigoGrupo: ""
            , dDescripcionGrupo: ""
            , dCodigoSector: ""
            , dDescripcionSector: ""
            , dCodigoSectorPP: ""
            , dDescripcionSectorPP: ""
            , dCodigoPartida: ""
            , dDescripcionPartida: ""
            , dNumeroDocumento: ""
            , dRazonSocial: ""
            , dCodigoBloque: ""
            , dDescripcionBloque: ""
            , dValorFob: ""
            , dCodigoUbigeo: ""
            , dDescripcionUbigeo: ""
            //
            , dDatoFiltro: ""
            , dTipoDatoFiltro: ""
            , dPathname: ""
            , dIndicador: ""
            , valoresURL: [{
                A1AnioInicialURL: ""
                , A1AnioFinalURL: ""
                , A1CodigoPartidaURL: ""
                , A1DescripcionPartidaURL: ""
                , A1CodigoBloqueURL: ""
                , A1CodigoContinenteURL: ""
                , A1CodigoPaisURL: ""
                , A1DescripcionPaisURL: ""
                , A1CodigoUbigeoURL: ""
                , AnioURL: ""
                , MesInicialURL: ""
                , MesFinURL: ""
                , CodigoGrupoURL: ""
                , DescripcionGrupoURL: ""
                , CodigoSectorURL: ""
                , DescripcionSectorURL: ""
                , CodigoSectorPPURL: ""
                , DescripcionSectorPPURL: ""
                , CodigoPartidaURL: ""
                , DescripcionPartidaURL: ""
                , RucURL: ""
                , RazonSocialURL: ""
                , CodigoBloqueURL: ""
                , DescripcionBloqueURL: ""
                , FobURL: ""
                , CodigoUbigeoURL: ""
                , DescripcionUbigeoURL: ""
                , IsParameterURL: false
            }]
            , msgGeneralReporte: ''
            , dAMValorFOBVAR: ''
            , dTOTALValorFOBVAR: ''
            , dContribucion_ValorFOBVAR: ''
            , audit: {}
        }
        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnExportaDatos = this.fnExportaDatos.bind(this);
        this.fnDevolverSearch = this.fnDevolverSearch.bind(this);

        var vURL = decodeURIComponent(this.props.location.search.substring(1));
        var vValores = vURL.split(SEPARADOR);

        if (vValores.length == 27) {
            this.state.valoresURL[0].IsParameterURL = true;
            //filtros anteriores
            this.state.valoresURL[0].A1AnioInicialURL = vValores[0];
            this.state.valoresURL[0].A1AnioFinalURL = vValores[1];
            this.state.valoresURL[0].A1CodigoPartidaURL = vValores[2];
            this.state.valoresURL[0].A1DescripcionPartidaURL = vValores[3];
            this.state.valoresURL[0].A1CodigoBloqueURL = vValores[4];
            this.state.valoresURL[0].A1CodigoContinenteURL = vValores[5];
            this.state.valoresURL[0].A1CodigoPaisURL = vValores[6];
            this.state.valoresURL[0].A1DescripcionPaisURL = vValores[7];
            this.state.valoresURL[0].A1CodigoUbigeoURL = vValores[8];

            //filtros para esta vista     
            this.state.valoresURL[0].AnioURL = vValores[9];
            this.state.valoresURL[0].MesInicialURL = vValores[10];
            this.state.valoresURL[0].MesFinURL = vValores[11];
            this.state.valoresURL[0].CodigoGrupoURL = vValores[12];
            this.state.valoresURL[0].DescripcionGrupoURL = vValores[13];
            this.state.valoresURL[0].CodigoSectorURL = vValores[14];
            this.state.valoresURL[0].DescripcionSectorURL = vValores[15];
            this.state.valoresURL[0].CodigoSectorPPURL = vValores[16];
            this.state.valoresURL[0].DescripcionSectorPPURL = vValores[17];
            this.state.valoresURL[0].CodigoPartidaURL = vValores[18];
            this.state.valoresURL[0].DescripcionPartidaURL = vValores[19];
            this.state.valoresURL[0].RucURL = vValores[20];
            this.state.valoresURL[0].RazonSocialURL = vValores[21];
            this.state.valoresURL[0].CodigoBloqueURL = vValores[22];
            this.state.valoresURL[0].DescripcionBloqueURL = vValores[23];
            this.state.valoresURL[0].FobURL = vValores[24];
            this.state.valoresURL[0].CodigoUbigeoURL = vValores[25];
            this.state.valoresURL[0].DescripcionUbigeoURL = vValores[26];
        }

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
            let audit = {
                vUSUARIO: vUSUARIO,
                vCODIGO_OPCION: vCODIGO_OPCION,
                vCODIGO_PAGINA: vCODIGO_PAGINA,
                vCODIGO_SUBPAGINA: vCODIGO_SUBPAGINA,
                vURL: `${API_URL}user/RegistrarAuditoria`
            }

            FN_GENERA_AUDITORIA(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);



            fnRegistrarAuditoriaGlobal(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);
            this.fnObtenerParametroMsgGeneralReporte();

            var vParameter = this.state.valoresURL[0].IsParameterURL;

            this.setState({
                audit
            }, async () => {
                if (vParameter)
                    this.fnConsultarFiltros(1, "F", 'init');
            });




        }
    }

    fnDevolverSearch(pPartida, pPartidaDescripcion, pCodigoPais, pPais, pRuc, pRazonSocial, pCodigoUbigeo, pUbigeo, pParametro01, pParametro02) {
        let vA1AnioInicial = this.state.valoresURL[0].A1AnioInicialURL;
        let vA1AnioFinal = this.state.valoresURL[0].A1AnioFinalURL;
        let vA1CodigoPartida = this.state.valoresURL[0].A1CodigoPartidaURL;
        let vA1DescripcionPartida = this.state.valoresURL[0].A1DescripcionPartidaURL;
        let vA1CodigoBloque = this.state.valoresURL[0].A1CodigoBloqueURL;
        let vA1CodigoContinente = this.state.valoresURL[0].A1CodigoContinenteURL;
        let vA1CodigoPais = this.state.valoresURL[0].A1CodigoPaisURL;
        let vA1DescripcionPais = this.state.valoresURL[0].A1DescripcionPaisURL;
        let vA1CodigoUbigeo = this.state.valoresURL[0].A1CodigoUbigeoURL;
        //
        let vA2Anio = this.state.dAnio;
        let vA2MesInicial = this.state.dMesInicial;
        let vA2MesFinal = this.state.dMesFin;
        let vA2CodigoGrupo = this.state.dCodigoGrupo;
        let vA2DescripcionGrupo = this.state.dDescripcionGrupo;
        let vA2CodigoSector = this.state.dCodigoSector;
        let vA2DescripcionSector = this.state.dDescripcionSector;
        let vA2CodigoSectorPP = this.state.dCodigoSectorPP;
        let vA2DescripcionSectorPP = this.state.dDescripcionSectorPP;
        let vA2CodigoPartida = this.state.dCodigoPartida;
        let vA2DescripcionPartida = this.state.dDescripcionPartida;
        let vA2NumeroDocumento = this.state.dNumeroDocumento;
        let vA2RazonSocial = this.state.dRazonSocial;
        let vA2CodigoBloque = this.state.dCodigoBloque;
        let vA2DescripcionBloque = this.state.dDescripcionBloque;
        let vA2FOB = this.state.dValorFob;
        let vA2CodigoUbigeo = this.state.dCodigoUbigeo;
        let vA2DescripcionUbigeo = this.state.dDescripcionUbigeo;
        //filtros para la siguiente vista
        let vAnio = vA2Anio;
        let vMesInicial = vA2MesInicial;
        let vMesFinal = vA2MesFinal;
        let vCodigoPartida = vA2CodigoPartida;
        let vDescripcionPartida = vA2DescripcionPartida;
        let vNumeroDocumento = vA2NumeroDocumento;
        let vRazonSocial = vA2RazonSocial;
        let vCodigoUbigeo = vA2CodigoUbigeo;
        let vDescripcionUbigeo = vA2DescripcionUbigeo;
        let vCodigoPais = pCodigoPais;
        let vDescripcionPais = pPais;

        var vSeparador = SEPARADOR;

        var vTrama = "";

        vTrama = vTrama +
            //filtros de la anterior vista
            vA1AnioInicial + vSeparador +
            vA1AnioFinal + vSeparador +
            vA1CodigoPartida + vSeparador +
            vA1DescripcionPartida + vSeparador +
            vA1CodigoBloque + vSeparador +
            vA1CodigoContinente + vSeparador +
            vA1CodigoPais + vSeparador +
            vA1DescripcionPais + vSeparador +
            vA1CodigoUbigeo + vSeparador +
            //filtros de esta vista
            vA2Anio + vSeparador +
            vA2MesInicial + vSeparador +
            vA2MesFinal + vSeparador +
            vA2CodigoGrupo + vSeparador +
            vA2DescripcionGrupo + vSeparador +
            vA2CodigoSector + vSeparador +
            vA2DescripcionSector + vSeparador +
            vA2CodigoSectorPP + vSeparador +
            vA2DescripcionSectorPP + vSeparador +
            vA2CodigoPartida + vSeparador +
            vA2DescripcionPartida + vSeparador +
            vA2NumeroDocumento + vSeparador +
            vA2RazonSocial + vSeparador +
            vA2CodigoBloque + vSeparador +
            vA2DescripcionBloque + vSeparador +
            vA2FOB + vSeparador +
            vA2CodigoUbigeo + vSeparador +
            vA2DescripcionUbigeo + vSeparador +
            //
            vAnio + vSeparador +
            vMesInicial + vSeparador +
            vMesFinal + vSeparador +
            vCodigoPartida + vSeparador +
            vDescripcionPartida + vSeparador +
            vNumeroDocumento + vSeparador +
            vRazonSocial + vSeparador +
            vCodigoUbigeo + vSeparador +
            vDescripcionUbigeo + vSeparador +
            vCodigoPais + vSeparador +
            vDescripcionPais;

        return encodeURIComponent(vTrama);
    }

    fnDevolverSearching(pRuc, pRazonSocial, pCodigoPais, pPais, pCodigoUbigeo, pUbigeo, pParametro01, pParametro02) {
        let vA1AnioInicial = this.state.valoresURL[0].A1AnioInicialURL;
        let vA1AnioFinal = this.state.valoresURL[0].A1AnioFinalURL;
        let vA1CodigoPartida = this.state.valoresURL[0].A1CodigoPartidaURL;
        let vA1DescripcionPartida = this.state.valoresURL[0].A1DescripcionPartidaURL;
        let vA1CodigoBloque = this.state.valoresURL[0].A1CodigoBloqueURL;
        let vA1CodigoContinente = this.state.valoresURL[0].A1CodigoContinenteURL;
        let vA1CodigoPais = this.state.valoresURL[0].A1CodigoPaisURL;
        let vA1DescripcionPais = this.state.valoresURL[0].A1DescripcionPaisURL;
        let vA1CodigoUbigeo = this.state.valoresURL[0].A1CodigoUbigeoURL;

        let vA2Anio = this.state.dAnio;
        let vA2MesInicial = this.state.dMesInicial;
        let vA2MesFinal = this.state.dMesFin;
        let vA2CodigoGrupo = this.state.dCodigoGrupo;
        let vA2DescripcionGrupo = this.state.dDescripcionGrupo;
        let vA2CodigoSector = this.state.dCodigoSector;
        let vA2DescripcionSector = this.state.dDescripcionSector;
        let vA2CodigoSectorPP = this.state.dCodigoSectorPP;
        let vA2DescripcionSectorPP = this.state.dDescripcionSectorPP;
        let vA2CodigoPartida = this.state.dCodigoPartida;
        let vA2DescripcionPartida = this.state.dDescripcionPartida;
        let vA2NumeroDocumento = this.state.dNumeroDocumento;
        let vA2RazonSocial = this.state.dRazonSocial;
        let vA2CodigoBloque = this.state.dCodigoBloque;
        let vA2DescripcionBloque = this.state.dDescripcionBloque;
        let vA2FOB = this.state.dValorFob;
        let vA2CodigoUbigeo = this.state.dCodigoUbigeo;
        let vA2DescripcionUbigeo = this.state.dDescripcionUbigeo;

        //filtros para la siguiente vista
        let vAnio = vA2Anio;
        let vMesInicial = vA2MesInicial;
        let vMesFinal = vA2MesFinal;
        let vNumeroDocumento = vA2NumeroDocumento;
        let vRazonSocial = vA2RazonSocial;
        let vCodigoUbigeo = vA2CodigoUbigeo;
        let vDescripcionUbigeo = vA2DescripcionUbigeo;
        let vCodigoPais = pCodigoPais;
        let vDescripcionPais = pPais;

        var vSeparador = SEPARADOR;
        var vTrama = "";

        /*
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
        vMesFin + vSeparador +
        urlPag + vSeparador +
        urlPag2;*/

        vTrama = vTrama +
            //filtros de la anterior vista
            vA1AnioInicial + vSeparador +
            vA1AnioFinal + vSeparador +
            vA1CodigoPartida + vSeparador +
            vA1DescripcionPartida + vSeparador +
            vA1CodigoBloque + vSeparador +
            vA1CodigoContinente + vSeparador +
            vA1CodigoPais + vSeparador +
            vA1DescripcionPais + vSeparador +
            vA1CodigoUbigeo + vSeparador +
            //filtros de esta vista
            vA2Anio + vSeparador +
            vA2MesInicial + vSeparador +
            vA2MesFinal + vSeparador +
            vA2CodigoGrupo + vSeparador +
            vA2DescripcionGrupo + vSeparador +
            vA2CodigoSector + vSeparador +
            vA2DescripcionSector + vSeparador +
            vA2CodigoSectorPP + vSeparador +
            vA2DescripcionSectorPP + vSeparador +
            vA2CodigoPartida + vSeparador +
            vA2DescripcionPartida + vSeparador +
            vA2NumeroDocumento + vSeparador +
            vA2RazonSocial + vSeparador +
            vA2CodigoBloque + vSeparador +
            vA2DescripcionBloque + vSeparador +
            vA2FOB + vSeparador +
            vA2CodigoUbigeo + vSeparador +
            vA2DescripcionUbigeo + vSeparador +
            //
            vAnio + vSeparador +
            vMesInicial + vSeparador +
            vMesFinal + vSeparador +
            vNumeroDocumento + vSeparador +
            vRazonSocial + vSeparador +
            vCodigoUbigeo + vSeparador +
            vDescripcionUbigeo + vSeparador +
            vCodigoPais + vSeparador +
            vDescripcionPais;

        return encodeURIComponent(vTrama);
    }

    fnDevolverSearch02(pCodigoPais) {

        let vA1AnioInicial = this.state.valoresURL[0].A1AnioInicialURL;
        let vA1AnioFinal = this.state.valoresURL[0].A1AnioFinalURL;
        let vA1CodigoPartida = this.state.valoresURL[0].A1CodigoPartidaURL;
        let vA1DescripcionPartida = this.state.valoresURL[0].A1DescripcionPartidaURL;
        let vA1CodigoBloque = this.state.valoresURL[0].A1CodigoBloqueURL;
        let vA1CodigoContinente = this.state.valoresURL[0].A1CodigoContinenteURL;
        let vA1CodigoPais = this.state.valoresURL[0].A1CodigoPaisURL;
        let vA1DescripcionPais = this.state.valoresURL[0].A1DescripcionPaisURL;
        let vA1CodigoUbigeo = this.state.valoresURL[0].A1CodigoUbigeoURL;

        let vAnio = document.getElementById("FIL_anioinicio").value;
        let vMesInicial = document.getElementById("FIL_mesinicio").value;
        let vMesFinal = document.getElementById("FIL_mesfin").value;
        let vCodigoGrupo = document.getElementById("FIL_grupo").value;
        let vCodigoSector = document.getElementById("FIL_sector").value;
        let vCodigoSectorPP = document.getElementById("FIL_sectorPP").value;
        let vCodigoPartida = document.getElementById("FIL_codigoPartida").value;
        let vDescripcionPartida = document.getElementById("FIL_descripcionPartida").value;
        let vNumeroDocumento = document.getElementById("FIL_nroDocumentoEmpresa").value;
        let vRazonSocial = document.getElementById("FIL_razonSocialEmpresa").value;
        let vCodigoBloque = document.getElementById("FIL_Bloque").value;
        let vFOB = document.getElementById("FIL_valorFOB").value;
        let vCodigoUbigeo = document.getElementById("FIL_Ubigeo").value;

        var vSeparador = SEPARADOR;
        var vTrama = "";
        /*
        vTrama = vTrama +
            vCodigoBloque + vSeparador +
            vCodigoPartida + vSeparador +
            vDescripcionPartida + vSeparador +
            vNumeroDocumento + vSeparador +
            vRazonSocial + vSeparador +
            vValorFOB + vSeparador +
            vCodigoUbigeo + vSeparador +
            vAnioInicial + vSeparador +
            vMesInicial + vSeparador +
            vMesFinal + vSeparador +
            vCodigoGrupo + vSeparador +
            vCodigoSector + vSeparador +
            vCodigoSectorPP + vSeparador +
            vContinente + vSeparador +
            vTipoProceso + vSeparador +
            pCodigoPais + vSeparador +
            urlPag;*/

        vTrama = vTrama +
            //filtros de la anterior vista
            vA1AnioInicial + vSeparador +
            vA1AnioFinal + vSeparador +
            vA1CodigoPartida + vSeparador +
            vA1DescripcionPartida + vSeparador +
            vA1CodigoBloque + vSeparador +
            vA1CodigoContinente + vSeparador +
            vA1CodigoPais + vSeparador +
            vA1DescripcionPais + vSeparador +
            vA1CodigoUbigeo + vSeparador +
            //filtros de esta vista        
            vAnio + vSeparador +
            vMesInicial + vSeparador +
            vMesFinal + vSeparador +
            vCodigoGrupo + vSeparador +
            vCodigoSector + vSeparador +
            vCodigoSectorPP + vSeparador +
            vCodigoPartida + vSeparador +
            vDescripcionPartida + vSeparador +
            vNumeroDocumento + vSeparador +
            vRazonSocial + vSeparador +
            vCodigoBloque + vSeparador +
            vFOB + vSeparador +
            vCodigoUbigeo + vSeparador +
            //
            pCodigoPais;

        return encodeURIComponent(vTrama);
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

        const url = `${API_URL}Exportaciones/ExportacionRankingPaisListar`;

        var vCodigoBloque = "";
        var vDescripcionBloque = "";
        var vCodigoPartida = "";
        var vDescripcionPartida = "";
        var vNumeroDocumento = "";
        var vRazonSocial = "";
        var vCodigoUbigeo = "";
        var vDescripcionUbigeo = "";
        var vUbigeo = "";
        var jUbigeo = "";
        var vAnioInicial = "";
        var vMesInicial = "";
        var vMesFinal = "";
        var vValorFOB = "";
        var vCodigoGrupo = "";
        var vDescripcionGrupo = "";
        var vCodigoSector = "";
        var vDescripcionSector = "";
        var vCodigoSectorPP = "";
        var vDescripcionSectorPP = "";
        var vExportacionExcel = "N";


        if (tipo == "I") {
            vCodigoBloque = "00"; // this.state.valoresURL[0].CodigoPaisURL; 
            vDescripcionBloque = "";
            vCodigoPartida = "00";
            vDescripcionPartida = "";
            vNumeroDocumento = "00";
            vRazonSocial = "";
            vAnioInicial = this.state.valoresURL[0].AnioURL;//"2020";
            vMesInicial = this.state.valoresURL[0].MesInicialURL;//"01";
            vMesFinal = this.state.valoresURL[0].MesFinURL;//"01";
            vValorFOB = "00";
            vCodigoUbigeo = "00";
            vDescripcionUbigeo = "Todos los ubigeos";
            vCodigoGrupo = "00";
            vDescripcionGrupo = "00";
            vCodigoSector = "00";
            vDescripcionSector = "00";
            vCodigoSectorPP = "00";
            vDescripcionSectorPP = "00";
        }


        if (tipo == "C") {
            this.setState({ ValorOpcion: MOSTRAR_REGISTROS_DEF });
            vCodigoBloque = document.getElementById("FIL_Bloque").value;
            vCodigoPartida = document.getElementById("FIL_codigoPartida").value;
            vDescripcionPartida = document.getElementById("FIL_descripcionPartida").value;
            vNumeroDocumento = document.getElementById("FIL_nroDocumentoEmpresa").value;
            vRazonSocial = document.getElementById("FIL_razonSocialEmpresa").value;
            vValorFOB = document.getElementById("FIL_valorFOB").value;
            vCodigoUbigeo = document.getElementById("FIL_Ubigeo").value;
            jUbigeo = document.getElementById("FIL_Ubigeo");
            vUbigeo = jUbigeo.options[jUbigeo.selectedIndex].text;
            vAnioInicial = document.getElementById("FIL_anioinicio").value;
            vMesInicial = document.getElementById("FIL_mesinicio").value;
            vMesFinal = document.getElementById("FIL_mesfin").value;
            vCodigoGrupo = document.getElementById("FIL_grupo").value;
            vCodigoSector = document.getElementById("FIL_sector").value;
            vCodigoSectorPP = document.getElementById("FIL_sectorPP").value;
        }


        if (tipo == "J") {
            this.setState({ ValorOpcion: MOSTRAR_REGISTROS_DEF });
            vCodigoBloque = this.state.valoresURL[0].BloqueURL;
            vCodigoPartida = this.state.valoresURL[0].CodigoPartidaURL;
            vDescripcionPartida = this.state.valoresURL[0].PartidaURL;
            vNumeroDocumento = document.getElementById("FIL_nroDocumentoEmpresa").value;
            vRazonSocial = document.getElementById("FIL_razonSocialEmpresa").value;
            vValorFOB = document.getElementById("FIL_valorFOB").value;
            vCodigoUbigeo = this.state.valoresURL[0].CodigoUbigeoURL;
            jUbigeo = document.getElementById("FIL_Ubigeo");
            vUbigeo = jUbigeo.options[jUbigeo.selectedIndex].text;
            vAnioInicial = this.state.valoresURL[0].AnioURL;
            vMesInicial = "01";
            vMesFinal = "01";
            vCodigoGrupo = document.getElementById("FIL_grupo").value;
            vCodigoSector = document.getElementById("FIL_sector").value;
            vCodigoSectorPP = document.getElementById("FIL_sectorPP").value;
        }


        if (tipo == "P") {
            this.setState({ ValorOpcion: MOSTRAR_REGISTROS_DEF });
            vCodigoBloque = document.getElementById("FIL_Bloque").value;
            vCodigoPartida = document.getElementById("FIL_codigoPartida").value;
            vDescripcionPartida = document.getElementById("FIL_descripcionPartida").value;
            vNumeroDocumento = document.getElementById("FIL_nroDocumentoEmpresa").value;
            vRazonSocial = document.getElementById("FIL_razonSocialEmpresa").value;
            vValorFOB = document.getElementById("FIL_valorFOB").value;
            vCodigoUbigeo = document.getElementById("FIL_Ubigeo").value;
            jUbigeo = document.getElementById("FIL_Ubigeo");
            vUbigeo = jUbigeo.options[jUbigeo.selectedIndex].text;
            vAnioInicial = this.state.valoresURL[0].AnioURL;
            vMesInicial = this.state.valoresURL[0].MesInicialURL;
            vMesFinal = this.state.valoresURL[0].MesFinURL;
            vCodigoGrupo = document.getElementById("FIL_grupo").value;
            vCodigoSector = this.state.valoresURL[0].CodigoSectorURL;
            vCodigoSectorPP = document.getElementById("FIL_sectorPP").value;
        }

        if (tipo == "F") {
            vCodigoBloque = this.state.valoresURL[0].CodigoBloqueURL;
            vDescripcionBloque = this.state.valoresURL[0].DescripcionBloqueURL;
            vCodigoPartida = this.state.valoresURL[0].CodigoPartidaURL;
            vDescripcionPartida = this.state.valoresURL[0].DescripcionPartidaURL;
            vNumeroDocumento = this.state.valoresURL[0].RucURL;
            vRazonSocial = this.state.valoresURL[0].RazonSocialURL;
            vValorFOB = this.state.valoresURL[0].FobURL;
            vCodigoUbigeo = this.state.valoresURL[0].CodigoUbigeoURL;
            vDescripcionUbigeo = this.state.valoresURL[0].DescripcionUbigeoURL;
            vAnioInicial = this.state.valoresURL[0].AnioURL;
            vMesInicial = this.state.valoresURL[0].MesInicialURL;
            vMesFinal = this.state.valoresURL[0].MesFinURL;
            vCodigoGrupo = this.state.valoresURL[0].CodigoGrupoURL;
            vDescripcionGrupo = this.state.valoresURL[0].DescripcionGrupoURL;
            vCodigoSector = this.state.valoresURL[0].CodigoSectorURL;
            vDescripcionSector = this.state.valoresURL[0].DescripcionSectorURL;
            vCodigoSectorPP = this.state.valoresURL[0].CodigoSectorPPURL;
            vDescripcionSectorPP = this.state.valoresURL[0].DescripcionSectorPPURL;
        }

        if (vCodigoPartida != "") {
            this.setState({ dPathname: "/detEvoPartRankPaisExploPaisEmpPartDua" });
            this.setState({ dIndicador: "1" });
        }

        if (vNumeroDocumento != "" || (vNumeroDocumento == "" && vCodigoPartida == "")) {
            this.setState({ dPathname: "/detEvoPartRankPaisExploPaisEmpPart" });
            this.setState({ dIndicador: "2" });
        }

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
                CodigoUbigeo: vCodigoUbigeo,
                CodigoGrupo: vCodigoGrupo,
                CodigoSector: vCodigoSector,
                CodigoSectorPromperu: vCodigoSectorPP,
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

                this.setState({ dCodigoGrupo: vCodigoGrupo });
                this.setState({ dDescripcionGrupo: vDescripcionGrupo });
                this.setState({ dCodigoSector: vCodigoSector });
                this.setState({ dDescripcionSector: vDescripcionSector });
                this.setState({ dCodigoSectorPP: vCodigoSectorPP });
                this.setState({ dDescripcionSectorPP: vDescripcionSectorPP });
                this.setState({ dCodigoBloque: vCodigoBloque });
                this.setState({ dDescripcionBloque: vDescripcionBloque });
                this.setState({ dValorFob: vValorFOB });
                this.setState({ dCodigoUbigeo: vCodigoUbigeo });
                this.setState({ dDescripcionUbigeo: vDescripcionUbigeo });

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
                    alert(this.state.msgGeneralReporte);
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
            window.location.href = '/detRankingPais';
        }

        if (e.target.value == "AGContinente") {
            window.location.href = '/detRankingPaisAgrupadoContinente';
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

                            <Filtro ValoresURL={this.state.valoresURL[0]} />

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
                                        vURL={this.state.audit.vURL} hidden={this.state.Ocultar}>
                                        <ReactHTMLTableToExcel className="btn btn-success" table="tblRankingPais" filename="RptRankingPais" sheet="Sheet" buttonText="Exportar a Excel" />
                                    </label>
                                </div>

                                <hr />

                                {/* <div className="row">
                                    <div className="row col-sm-3">
                                        &nbsp;&nbsp;
                                        <p className="float-sm-right">&nbsp;&nbsp;&nbsp;<Link style={{ textDecoration: 'underline', fontWeight: 'bold', fontSize: '15px', fontFamily:'Helvetica' }} to={{ pathname: "/ejecImpBalanza", search: this.fnDevolverSearch(`${sAnio}`,`${sMesInicial}`,`${sMesFin}`)}}>{sRegresar}</Link></p>                                                                                                            
                                    </div>                
                                </div>

                                <hr/> */}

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

                                                        <td className="table_td_right">{(sIndicador == "1") ? <Link to={{ pathname: sPathname, search: this.fnDevolverSearch(`${sCodigoPartida}`, `${sDescripcionPartida}`, `${resu.CODIGO_PAIS}`, `${resu.PAIS}`, `${sNumeroDocumento}`, `${sRazonSocial}`, `${sCodigoUbigeo}`, `${sUbigeo}`, `${sParametro01}`, `${sParametro02}`) }} >{resu.CODIGO_PAIS}</Link> : <Link to={{ pathname: sPathname, search: this.fnDevolverSearching(`${sNumeroDocumento}`, `${sRazonSocial}`, `${resu.CODIGO_PAIS}`, `${resu.PAIS}`, `${sCodigoUbigeo}`, `${sUbigeo}`, `${sParametro01}`, `${sParametro02}`) }} >{resu.CODIGO_PAIS}</Link>}</td>

                                                        <td className="">{resu.BLOQUE_PAIS}</td>
                                                        {/* <td className="">{resu.LinkINFORMACIONPAIS}</td> */}
                                                        <td className=""> <Link to={{ pathname: "/detEvoPartRankPaisInformacion", search: this.fnDevolverSearch02(`${resu.CODIGO_PAIS}`) }} >{resu.LinkINFORMACIONPAIS}</Link></td>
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

