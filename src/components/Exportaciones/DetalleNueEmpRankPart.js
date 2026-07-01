import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_ANIO, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, API_URL, SEPARADOR, FN_FORMATEAR_NUMERO, MOSTRAR_REGISTROS, MOSTRAR_REGISTROS_DEF, NP1ESTILOS, NADM1ESTILOS, FN_GENERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03, FN_FORMATEAR_NUMERO_VAR_FOB } from '../../Constantes';
import Filtro from '../Filtros/FiltroExpRankingPart';
import HeaderReportesB from '../Comunes/HeaderReportesB';
import FooterSesion from '../Comunes/FooterSesion';
import TituloData from '../Comunes/TituloData';
import ParamsData from '../Comunes/Params';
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

export default class DetalleNueEmpRankPart extends React.Component {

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
            , dRegresar: "Volver >>>"
            , col3: "Descripción▲"
            , col5: "Valor FOB USD▼"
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
            , dCodigoUbigeo: ""
            , dUbigeo: ""
            , dDatoFiltro: ""
            , dTipoDatoFiltro: ""
            , valoresURL: [{
                A1AnioURL: ""
                , A1MesInicialURL: ""
                , A1MesFinURL: ""
                , A1CodigoSectorURL: ""
                , A1DescripcionSectorURL: ""
                //
                , AnioURL: ""
                , MesInicialURL: ""
                , MesFinURL: ""
                , CodigoGrupoURL: ""
                , CodigoSectorURL: ""
                , CodigoSectorPPURL: ""
                , CodigoPaisURL: ""
                , DescripcionPaisURL: ""
                , RucURL: ""
                , RazonSocialURL: ""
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

        if (vValores.length == 18) {
            this.state.valoresURL[0].IsParameterURL = true;
            //filtros de la anterior vista
            this.state.valoresURL[0].A1AnioURL = vValores[0];
            this.state.valoresURL[0].A1MesInicialURL = vValores[1];
            this.state.valoresURL[0].A1MesFinURL = vValores[2];
            this.state.valoresURL[0].A1CodigoSectorURL = vValores[3];
            this.state.valoresURL[0].A1DescripcionSectorURL = vValores[4];
            //filtros para esta vista                
            this.state.valoresURL[0].AnioURL = vValores[5];
            this.state.valoresURL[0].MesInicialURL = vValores[6];
            this.state.valoresURL[0].MesFinURL = vValores[7];
            this.state.valoresURL[0].CodigoGrupoURL = vValores[8];
            this.state.valoresURL[0].CodigoSectorURL = vValores[9];
            this.state.valoresURL[0].CodigoSectorPPURL = vValores[10];
            this.state.valoresURL[0].CodigoPaisURL = vValores[11];
            this.state.valoresURL[0].DescripcionPaisURL = vValores[12];
            this.state.valoresURL[0].RucURL = vValores[13];
            this.state.valoresURL[0].RazonSocialURL = vValores[14];
            this.state.valoresURL[0].FobURL = vValores[15];
            this.state.valoresURL[0].CodigoUbigeoURL = vValores[16];
            this.state.valoresURL[0].DescripcionUbigeoURL = vValores[17];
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
            var vCODIGO_PAGINA = "EXP_RAN_POR_PARTIDA";
            var vCODIGO_SUBPAGINA = "";

            let audit = {
                vUSUARIO: vUSUARIO,
                vCODIGO_OPCION: vCODIGO_OPCION,
                vCODIGO_PAGINA: vCODIGO_PAGINA,
                vCODIGO_SUBPAGINA: vCODIGO_SUBPAGINA,
                vURL: `${API_URL}user/RegistrarAuditoria`
            }

            this.fnObtenerParametroMsgGeneralReporte();
            // //Google Analytics
            // var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
            // //ReactGA.initialize('UA-8757140-5');
            ReactGA.initialize(CodigoGoogleAnalytics);
            // ReactGA.pageview(window.location.pathname + window.location.search + vUSUARIO);

            FN_GENERA_AUDITORIA(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);

            //this.fnConsultarFiltros("1", "I");

            setTimeout(function () {
                /* Ponga todo su código aquí, que desea ejecutar después de un tiempo de retraso. */
                /* alert("La alerta se muestra después de 5 segundos de retraso.") */
            }, 5000);

            fnRegistrarAuditoriaGlobal(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);


            var vParameter = this.state.valoresURL[0].IsParameterURL;

            this.setState({
                audit
            }, async () => {
                if (vParameter)
                    this.fnConsultarFiltros(1, "F");
            });


        }
    }


    fnDevolverSearch(pAnio, pMesInicial, pMesFinal) {
        let vA1Anio = this.state.valoresURL[0].A1AnioURL;;
        let vA1MesInicial = this.state.valoresURL[0].A1MesInicialURL;
        let vA1MesFinal = this.state.valoresURL[0].A1MesFinURL;
        let vA1CodigoSector = this.state.valoresURL[0].A1CodigoSectorURL;
        let vA1DescripcionSector = this.state.valoresURL[0].A1DescripcionSectorURL;

        var vSeparador = SEPARADOR;
        var vTrama = "";

        /*vTrama = vTrama +
        pAnio + vSeparador +
        pMesInicial + vSeparador +
        pMesFinal;*/

        vTrama = vTrama +
            vA1Anio + vSeparador +
            vA1MesInicial + vSeparador +
            vA1MesFinal + vSeparador +
            vA1CodigoSector + vSeparador +
            vA1DescripcionSector;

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

    fnDevolverSearch03(pRuc, pRazonSocial, pCodigoPartida, pDescripcionPartida, pCodigoUbigeo, pUbigeo, pParametro01, pParametro02) {
        let vA1Anio = this.state.valoresURL[0].A1AnioURL;
        let vA1MesInicial = this.state.valoresURL[0].A1MesInicialURL;
        let vA1MesFin = this.state.valoresURL[0].A1MesFinURL;
        let vA1CodigoSector = this.state.valoresURL[0].A1CodigoSectorURL;
        let vA1DescripcionSector = this.state.valoresURL[0].A1DescripcionSectorURL;

        let vAnio = document.getElementById("FIL_anioinicio").value;
        let vMesInicial = document.getElementById("FIL_mesinicio").value;
        let vMesFin = document.getElementById("FIL_mesfin").value;
        let vCodigoGrupo = document.getElementById("FIL_grupo").value;
        let vCodigoSector = document.getElementById("FIL_sector").value;
        let vCodigoSectorPP = document.getElementById("FIL_sectorPP").value;
        let vCodigoPais = document.getElementById("FIL_Pais").value;
        let vDescripcionPais = "";
        let vNumeroDocumento = document.getElementById("FIL_nroDocumentoEmpresa").value;
        let vRazonSocial = document.getElementById("FIL_razonSocialEmpresa").value;
        let vFOB = document.getElementById("FIL_valorFOB").value;
        let vCodigoUbigeo = document.getElementById("FIL_Ubigeo").value;
        let vDescripcionUbigeo = "";

        var vSeparador = SEPARADOR;
        var vTrama = "";
        /*vTrama = vTrama + 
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
        urlPag+ vSeparador +
        urlPag2;*/

        vTrama = vTrama +
            //filtros de un vista anterior
            vA1Anio + vSeparador +
            vA1MesInicial + vSeparador +
            vA1MesFin + vSeparador +
            vA1CodigoSector + vSeparador +
            vA1DescripcionSector + vSeparador +
            //filtros de esta vista
            vAnio + vSeparador +
            vMesInicial + vSeparador +
            vMesFin + vSeparador +
            vCodigoGrupo + vSeparador +
            vCodigoSector + vSeparador +
            vCodigoSectorPP + vSeparador +
            vCodigoPais + vSeparador +
            vDescripcionPais + vSeparador +
            vNumeroDocumento + vSeparador +
            vRazonSocial + vSeparador +
            vFOB + vSeparador +
            vCodigoUbigeo + vSeparador +
            vDescripcionUbigeo + vSeparador +
            //filtros para la siguiente vista
            vAnio + vSeparador +
            vMesInicial + vSeparador +
            vMesFin + vSeparador +
            pCodigoUbigeo + vSeparador +
            pUbigeo + vSeparador +
            pRuc + vSeparador +
            pRazonSocial + vSeparador +
            pCodigoPartida + vSeparador +
            pDescripcionPartida;

        return encodeURIComponent(vTrama);
    }


    fnConsultarFiltros = (pPaginacion, tipo, params) => {
        if (params != 'init')
            fnRegistrarAuditoriaConsulta(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_BUSCAR, this.state.paramsUrl);

        this.state.Lista = [];
        this.state.ListaParcial = [];

        const url = `${API_URL}Exportaciones/ExportacionRankingPartidaListar`;

        var vCodigoPais = "";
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
            vCodigoPais = "00"; // this.state.valoresURL[0].CodigoPaisURL; 
            vNumeroDocumento = "00";
            vRazonSocial = "";
            vAnioInicial = this.state.valoresURL[0].AnioURL;//"2020";
            vMesInicial = this.state.valoresURL[0].MesInicialURL;//"01";
            vMesFinal = this.state.valoresURL[0].MesFinURL;//"01";
            vValorFOB = "00";
            vCodigoUbigeo = "00";
            vUbigeo = "Todos los ubigeos";
            vCodigoGrupo = "00";
            vCodigoSector = "00";
            vCodigoSectorPP = "00";
        }


        if (tipo == "C") {
            this.setState({ ValorOpcion: MOSTRAR_REGISTROS_DEF });
            vCodigoPais = document.getElementById("FIL_Pais").value;
            vNumeroDocumento = document.getElementById("FIL_nroDocumentoEmpresa").value;
            vRazonSocial = document.getElementById("FIL_razonSocialEmpresa").value;
            vValorFOB = document.getElementById("FIL_valorFOB").value;
            vCodigoUbigeo = document.getElementById("FIL_Ubigeo").value;;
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
            vCodigoPais = document.getElementById("FIL_Pais").value;
            vNumeroDocumento = this.state.valoresURL[0].RucURL;;
            vRazonSocial = this.state.valoresURL[0].RazonSocialURL;;
            vValorFOB = document.getElementById("FIL_valorFOB").value;
            vCodigoUbigeo = this.state.valoresURL[0].CodigoUbigeoURL;
            jUbigeo = document.getElementById("FIL_Ubigeo");
            vUbigeo = jUbigeo.options[jUbigeo.selectedIndex].text;
            vAnioInicial = this.state.valoresURL[0].AnioURL;
            vMesInicial = this.state.valoresURL[0].MesInicialURL;
            vMesFinal = this.state.valoresURL[0].MesFinURL;
            vCodigoGrupo = document.getElementById("FIL_grupo").value;
            vCodigoSector = document.getElementById("FIL_sector").value;
            vCodigoSectorPP = document.getElementById("FIL_sectorPP").value;
        }


        if (tipo == "Q") {
            this.setState({ ValorOpcion: MOSTRAR_REGISTROS_DEF });
            vCodigoPais = document.getElementById("FIL_Pais").value;
            vNumeroDocumento = document.getElementById("FIL_nroDocumentoEmpresa").value;
            vRazonSocial = document.getElementById("FIL_razonSocialEmpresa").value;
            vValorFOB = document.getElementById("FIL_valorFOB").value;
            vCodigoUbigeo = document.getElementById("FIL_Ubigeo").value;;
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
            vCodigoPais = this.state.valoresURL[0].CodigoPaisURL
            vNumeroDocumento = this.state.valoresURL[0].RucURL;
            vRazonSocial = this.state.valoresURL[0].RazonSocialURL
            vValorFOB = this.state.valoresURL[0].FobURL;
            vCodigoUbigeo = this.state.valoresURL[0].CodigoUbigeoURL;
            vUbigeo = this.state.valoresURL[0].DescripcionUbigeoURL;
            vAnioInicial = this.state.valoresURL[0].AnioURL;
            vMesInicial = this.state.valoresURL[0].MesInicialURL;
            vMesFinal = this.state.valoresURL[0].MesFinURL;
            vCodigoGrupo = this.state.valoresURL[0].CodigoGrupoURL;
            vCodigoSector = this.state.valoresURL[0].CodigoSectorURL;
            vCodigoSectorPP = this.state.valoresURL[0].CodigoSectorPPURL;

        }

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                CodigoPaisConsulta: vCodigoPais,
                NumeroDocumento: vNumeroDocumento,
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
        const url = `${API_URL}Importaciones/ImportacionRankingPartidaListarExcel`;

        var vCodigoPais = document.getElementById("FIL_Pais").value;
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
                CodigoPaisConsulta: vCodigoPais,
                NumeroDocumento: vNumeroDocumento,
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
                        name: 'ReporteImpRankPart',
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

    fnCambiarOpcion = (e) => {
        this.setState({
            option: e.target.value
        })

        if (e.target.value == "AGPais") {
            window.location.href = '/detRankingPartida';
        }

        if (e.target.value == "AGBloque") {
            window.location.href = '/detRankingPartidaAgrupadoBloque';
        }

        if (e.target.value == "AGContinente") {
            window.location.href = '/detRankingPartidaAgrupadoContinente';
        }
        //this.fnConsultarFiltros("C");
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
        var sCol5 = this.state.col5;
        var sAnio = this.state.dAnio;
        var sMesInicial = this.state.dMesInicial;
        var sMesFin = this.state.dMesFin;
        var sCodigoUbigeo = "00";
        var sUbigeo = "Todos los ubigeos";
        var sNumeroDocumento = this.state.dNumeroDocumento;
        var sRazonSocial = this.state.dRazonSocial;
        var sParametro01 = "";
        var sParametro02 = "";
        var sRegresar = this.state.dRegresar;
        var sRegistrosMostrados = this.state.dRegistrosMostrados;

        return (

            <React.Fragment>
                <HeaderReportesB></HeaderReportesB>
                <MenuLateral></MenuLateral>

                <section style={NP1ESTILOS} className="content-wrapper">
                    <div className="content-header">
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    <h1 style={{ fontSize: '26px' }} className="m-0 text-dark">Ranking de Exportación por Partidas</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Estadísticas de Exportación</li>
                                        <li className="breadcrumb-item active">Ranking por partidas</li>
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
                                                    <input type="radio" id="FAD_RadioPartidaAgrupadoPais" value="AGPais" checked={this.state.option == "AGPais"} onChange={this.fnCambiarOpcion} />&nbsp;&nbsp;<a style={NADM1ESTILOS} >País</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                    <input type="radio" id="FAD_RadioPartidaAgrupadoBloque" value="AGBloque" checked={this.state.option == "AGBloque"} onChange={this.fnCambiarOpcion} />&nbsp;&nbsp;<a style={NADM1ESTILOS} >Bloque económico</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                    <input type="radio" id="FAD_RadioPartidaAgrupadoContinente" value="AGContinente" checked={this.state.option == "AGContinente"} onChange={this.fnCambiarOpcion} />&nbsp;&nbsp;<a style={NADM1ESTILOS} >Continente</a>
                                                    <input type="hidden" defaultValue="" id="FAD_RadioPartida" />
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
                                        <ReactHTMLTableToExcel className="btn btn-success" table="tblRankingPartida" filename="RptRankingPartida" sheet="Sheet" buttonText="Exportar a Excel" />
                                    </label>
                                </div>

                                <hr />

                                {/* <div className="row">
                                    <div className="row col-sm-3">
                                        &nbsp;&nbsp;
                                        <p className="float-sm-right">&nbsp;&nbsp;&nbsp;<Link style={{ textDecoration: 'underline', fontWeight: 'bold', fontSize: '15px', fontFamily:'Helvetica' }} to={{ pathname: "/detNuevasEmpresa", search: this.fnDevolverSearch(`${sAnio}`,`${sMesInicial}`,`${sMesFin}`)}}>{sRegresar}</Link></p>                                                                                                            
                                    </div>                
                                </div> */}

                                <hr />

                                <div className="form-group row" hidden={this.state.Ocultar} >
                                    <label ><span className="label-red">Seleccionar cantidad de registros</span></label>
                                    <select name="FEE_NumeroRegistros" id="FEE_NumeroRegistros" value={this.state.ValorOpcion} className="selectReg" onChange={this.fnMostrarRegistros}>
                                        {this.state.MostrarRegistros.map(registro => <option key={registro.VALOR} value={registro.VALOR}>{registro.TEXTO}</option>)}
                                    </select>
                                </div>

                                <div className="table-responsive" id="resultadoBusqueda" hidden={this.state.Ocultar}>

                                    <table id="tblRankingPartida" className="table table-bordered">

                                        <table className="table table-bordered">
                                            <thead>
                                                <tr key="">
                                                    <th scope="col">#</th>
                                                    <th scope="col">Partida</th>
                                                    <th scope="col" onClick={() => this.sortBy3('DESCRIPCION')}><Link>{sCol3}</Link></th>
                                                    <th scope="col">Peso Neto Kg.</th>
                                                    <th scope="col" onClick={() => this.sortBy5('FOB')}><Link>{sCol5}</Link></th>
                                                    <th scope="col">VAR % {sAnio != '' ? (sAnio + "/" + (Number(sAnio) - 1)) : ""}</th>
                                                </tr>

                                            </thead>
                                            <tbody>
                                                {this.state.Lista.map(resu =>
                                                    <tr key={resu.INDICE}>
                                                        <td className="">{resu.INDICE}</td>
                                                        {/* <td className="">{resu.PARTIDA}</td> */}
                                                        <td className=""> <Link to={{ pathname: "/detNueEmpRankPartExploPartEmpPais", search: this.fnDevolverSearch03(`${sNumeroDocumento}`, `${sRazonSocial}`, `${resu.PARTIDA}`, `${resu.DESCRIPCION}`, `${sCodigoUbigeo}`, `${sUbigeo}`, `${sParametro01}`, `${sParametro02}`) }} >{resu.PARTIDA}</Link></td>
                                                        <td className="">{resu.DESCRIPCION}</td>
                                                        <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.PESONETO, 2, "N")}</td>
                                                        <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.FOB, 2, "N")}</td>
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

