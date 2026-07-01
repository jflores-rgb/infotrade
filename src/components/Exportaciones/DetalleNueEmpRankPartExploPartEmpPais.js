import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_ANIO, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, API_URL, SEPARADOR, FN_FORMATEAR_NUMERO, MOSTRAR_REGISTROS, MOSTRAR_REGISTROS_DEF, NP1ESTILOS, FN_RECUPERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03, FN_FORMATEAR_NUMERO_VAR_FOB } from '../../Constantes';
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

export default class DetalleNueEmpRankPartExploPartEmpPais extends React.Component {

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
                A1AnioURL: ""
                , A1MesInicialURL: ""
                , A1MesFinURL: ""
                , A1CodigoSectorURL: ""
                , A1DescripcionSectorURL: ""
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
            }]
            , msgGeneralReporte: ''
            , audit: {}
        }
        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnExportaDatos = this.fnExportaDatos.bind(this);
        this.fnDevolverSearch = this.fnDevolverSearch.bind(this);

        var vURL = decodeURIComponent(this.props.location.search.substring(1));
        var vValores = vURL.split(SEPARADOR);

        if (vValores.length == 27) {
            //filtros de la anterior vista
            this.state.valoresURL[0].A1AnioURL = vValores[0];
            this.state.valoresURL[0].A1MesInicialURL = vValores[1];
            this.state.valoresURL[0].A1MesFinURL = vValores[2];
            this.state.valoresURL[0].A1CodigoSectorURL = vValores[3];
            this.state.valoresURL[0].A1DescripcionSectorURL = vValores[4];
            //filtros de la anterior vista           
            this.state.valoresURL[0].A2AnioURL = vValores[5];
            this.state.valoresURL[0].A2MesInicialURL = vValores[6];
            this.state.valoresURL[0].A2MesFinURL = vValores[7];
            this.state.valoresURL[0].A2CodigoGrupoURL = vValores[8];
            this.state.valoresURL[0].A2CodigoSectorURL = vValores[9];
            this.state.valoresURL[0].A2CodigoSectorPPURL = vValores[10];
            this.state.valoresURL[0].A2CodigoPaisURL = vValores[11];
            this.state.valoresURL[0].A2DescripcionPaisURL = vValores[12];
            this.state.valoresURL[0].A2RucURL = vValores[13];
            this.state.valoresURL[0].A2RazonSocialURL = vValores[14];
            this.state.valoresURL[0].A2FobURL = vValores[15];
            this.state.valoresURL[0].A2CodigoUbigeoURL = vValores[16];
            this.state.valoresURL[0].A2DescripcionUbigeoURL = vValores[17];
            //filtros para esta vista
            this.state.valoresURL[0].AnioURL = vValores[18];
            this.state.valoresURL[0].MesInicialURL = vValores[19];
            this.state.valoresURL[0].MesFinalURL = vValores[20];
            this.state.valoresURL[0].CodigoUbigeoURL = vValores[21];
            this.state.valoresURL[0].DescripcionUbigeoURL = vValores[22];
            this.state.valoresURL[0].RucURL = vValores[23];
            this.state.valoresURL[0].RazonSocialURL = vValores[24];
            this.state.valoresURL[0].CodigoPartidaURL = vValores[25];
            this.state.valoresURL[0].DescripcionPartidaURL = vValores[26];
        }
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

            this.setState({
                audit
            }, async () => {
                this.fnConsultarFiltros("1", "I", 'init');
            });

            setTimeout(function () {
                /* Ponga todo su código aquí, que desea ejecutar después de un tiempo de retraso. */
                /* alert("La alerta se muestra después de 5 segundos de retraso.") */
            }, 5000);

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
        var vNumeroDocumento = this.state.valoresURL[0].RucURL;
        var vPartida = this.state.valoresURL[0].CodigoPartidaURL;
        var vCodigoUbigeo = this.state.valoresURL[0].CodigoUbigeoURL;
        var vAnioInicial = this.state.valoresURL[0].AnioURL;
        var vMesInicial = this.state.valoresURL[0].MesInicialURL;
        var vMesFinal = this.state.valoresURL[0].MesFinalURL;
        var vExportacionExcel = "N";

        var vRazonSocial = this.state.valoresURL[0].RazonSocialURL;
        var vPartidaDescripcion = this.state.valoresURL[0].DescripcionPartidaURL;
        //var vDatoFiltro = this.state.valoresURL[0].DatoFiltroURL;  
        // vTipoDatoFiltro = this.state.valoresURL[0].TipoDatoFiltroURL;  

        var vUbigeo = "";
        if (vCodigoUbigeo == "00")
            vUbigeo = "Todos los departamentos";
        else
            vUbigeo = this.state.valoresURL[0].DescripcionUbigeoURL;

        if (tipo == "C") {
            this.setState({ ValorOpcion: MOSTRAR_REGISTROS_DEF });
            vAnioInicial = document.getElementById("FPB_anioinicio").value;
            vMesInicial = document.getElementById("FPB_mesinicio").value;
            vMesFinal = document.getElementById("FPB_mesfin").value;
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
        //
        let vA1Anio = this.state.valoresURL[0].A1AnioURL;
        let vA1MesInicial = this.state.valoresURL[0].A1MesInicialURL;
        let vA1MesFinal = this.state.valoresURL[0].A1MesFinURL;
        let vA1CodigoSector = this.state.valoresURL[0].A1CodigoSectorURL;
        let vA1DescripcionSector = this.state.valoresURL[0].A1DescripcionSectorURL;
        //
        let vA2Anio = this.state.valoresURL[0].A2AnioURL;
        let vA2MesInicial = this.state.valoresURL[0].A2MesInicialURL;
        let vA2MesFinal = this.state.valoresURL[0].A2MesFinURL;
        let vA2CodigoGrupo = this.state.valoresURL[0].A2CodigoGrupoURL;
        let vA2CodigoSector = this.state.valoresURL[0].A2CodigoSectorURL;
        let vA2CodigoSectorPP = this.state.valoresURL[0].A2CodigoSectorPPURL;
        let vA2CodigoPais = this.state.valoresURL[0].A2CodigoPaisURL;
        let vA2DescripcionPais = this.state.valoresURL[0].A2DescripcionPaisURL;
        let vA2NumeroDocumento = this.state.valoresURL[0].A2RucURL;
        let vA2RazonSocial = this.state.valoresURL[0].A2RazonSocialURL;
        let vA2Fob = this.state.valoresURL[0].A2FobURL;
        let vA2CodigoUbigeo = this.state.valoresURL[0].A2CodigoUbigeoURL;
        let vA2DescripcionUbigeo = this.state.valoresURL[0].A2DescripcionUbigeoURL;

        let vAnio = document.getElementById("FPB_anioinicio").value;
        let vMesInicial = document.getElementById("FPB_mesinicio").value;
        let vMesFin = document.getElementById("FPB_mesfin").value;
        let vCodigoUbigeo = this.state.valoresURL[0].CodigoUbigeoURL;
        let vDescripcionUbigeo = this.state.valoresURL[0].DescripcionUbigeoURL;
        let vNumeroDocumento = this.state.valoresURL[0].RucURL;
        let vRazonSocial = this.state.valoresURL[0].RazonSocialURL;
        let vCodigogPartida = this.state.valoresURL[0].CodigoPartidaURL;
        let vDescripcionPartida = this.state.valoresURL[0].DescripcionPartidaURL;

        var vSeparador = SEPARADOR;
        var vTrama = "";

        /*vTrama = vTrama + 
        pCodigoPais + vSeparador +
        pPais + vSeparador +
        pRuc + vSeparador +
        pRazonSocial + vSeparador +
        pPartida + vSeparador +
        pPartidaDescripcion + vSeparador +
        pCodigoUbigeo + vSeparador +
        pUbigeo + vSeparador +
        pDatoFiltro + vSeparador +
        pTipoDatoFiltro + vSeparador +
        vAnio + vSeparador +
        vMesInicial + vSeparador +
        vMesFin + vSeparador +
        urlPag;*/

        vTrama = vTrama +
            //filtros de la anterior vista    
            vA1Anio + vSeparador +
            vA1MesInicial + vSeparador +
            vA1MesFinal + vSeparador +
            vA1CodigoSector + vSeparador +
            vA1DescripcionSector + vSeparador +
            //filtros de la anterior vista    
            vA2Anio + vSeparador +
            vA2MesInicial + vSeparador +
            vA2MesFinal + vSeparador +
            vA2CodigoGrupo + vSeparador +
            vA2CodigoSector + vSeparador +
            vA2CodigoSectorPP + vSeparador +
            vA2CodigoPais + vSeparador +
            vA2DescripcionPais + vSeparador +
            vA2NumeroDocumento + vSeparador +
            vA2RazonSocial + vSeparador +
            vA2Fob + vSeparador +
            vA2CodigoUbigeo + vSeparador +
            vA2DescripcionUbigeo + vSeparador +
            //filtros de esta vista
            vAnio + vSeparador +
            vMesInicial + vSeparador +
            vMesFin + vSeparador +
            vCodigoUbigeo + vSeparador +
            vDescripcionUbigeo + vSeparador +
            vNumeroDocumento + vSeparador +
            vRazonSocial + vSeparador +
            vCodigogPartida + vSeparador +
            vDescripcionPartida + vSeparador +
            //filtros necesario para la siguiente vista
            pCodigoPais + vSeparador +
            pPais;

        return encodeURIComponent(vTrama);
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
        //
        let vA1Anio = this.state.valoresURL[0].A1AnioURL;
        let vA1MesInicial = this.state.valoresURL[0].A1MesInicialURL;
        let vA1MesFinal = this.state.valoresURL[0].A1MesFinURL;
        let vA1CodigoSector = this.state.valoresURL[0].A1CodigoSectorURL;
        let vA1DescripcionSector = this.state.valoresURL[0].A1DescripcionSectorURL;
        //
        let vA2Anio = this.state.valoresURL[0].A2AnioURL;
        let vA2MesInicial = this.state.valoresURL[0].A2MesInicialURL;
        let vA2MesFinal = this.state.valoresURL[0].A2MesFinURL;
        let vA2CodigoGrupo = this.state.valoresURL[0].A2CodigoGrupoURL;
        let vA2CodigoSector = this.state.valoresURL[0].A2CodigoSectorURL;
        let vA2CodigoSectorPP = this.state.valoresURL[0].A2CodigoSectorPPURL;
        let vA2CodigoPais = this.state.valoresURL[0].A2CodigoPaisURL;
        let vA2DescripcionPais = this.state.valoresURL[0].A2DescripcionPaisURL;
        let vA2NumeroDocumento = this.state.valoresURL[0].A2RucURL;
        let vA2RazonSocial = this.state.valoresURL[0].A2RazonSocialURL;
        let vA2Fob = this.state.valoresURL[0].A2FobURL;
        let vA2CodigoUbigeo = this.state.valoresURL[0].A2CodigoUbigeoURL;
        let vA2DescripcionUbigeo = this.state.valoresURL[0].A2DescripcionUbigeoURL;

        var vSeparador = SEPARADOR;
        var vTrama = "";
        /*
        vTrama = vTrama +
        pPartida + vSeparador +
        pPartidaDescripcion + vSeparador +
        pCodigoUbigeo + vSeparador +
        pUbigeo + vSeparador +
        pDatoFiltro + vSeparador +
        pTipoDatoFiltro + vSeparador +
        pAnio + vSeparador +
        pMesInicial + vSeparador +
        pMesFin + vSeparador +
        urlPag;*/

        vTrama = vTrama +
            //
            vA1Anio + vSeparador +
            vA1MesInicial + vSeparador +
            vA1MesFinal + vSeparador +
            vA1CodigoSector + vSeparador +
            vA1DescripcionSector + vSeparador +
            //
            vA2Anio + vSeparador +
            vA2MesInicial + vSeparador +
            vA2MesFinal + vSeparador +
            vA2CodigoGrupo + vSeparador +
            vA2CodigoSector + vSeparador +
            vA2CodigoSectorPP + vSeparador +
            vA2CodigoPais + vSeparador +
            vA2DescripcionPais + vSeparador +
            vA2NumeroDocumento + vSeparador +
            vA2RazonSocial + vSeparador +
            vA2Fob + vSeparador +
            vA2CodigoUbigeo + vSeparador +
            vA2DescripcionUbigeo;

        return encodeURIComponent(vTrama);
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

        var vNumeroDocumento = this.state.valoresURL[0].RucURL;
        var vPartida = this.state.valoresURL[0].PartidaURL;
        var vCodigoUbigeo = this.state.valoresURL[0].CodigoUbigeoURL;
        var vAnioInicial = document.getElementById("FPB_anioinicio").value;
        var vMesInicial = document.getElementById("FPB_mesinicio").value;
        var vMesFinal = document.getElementById("FPB_mesfin").value;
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

                            <Filtro ValoresURL={this.state.valoresURL[0]} />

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
                                        <p className="float-sm-right">&nbsp;&nbsp;&nbsp;<Link style={{ textDecoration: 'underline', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Helvetica' }} to={{ pathname: "/detNueEmpRankPart", search: this.fnDevolverSearch02(`${sPartida}`, `${sPartidaDescripcion}`, `${sCodigoUbigeo}`, `${sUbigeo}`, `${sDatoFiltro}`, `${sTipoDatoFiltro}`, `${sAnio}`, `${sMesInicial}`, `${sMesFin}`) }}>{sRegresar}</Link></p>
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
                                                    <td> <Link to={{ pathname: "/detNueEmpRankPartExploPartEmpPaisDua", search: this.fnDevolverSearch(`${resu.CODIGO_PAIS}`, `${resu.PAIS}`, `${sRuc}`, `${sRazonSocial}`, `${sPartida}`, `${sPartidaDescripcion}`, `${sCodigoUbigeo}`, `${sUbigeo}`, `${sDatoFiltro}`, `${sTipoDatoFiltro}`) }} >{resu.PAIS}</Link></td>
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

