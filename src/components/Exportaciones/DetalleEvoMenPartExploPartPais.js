import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_ANIO, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, API_URL, SEPARADOR, FN_FORMATEAR_NUMERO, MOSTRAR_REGISTROS, MOSTRAR_REGISTROS_DEF, NP1ESTILOS, FN_RECUPERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03, FN_FORMATEAR_NUMERO_VAR_FOB } from '../../Constantes';
import Filtro from '../Filtros/FiltroEvoMenPartExpExploracionPartPais';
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
// var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
// //ReactGA.initialize('UA-8757140-5');
// ReactGA.initialize(CodigoGoogleAnalytics);
// ReactGA.pageview(window.location.pathname);

export default class DetalleEvoMenPartExploPartPais extends React.Component {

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

            , dCodigoPartida: ""
            , dDescripcionPartida: ""
            , dCodigoUbigeo: ""
            , dDescripcionUbigeo: ""
            , dMesInicial: ""
            , dMesFinal: ""
            , dAnio: ""

            , col1: "#▲"
            , col3: "Nombre del País▲"
            , col5: "Valor FOB USD▼"
            , dRegistrosMostrados: 0
            , valoresURL: [{
                A1AnioInicialURL: ""
                , A1AnioFinalURL: ""
                , A1CodigoPartidaURL: ""
                , A1DescripcionPartidaURL: ""
                , A1CodigoBloqueURL: ""
                , A1DescripcionBloqueURL: ""
                , A1CodigoContinenteURL: ""
                , A1DescripcionContinenteURL: ""
                , A1CodigoPaisURL: ""
                , A1DescripcionPaisURL: ""
                , A1CodigoUbigeoURL: ""
                , A1DescripcionUbigeoURL: ""
                //
                , A2AnioInicialURL: ""
                , A2AnioFinalURL: ""
                , A2CodigoPartidaURL: ""
                , A2DescripcionPartidaURL: ""
                , A2CodigoBloqueURL: ""
                , A2DescripcionBloqueURL: ""
                , A2CodigoContinenteURL: ""
                , A2DescripcionContinenteURL: ""
                , A2CodigoPaisURL: ""
                , A2DescripcionPaisURL: ""
                , A2CodigoUbigeoURL: ""
                , A2DescripcionUbigeoURL: ""
                //
                , AnioURL: ""
                , MesInicialURL: ""
                , MesFinalURL: ""
                , CodigoPartidaURL: ""
                , DescripcionPartidaURL: ""
                , CodigoUbigeoURL: ""
                , CodigoUbigeoURL: ""
                , DescripcionUbigeoURL: ""

            }]
            , msgGeneralReporte: ''
            , audit: {}
        }

        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnExportaDatos = this.fnExportaDatos.bind(this);
        this.fnDevolverSearch = this.fnDevolverSearch.bind(this);
        this.sortBy = this.sortBy.bind(this);

        var vURL = decodeURIComponent(this.props.location.search.substring(1));
        var vValores = vURL.split(SEPARADOR);

        if (vValores.length == 31) {
            //   
            this.state.valoresURL[0].A1AnioInicialURL = vValores[0];
            this.state.valoresURL[0].A1AnioFinalURL = vValores[1];
            this.state.valoresURL[0].A1CodigoPartidaURL = vValores[2];
            this.state.valoresURL[0].A1DescripcionPartidaURL = vValores[3];
            this.state.valoresURL[0].A1CodigoBloqueURL = vValores[4];
            this.state.valoresURL[0].A1DescripcionBloqueURL = vValores[5];
            this.state.valoresURL[0].A1CodigoContinenteURL = vValores[6];
            this.state.valoresURL[0].A1DescripcionContinenteURL = vValores[7];
            this.state.valoresURL[0].A1CodigoPaisURL = vValores[8];
            this.state.valoresURL[0].A1DescripcionPaisURL = vValores[9];
            this.state.valoresURL[0].A1CodigoUbigeoURL = vValores[10];
            this.state.valoresURL[0].A1DescripcionUbigeoURL = vValores[11];
            //            
            this.state.valoresURL[0].A2AnioInicialURL = vValores[12];
            this.state.valoresURL[0].A2AnioFinalURL = vValores[13];
            this.state.valoresURL[0].A2CodigoPartidaURL = vValores[14];
            this.state.valoresURL[0].A2DescripcionPartidaURL = vValores[15];
            this.state.valoresURL[0].A2CodigoBloqueURL = vValores[16];
            this.state.valoresURL[0].A2DescripcionBloqueURL = vValores[17];
            this.state.valoresURL[0].A2CodigoContinenteURL = vValores[18];
            this.state.valoresURL[0].A2DescripcionContinenteURL = vValores[19];
            this.state.valoresURL[0].A2CodigoPaisURL = vValores[20];
            this.state.valoresURL[0].A2DescripcionPaisURL = vValores[21];
            this.state.valoresURL[0].A2CodigoUbigeoURL = vValores[22];
            this.state.valoresURL[0].A2DescripcionUbigeoURL = vValores[23];
            //filtros para esta vista
            this.state.valoresURL[0].AnioURL = vValores[24];
            this.state.valoresURL[0].MesInicialURL = vValores[25];
            this.state.valoresURL[0].MesFinalURL = vValores[26];
            this.state.valoresURL[0].CodigoPartidaURL = vValores[27];
            this.state.valoresURL[0].DescripcionPartidaURL = vValores[28];
            this.state.valoresURL[0].CodigoUbigeoURL = vValores[29];
            this.state.valoresURL[0].DescripcionUbigeoURL = vValores[30];

        }
    }


    fnDevolver() {
        let vA1AnioInicial = this.state.valoresURL[0].A1AnioInicialURL;
        let vA1AnioFinal = this.state.valoresURL[0].A1AnioFinalURL;
        let vA1CodigoPartida = this.state.valoresURL[0].A1CodigoPartidaURL;
        let vA1DescripcionPartida = this.state.valoresURL[0].A1DescripcionPartidaURL;
        let vA1CodigoPais = this.state.valoresURL[0].A1CodigoPaisURL;
        let vA1DescripcionPais = this.state.valoresURL[0].A1DescripcionPaisURL;
        let vA1CodigoContinente = this.state.valoresURL[0].A1CodigoContinenteURL;
        let vA1DescripcionContinente = this.state.valoresURL[0].A1DescripcionContinenteURL;
        let vA1CodigoBloque = this.state.valoresURL[0].A1CodigoBloqueURL;
        let vA1DescripcionBloque = this.state.valoresURL[0].A1DescripcionBloqueURL;
        let vA1CodigoUbigeo = this.state.valoresURL[0].A1CodigoUbigeoURL;
        let vA1DescripcionUbigeo = this.state.valoresURL[0].A1DescripcionUbigeoURL;
        //filtros de esta vista
        let vA2AnioInicial = this.state.valoresURL[0].A2AnioInicialURL;
        let vA2AnioFinal = this.state.valoresURL[0].A2AnioFinalURL;
        let vA2CodigoPartida = this.state.valoresURL[0].A2CodigoPartidaURL;
        let vA2DescripcionPartida = this.state.valoresURL[0].A2DescripcionPartidaURL;
        let vA2CodigoPais = this.state.valoresURL[0].A2CodigoPaisURL;
        let vA2DescripcionPais = this.state.valoresURL[0].A2DescripcionPaisURL;
        let vA2CodigoContinente = this.state.valoresURL[0].A2CodigoContinenteURL;
        let vA2DescripcionContinente = this.state.valoresURL[0].A2DescripcionContinenteURL;
        let vA2CodigoBloque = this.state.valoresURL[0].A2CodigoBloqueURL;
        let vA2DescripcionBloque = this.state.valoresURL[0].A2DescripcionBloqueURL;
        let vA2CodigoUbigeo = this.state.valoresURL[0].A2CodigoUbigeoURL;
        let vA2DescripcionUbigeo = this.state.valoresURL[0].A2DescripcionUbigeoURL;
        //filtros para la siguiente vista
        let vAnio = this.state.dAnio;
        let vMesInicial = this.state.dMesInicial;
        let vMesFinal = this.state.dMesFinal;
        let vCodigoPartida = this.state.dCodigoPartida;
        let vDescripcionPartida = this.state.dDescripcionPartida;
        let vCodigoUbigeo = this.state.dCodigoUbigeo;
        let vDescripcionUbigeo = this.state.dDescripcionUbigeo;

        var vSeparador = SEPARADOR;
        var vTrama = "";

        vTrama = vTrama +
            //
            vA1AnioInicial + vSeparador +
            vA1AnioFinal + vSeparador +
            vA1CodigoPartida + vSeparador +
            vA1DescripcionPartida + vSeparador +
            vA1CodigoPais + vSeparador +
            vA1DescripcionPais + vSeparador +
            vA1CodigoContinente + vSeparador +
            vA1DescripcionContinente + vSeparador +
            vA1CodigoBloque + vSeparador +
            vA1DescripcionBloque + vSeparador +
            vA1CodigoUbigeo + vSeparador +
            vA1DescripcionUbigeo + vSeparador +
            //
            vA2AnioInicial + vSeparador +
            vA2AnioFinal + vSeparador +
            vA2CodigoPartida + vSeparador +
            vA2DescripcionPartida + vSeparador +
            vA2CodigoPais + vSeparador +
            vA2DescripcionPais + vSeparador +
            vA2CodigoContinente + vSeparador +
            vA2DescripcionContinente + vSeparador +
            vA2CodigoBloque + vSeparador +
            vA2DescripcionBloque + vSeparador +
            vA2CodigoUbigeo + vSeparador +
            vA2DescripcionUbigeo + vSeparador +
            //
            vAnio + vSeparador +
            vMesInicial + vSeparador +
            vMesFinal + vSeparador +
            vCodigoPartida + vSeparador +
            vDescripcionPartida + vSeparador +
            vCodigoUbigeo + vSeparador +
            vDescripcionUbigeo;

        return encodeURIComponent(vTrama);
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
            datosAuditoria.CODIGO_SUBPAGINA = "EXP_EJE_EXPLORACION_PARTIDA_PAIS";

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
            // ReactGA.initialize(CodigoGoogleAnalytics);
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

        const url = `${API_URL}Exportaciones/ExportacionesExploracionPartidaPaisListar`;

        let vCodigoPartida = this.state.valoresURL[0].CodigoPartidaURL;
        let vDescripcionPartida = this.state.valoresURL[0].DescripcionPartidaURL;
        let vCodigoUbigeo = this.state.valoresURL[0].CodigoUbigeoURL;
        let vDescripcionUbigeo = this.state.valoresURL[0].DescripcionUbigeoURL;
        let vAnio = this.state.valoresURL[0].AnioURL;
        let vMesInicial = this.state.valoresURL[0].MesInicialURL;
        let vMesFinal = this.state.valoresURL[0].MesFinalURL;
        let vExportacionExcel = "N";

        if (tipo == "C") {
            this.setState({ ValorOpcion: MOSTRAR_REGISTROS_DEF });
            vAnio = document.getElementById("FPB_anioinicio").value;
            vMesInicial = document.getElementById("FPB_mesinicio").value;
            vMesFinal = document.getElementById("FPB_mesfin").value;
            vCodigoUbigeo = document.getElementById("REG_departamento").value;
            vDescripcionUbigeo = $("#REG_departamento").find('option:selected').text();
        }

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                Partida: vCodigoPartida,
                CodigoUbigeo: vCodigoUbigeo,
                Anio1Consulta: vAnio,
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

                this.setState({ dCodigoPartida: vCodigoPartida });
                this.setState({ dDescripcionPartida: vDescripcionPartida });
                this.setState({ dCodigoUbigeo: vCodigoUbigeo });
                this.setState({ dDescripcionUbigeo: vDescripcionUbigeo });
                this.setState({ dAnio: vAnio });
                this.setState({ dMesInicial: vMesInicial });
                this.setState({ dMesFinal: vMesFinal });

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
        this.setState({ Lista: this.state.ListaParcial });
    }


    fnDevolverSearch(pCodigoPais, pPais) {
        let vA1AnioInicial = this.state.valoresURL[0].A1AnioInicialURL;
        let vA1AnioFinal = this.state.valoresURL[0].A1AnioFinalURL;
        let vA1CodigoPartida = this.state.valoresURL[0].A1CodigoPartidaURL;
        let vA1DescripcionPartida = this.state.valoresURL[0].A1DescripcionPartidaURL;
        let vA1CodigoPais = this.state.valoresURL[0].A1CodigoPaisURL;
        let vA1DescripcionPais = this.state.valoresURL[0].A1DescripcionPaisURL;
        let vA1CodigoContinente = this.state.valoresURL[0].A1CodigoContinenteURL;
        let vA1DescripcionContinente = this.state.valoresURL[0].A1DescripcionContinenteURL;
        let vA1CodigoBloque = this.state.valoresURL[0].A1CodigoBloqueURL;
        let vA1DescripcionBloque = this.state.valoresURL[0].A1DescripcionBloqueURL;
        let vA1CodigoUbigeo = this.state.valoresURL[0].A1CodigoUbigeoURL;
        let vA1DescripcionUbigeo = this.state.valoresURL[0].A1DescripcionUbigeoURL;
        //            
        let vA2AnioInicial = this.state.valoresURL[0].A2AnioInicialURL;
        let vA2AnioFinal = this.state.valoresURL[0].A2AnioFinalURL;
        let vA2CodigoPartida = this.state.valoresURL[0].A2CodigoPartidaURL;
        let vA2DescripcionPartida = this.state.valoresURL[0].A2DescripcionPartidaURL;
        let vA2CodigoPais = this.state.valoresURL[0].A2CodigoPaisURL;
        let vA2DescripcionPais = this.state.valoresURL[0].A2DescripcionPaisURL;
        let vA2CodigoContinente = this.state.valoresURL[0].A2CodigoContinenteURL;
        let vA2DescripcionContinente = this.state.valoresURL[0].A2DescripcionContinenteURL;
        let vA2CodigoBloque = this.state.valoresURL[0].A2CodigoBloqueURL;
        let vA2DescripcionBloque = this.state.valoresURL[0].A2DescripcionBloqueURL;
        let vA2CodigoUbigeo = this.state.valoresURL[0].A2CodigoUbigeoURL;
        let vA2DescripcionUbigeo = this.state.valoresURL[0].A2DescripcionUbigeoURL;
        //filtros de esta vista
        let vA3Anio = this.state.dAnio;
        let vA3MesInicial = this.state.dMesInicial;
        let vA3MesFinal = this.state.dMesFinal;
        let vA3CodigoPartida = this.state.dCodigoPartida;
        let vA3DescripcionPartida = this.state.dDescripcionPartida;
        let vA3CodigoUbigeo = this.state.dCodigoUbigeo;
        let vA3DescripcionUbigeo = this.state.dDescripcionUbigeo;
        //datos de la siguiente vista
        let vAnio = vA3Anio;
        let vMesInicial = vA3MesInicial;
        let vMesFinal = vA3MesFinal;
        let vCodigoPartida = vA3CodigoPartida;
        let vDescripcionPartida = vA3DescripcionPartida;
        let vCodigoUbigeo = vA3CodigoUbigeo;
        let vDescripcionUbigeo = vA3DescripcionUbigeo;
        let vCodigoPais = pCodigoPais
        let vDescripcionPais = pPais;

        var vSeparador = SEPARADOR;
        var vTrama = "";

        vTrama = vTrama +
            //
            vA1AnioInicial + vSeparador +
            vA1AnioFinal + vSeparador +
            vA1CodigoPartida + vSeparador +
            vA1DescripcionPartida + vSeparador +
            vA1CodigoPais + vSeparador +
            vA1DescripcionPais + vSeparador +
            vA1CodigoContinente + vSeparador +
            vA1DescripcionContinente + vSeparador +
            vA1CodigoBloque + vSeparador +
            vA1DescripcionBloque + vSeparador +
            vA1CodigoUbigeo + vSeparador +
            vA1DescripcionUbigeo + vSeparador +
            //
            vA2AnioInicial + vSeparador +
            vA2AnioFinal + vSeparador +
            vA2CodigoPartida + vSeparador +
            vA2DescripcionPartida + vSeparador +
            vA2CodigoPais + vSeparador +
            vA2DescripcionPais + vSeparador +
            vA2CodigoContinente + vSeparador +
            vA2DescripcionContinente + vSeparador +
            vA2CodigoBloque + vSeparador +
            vA2DescripcionBloque + vSeparador +
            vA2CodigoUbigeo + vSeparador +
            vA2DescripcionUbigeo + vSeparador +
            //
            vA3Anio + vSeparador +
            vA3MesInicial + vSeparador +
            vA3MesFinal + vSeparador +
            vA3CodigoPartida + vSeparador +
            vA3DescripcionPartida + vSeparador +
            vA3CodigoUbigeo + vSeparador +
            vA3DescripcionUbigeo + vSeparador +
            //
            vAnio + vSeparador +
            vMesInicial + vSeparador +
            vMesFinal + vSeparador +
            vCodigoPartida + vSeparador +
            vDescripcionPartida + vSeparador +
            vCodigoUbigeo + vSeparador +
            vDescripcionUbigeo + vSeparador +
            vCodigoPais + vSeparador +
            vDescripcionPais;

        return encodeURIComponent(vTrama);
    }


    fnDevolverSearch02() {

        let vA1AnioInicial = this.state.valoresURL[0].A1AnioInicialURL;
        let vA1AnioFinal = this.state.valoresURL[0].A1AnioFinalURL;
        let vA1CodigoPartida = this.state.valoresURL[0].A1CodigoPartidaURL;
        let vA1DescripcionPartida = this.state.valoresURL[0].A1DescripcionPartidaURL;
        let vA1CodigoPais = this.state.valoresURL[0].A1CodigoPaisURL;
        let vA1DescripcionPais = this.state.valoresURL[0].A1DescripcionPaisURL;
        let vA1CodigoContinente = this.state.valoresURL[0].A1CodigoContinenteURL;
        let vA1DescripcionContinente = this.state.valoresURL[0].A1DescripcionContinenteURL;
        let vA1CodigoBloque = this.state.valoresURL[0].A1CodigoBloqueURL;
        let vA1DescripcionBloque = this.state.valoresURL[0].A1DescripcionBloqueURL;
        let vA1CodigoUbigeo = this.state.valoresURL[0].A1CodigoUbigeoURL;
        let vA1DescripcionUbigeo = this.state.valoresURL[0].A1DescripcionUbigeoURL;
        //            
        let vA2AnioInicial = this.state.valoresURL[0].A2AnioInicialURL;
        let vA2AnioFinal = this.state.valoresURL[0].A2AnioFinalURL;
        let vA2CodigoPartida = this.state.valoresURL[0].A2CodigoPartidaURL;
        let vA2DescripcionPartida = this.state.valoresURL[0].A2DescripcionPartidaURL;
        let vA2CodigoPais = this.state.valoresURL[0].A2CodigoPaisURL;
        let vA2DescripcionPais = this.state.valoresURL[0].A2DescripcionPaisURL;
        let vA2CodigoContinente = this.state.valoresURL[0].A2CodigoContinenteURL;
        let vA2DescripcionContinente = this.state.valoresURL[0].A2DescripcionContinenteURL;
        let vA2CodigoBloque = this.state.valoresURL[0].A2CodigoBloqueURL;
        let vA2DescripcionBloque = this.state.valoresURL[0].A2DescripcionBloqueURL;
        let vA2CodigoUbigeo = this.state.valoresURL[0].A2CodigoUbigeoURL;
        let vA2DescripcionUbigeo = this.state.valoresURL[0].A2DescripcionUbigeoURL;

        var vSeparador = SEPARADOR;
        var vTrama = "";

        vTrama = vTrama +
            //
            vA1AnioInicial + vSeparador +
            vA1AnioFinal + vSeparador +
            vA1CodigoPartida + vSeparador +
            vA1DescripcionPartida + vSeparador +
            vA1CodigoPais + vSeparador +
            vA1DescripcionPais + vSeparador +
            vA1CodigoContinente + vSeparador +
            vA1DescripcionContinente + vSeparador +
            vA1CodigoBloque + vSeparador +
            vA1DescripcionBloque + vSeparador +
            vA1CodigoUbigeo + vSeparador +
            vA1DescripcionUbigeo + vSeparador +
            //
            vA2AnioInicial + vSeparador +
            vA2AnioFinal + vSeparador +
            vA2CodigoPartida + vSeparador +
            vA2DescripcionPartida + vSeparador +
            vA2CodigoPais + vSeparador +
            vA2DescripcionPais + vSeparador +
            vA2CodigoContinente + vSeparador +
            vA2DescripcionContinente + vSeparador +
            vA2CodigoBloque + vSeparador +
            vA2DescripcionBloque + vSeparador +
            vA2CodigoUbigeo + vSeparador +
            vA2DescripcionUbigeo;

        return encodeURIComponent(vTrama);
    }


    sortBy(e) {
        var aaa = this.state.col1;
        var lonaaa = aaa.length;
        var orden = aaa.substr(-1, lonaaa)
        var sResultado = "";
        if (orden == "▲") {
            this.state.col1 = aaa.substr(0, lonaaa - 1) + "▼";
            sResultado = this.state.resultado.sort(this.sortDesc(e))
        }

        if (orden == "▼") {
            this.state.col1 = aaa.substr(0, lonaaa - 1) + "▲";
            sResultado = this.state.resultado.sort(this.sortAsc(e))
        }
        this.setState({ resultado: sResultado });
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

        const url = `${API_URL}Exportaciones/ExportacionesExploracionPartidaPaisListarExcel`;

        var vPartida = this.state.dCodigoPartida;
        var vCodigoUbigeo = this.state.dCodigoUbigeo;
        var vAnioInicial = this.state.dAnio;
        var vMesInicial = this.state.dMesInicial;
        var vMesFinal = this.state.dMesFinal;
        var vExportacionExcel = "S";

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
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
                        name: 'RepPartPais',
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

    render() {

        var sPartida = this.state.dCodigoPartida;
        var sPartidaDescripcion = this.state.dDescripcionPartida;
        var sAnio = this.state.dAnio;
        var sMesInicial = this.state.dMesInicial;
        var sMesFin = this.state.sMesFinal;
        var sCodigoUbigeo = this.state.dCodigoUbigeo;
        var sUbigeo = this.state.dDescripcionUbigeo;
        var sCol3 = this.state.col3;
        var sCol5 = this.state.col5;
        var sRegistrosMostrados = this.state.dRegistrosMostrados;
        var sDatoFiltro = "";
        var sTipoDatoFiltro = "";
        var sRegresar = this.state.dRegresar;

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
                                        <li className="breadcrumb-item">Estadísticas de Exportación</li>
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

                                {/* <hr /> */}

                                {/* <div className="row">
                                    <div className="row col-sm-6">
                             
                                    </div>
                                    <div className="col-sm-6">
                                        <p className="float-sm-right"><strong>Actualizado al: {ACTUALIZADO_AL_DIA} de {FN_LETRA_CAPITAL(FN_DEVOLVER_MES_LETRAS(ACTUALIZADO_AL_MES))} {ACTUALIZADO_AL_ANIO}</strong> (No Incluye Mes en Análisis Preliminar)</p>
                                    </div>
                                </div> */}
                                <hr />

                                <div className="row">

                                    {/* <div className="row col-sm-12">
                                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                    <h3>Partida : </h3><p className="float-sm-right">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{sPartida}   |   {sPartidaDescripcion}</p>    
                                    <p className="float-sm-right">&nbsp;&nbsp;&nbsp;&nbsp;<Link to={{ pathname: "/detExploracionPartEmp", search: this.fnDevolver(`${sPartida}`,`${sPartidaDescripcion}`,`${sAnio}`,`${sMesInicial}`,`${sMesFin}`,`${sCodigoUbigeo}`,`${sUbigeo}`)}}  >Ver por Empresa </Link></p>
                                    </div>  */}

                                    {/* <div className="row col-sm-6">
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                        <h3>Partida : </h3><p className="float-sm-right">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{sPartida}   |   {sPartidaDescripcion}</p> 
                                    </div>  */}

                                    <div className="row col-sm-3">
                                        &nbsp;&nbsp;
                                        <p className="float-sm-right">&nbsp;&nbsp;&nbsp;<Link style={{ textDecoration: 'underline', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Helvetica' }} to={{ pathname: "/detEvolucionMensualPartida", search: this.fnDevolverSearch02() }}>{sRegresar}</Link></p>
                                        {/* <p className="float-sm-right">&nbsp;&nbsp;&nbsp;<a href="javascript:;" className='backPage' id="backPage" style={{ textDecoration: 'underline', fontWeight: 'bold', fontSize: '15px', fontFamily:'Helvetica' }} >{sRegresar}</a></p>                                                                                                             */}
                                    </div>

                                    <div className="row col-sm-3">
                                        <p className="float-sm-right">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<Link style={{ borderBottom: '1px solid currentColor' }} to={{ pathname: "/detEvoMenPartExploPartEmp", search: this.fnDevolver() }} >Ver por Empresa </Link></p>
                                    </div>

                                    {/* <div className="row col-sm-12">
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                        <h3>Partida : </h3><p className="float-sm-right">&nbsp;&nbsp;&nbsp;{sPartida}  </p>  &nbsp;&nbsp;&nbsp;&nbsp;
                                        <p className="float-sm-right">&nbsp;&nbsp;&nbsp;&nbsp;<Link to={{ pathname: "/detExploracionPartEmp", search: this.fnDevolver(`${sPartida}`,`${sAnio}`,`${sMesInicial}`,`${sMesFin}`,`${sCodigoUbigeo}`,`${sUbigeo}`)}}  >Ver por Empresa </Link></p>                                     
                                    </div>                             */}
                                </div>

                                <div id="div_puntonavegacion" className="estilo_navegacion">
                                    <b>Partida :</b> {sPartida}   |   {sPartidaDescripcion}
                                </div>

                                <hr />

                                <div className="form-group row" hidden={this.state.Ocultar} >
                                    <label ><span className="label-red">Seleccionar cantidad de registros</span></label>
                                    <select name="FEE_NumeroRegistros" id="FEE_NumeroRegistros" value={this.state.ValorOpcion} className="selectReg" onChange={this.fnMostrarRegistros}>
                                        {this.state.MostrarRegistros.map(registro => <option key={registro.VALOR} value={registro.VALOR}>{registro.TEXTO}</option>)}
                                    </select>
                                </div>

                                <div className="table-responsive" id="resultadoBusqueda" hidden={this.state.Ocultar}>

                                    <table className="table table-bordered">
                                        <thead>
                                            <tr key="">

                                                {/* <th scope="col" onClick={() => this.sortBy('INDICE')}><Link>{sCol1}</Link></th> */}
                                                <th scope="col">#</th>
                                                <th scope="col">Cod. País</th>
                                                {/* <th scope="col">Nombre del País</th> */}
                                                <th scope="col" onClick={() => this.sortBy3('PAIS')}><Link>{sCol3}</Link></th>
                                                <th scope="col">Peso Neto Kg.</th>
                                                {/* <th scope="col">Valor FOB USD</th> */}
                                                <th scope="col" onClick={() => this.sortBy5('FOB')}><Link>{sCol5}</Link></th>
                                                <th scope="col">VAR % {sAnio != '' ? (sAnio + "/" + (Number(sAnio) - 1)) : ""}</th>
                                            </tr>

                                        </thead>
                                        <tbody>

                                            {this.state.Lista.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    <td className="">{resu.INDICE}</td>
                                                    <td className="">{resu.CODIGO_PAIS}</td>
                                                    <td> <Link to={{ pathname: "/detEvoMenPartExploPartPaisEmp", search: this.fnDevolverSearch(`${resu.CODIGO_PAIS}`, `${resu.PAIS}`) }} >{resu.PAIS}</Link></td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.FOB, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO_VAR_FOB(resu.VALOR_FOB_VAR)}</td>
                                                </tr>
                                            )}

                                        </tbody>

                                        <tfoot>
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

