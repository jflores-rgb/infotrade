import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_ANIO, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, API_URL, SEPARADOR, FN_FORMATEAR_NUMERO, MOSTRAR_REGISTROS, MOSTRAR_REGISTROS_DEF, NP1ESTILOS, FN_RECUPERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03, FN_FORMATEAR_NUMERO_VAR_FOB } from '../../Constantes';
import Filtro from '../Filtros/FiltroExpExploracionPaisEmpPart';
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

export default class DetalleEvoPartRankPaisExploPaisEmpPart extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            resultado: []
            , resultadoTotales: []
            , Lista: []
            , ListaParcial: []
            , MostrarRegistros: []
            , Ocultar: "true"
            , dRegresar: "Volver >>>"
            , dRuc: ""
            , dRazonSocial: ""
            , dCodigoPais: ""
            , dDescripcionPais: ""
            , dCodigoUbigeo: ""
            , dDescripcionUbigeo: ""
            , dDatoFiltro: ""
            , dTipoDatoFiltro: ""
            , dMesInicial: ""
            , dMesFin: ""
            , dAnio: ""
            , col3: "Descripción Partida▲"
            , col5: "Valor FOB USD▼"
            , dRegistrosMostrados: 0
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
                //
                , A2AnioURL: ""
                , A2MesInicialURL: ""
                , A2MesFinURL: ""
                , A2CodigoGrupoURL: ""
                , A2DescripcionGrupoURL: ""
                , A2CodigoSectorURL: ""
                , A2DescripcionSectorURL: ""
                , A2CodigoSectorPPURL: ""
                , A2DescripcionSectorPPURL: ""
                , A2CodigoPartidaURL: ""
                , A2DescripcionPartidaURL: ""
                , A2RucURL: ""
                , A2RazonSocialURL: ""
                , A2CodigoBloqueURL: ""
                , A2DescripcionBloqueURL: ""
                , A2FobURL: ""
                , A2CodigoUbigeoURL: ""
                , A2DescripcionUbigeoURL: ""
                , A2CodigoPaisURL: ""
                , A2DescripcionPaisURL: ""
                //
                , AnioURL: ""
                , MesInicialURL: ""
                , MesFinalURL: ""
                , RucURL: ""
                , RazonSocialURL: ""
                , CodigoUbigeoURL: ""
                , DescripcionUbigeoURL: ""
                , CodigoPaisURL: ""
                , DescripcionPaisURL: ""
            }]
            , msgGeneralReporte: ''
            , audit: {}
        }
        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnExportaDatos = this.fnExportaDatos.bind(this);
        this.fnDevolverSearch = this.fnDevolverSearch.bind(this);

        var vURL = decodeURIComponent(this.props.location.search.substring(1));
        var vValores = vURL.split(SEPARADOR);

        if (vValores.length == 36) {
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

            //
            this.state.valoresURL[0].A2AnioURL = vValores[9];
            this.state.valoresURL[0].A2MesInicialURL = vValores[10];
            this.state.valoresURL[0].A2MesFinURL = vValores[11];
            this.state.valoresURL[0].A2CodigoGrupoURL = vValores[12];
            this.state.valoresURL[0].A2DescripcionGrupoURL = vValores[13];
            this.state.valoresURL[0].A2CodigoSectorURL = vValores[14];
            this.state.valoresURL[0].A2DescripcionSectorURL = vValores[15];
            this.state.valoresURL[0].A2CodigoSectorPPURL = vValores[16];
            this.state.valoresURL[0].A2DescripcionSectorPPURL = vValores[17];
            this.state.valoresURL[0].A2CodigoPartidaURL = vValores[18];
            this.state.valoresURL[0].A2DescripcionPartidaURL = vValores[19];
            this.state.valoresURL[0].A2RucURL = vValores[20];
            this.state.valoresURL[0].A2RazonSocialURL = vValores[21];
            this.state.valoresURL[0].A2CodigoBloqueURL = vValores[22];
            this.state.valoresURL[0].A2DescripcionBloqueURL = vValores[23];
            this.state.valoresURL[0].A2FobURL = vValores[24];
            this.state.valoresURL[0].A2CodigoUbigeoURL = vValores[25];
            this.state.valoresURL[0].A2DescripcionUbigeoURL = vValores[26];

            //  CodigoPaisConsulta: vCodigoPais,
            this.state.valoresURL[0].AnioURL = vValores[27];
            this.state.valoresURL[0].MesInicialURL = vValores[28];
            this.state.valoresURL[0].MesFinalURL = vValores[29];
            this.state.valoresURL[0].RucURL = vValores[30];
            this.state.valoresURL[0].RazonSocialURL = vValores[31];
            this.state.valoresURL[0].CodigoUbigeoURL = vValores[32];
            this.state.valoresURL[0].DescripcionUbigeoURL = vValores[33];
            this.state.valoresURL[0].CodigoPaisURL = vValores[34];
            this.state.valoresURL[0].DescripcionPaisURL = vValores[35];

        }
    }

    fnDevolver(pRuc, pRazonSocial, pAnio, pMesInicial, pMesfin) {
        var vSeparador = SEPARADOR;
        var vTrama = "";
        vTrama = vTrama +
            pRuc + vSeparador +
            pRazonSocial + vSeparador +
            pAnio + vSeparador +
            pMesInicial + vSeparador +
            pMesfin;

        return encodeURIComponent(vTrama);
    }

    fnDevolverSearch02(pCodigoPais, pPais, pCodigoUbigeo, pUbigeo, pDatoFiltro, pTipoDatoFiltro, pAnio, pMesInicial, pMesFin) {
        let vA1AnioInicial = this.state.valoresURL[0].A1AnioInicialURL;
        let vA1AnioFinal = this.state.valoresURL[0].A1AnioFinalURL;
        let vA1CodigoPartida = this.state.valoresURL[0].A1CodigoPartidaURL;
        let vA1DescripcionPartida = this.state.valoresURL[0].A1DescripcionPartidaURL;
        let vA1CodigoBloque = this.state.valoresURL[0].A1CodigoBloqueURL;
        let vA1CodigoContinente = this.state.valoresURL[0].A1CodigoContinenteURL;
        let vA1CodigoPais = this.state.valoresURL[0].A1CodigoPaisURL;
        let vA1DescripcionPais = this.state.valoresURL[0].A1DescripcionPaisURL;
        let vA1CodigoUbigeo = this.state.valoresURL[0].A1CodigoUbigeoURL;

        let vAnio = this.state.valoresURL[0].A2AnioURL;
        let vMesInicial = this.state.valoresURL[0].A2MesInicialURL;
        let vMesFinal = this.state.valoresURL[0].A2MesFinURL;
        let vCodigoGrupo = this.state.valoresURL[0].A2CodigoGrupoURL;
        let vDescripcionGrupo = this.state.valoresURL[0].A2DescripcionGrupoURL;
        let vCodigoSector = this.state.valoresURL[0].A2CodigoSectorURL;
        let vDescripcionSector = this.state.valoresURL[0].A2DescripcionSectorURL;
        let vCodigoSectorPP = this.state.valoresURL[0].A2CodigoSectorPPURL;
        let vDescripcionSectorPP = this.state.valoresURL[0].A2DescripcionSectorPPURL;
        let vCodigoPartida = this.state.valoresURL[0].A2CodigoPartidaURL;
        let vDescripcionPartida = this.state.valoresURL[0].A2DescripcionPartidaURL;
        let vNumeroDocumento = this.state.valoresURL[0].A2RucURL;
        let vRazonSocial = this.state.valoresURL[0].A2RazonSocialURL;
        let vCodigoBloque = this.state.valoresURL[0].A2CodigoBloqueURL;
        let vDescripcionBloque = this.state.valoresURL[0].A2DescripcionBloqueURL;
        let vFOB = this.state.valoresURL[0].A2FobURL;
        let vCodigoUbigeo = this.state.valoresURL[0].A2CodigoUbigeoURL;
        let vDescripcionUbigeo = this.state.valoresURL[0].A2DescripcionUbigeoURL;

        var vSeparador = SEPARADOR;
        var vTrama = "";

        /*vTrama = vTrama +
        pCodigoPais + vSeparador +
        pPais + vSeparador +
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
            vA1AnioInicial + vSeparador +
            vA1AnioFinal + vSeparador +
            vA1CodigoPartida + vSeparador +
            vA1DescripcionPartida + vSeparador +
            vA1CodigoBloque + vSeparador +
            vA1CodigoContinente + vSeparador +
            vA1CodigoPais + vSeparador +
            vA1DescripcionPais + vSeparador +
            vA1CodigoUbigeo + vSeparador +
            //
            vAnio + vSeparador +
            vMesInicial + vSeparador +
            vMesFinal + vSeparador +
            vCodigoGrupo + vSeparador +
            vDescripcionGrupo + vSeparador +
            vCodigoSector + vSeparador +
            vDescripcionSector + vSeparador +
            vCodigoSectorPP + vSeparador +
            vDescripcionSectorPP + vSeparador +
            vCodigoPartida + vSeparador +
            vDescripcionPartida + vSeparador +
            vNumeroDocumento + vSeparador +
            vRazonSocial + vSeparador +
            vCodigoBloque + vSeparador +
            vDescripcionBloque + vSeparador +
            vFOB + vSeparador +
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
            datosAuditoria.CODIGO_SUBPAGINA = "EXP_EJE_EXPLORACION_PAIS_EMP_PART";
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

        const url = `${API_URL}Exportaciones/ExportacionesExploracionPaisEmpresaPartidaListar`;

        var vNumeroDocumento = this.state.valoresURL[0].RucURL;
        var vRazonSocial = this.state.valoresURL[0].RazonSocialURL;
        var vCodigoPais = this.state.valoresURL[0].CodigoPaisURL;
        var vDescripcionPais = this.state.valoresURL[0].DescripcionPaisURL;
        var vCodigoUbigeo = this.state.valoresURL[0].CodigoUbigeoURL
        var vAnioInicial = this.state.valoresURL[0].AnioURL;
        var vMesInicial = this.state.valoresURL[0].MesInicialURL;
        var vMesFinal = this.state.valoresURL[0].MesFinalURL;
        var vExportacionExcel = "N";

        var vDescripcionUbigeo = this.state.valoresURL[0].DescripcionUbigeoURL;
        var vDatoFiltro = this.state.valoresURL[0].DatoFiltroURL;
        var vTipoDatoFiltro = this.state.valoresURL[0].TipoDatoFiltroURL;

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
                CodigoPaisConsulta: vCodigoPais,
                NumeroDocumento: vNumeroDocumento,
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

                this.setState({ dCodigoUbigeo: vCodigoUbigeo });
                this.setState({ dDescripcionUbigeo: vDescripcionUbigeo });
                this.setState({ dCodigoPais: vCodigoPais });
                this.setState({ dDescripcionPais: vDescripcionPais });
                this.setState({ dRuc: vNumeroDocumento });
                this.setState({ dRazonSocial: vRazonSocial });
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

    fnDevolverSearch(pPartida, pPartidaDescripcion, pCodigoPais, pPais, pRuc, pRazonSocial, pCodigoUbigeo, pUbigeo, pDatoFiltro, pTipoDatoFiltro) {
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
        let vA2Anio = this.state.valoresURL[0].A2AnioURL;
        let vA2MesInicial = this.state.valoresURL[0].A2MesInicialURL;
        let vA2MesFinal = this.state.valoresURL[0].A2MesFinURL;
        let vA2CodigoGrupo = this.state.valoresURL[0].A2CodigoGrupoURL;
        let vA2DescripcionGrupo = this.state.valoresURL[0].A2DescripcionGrupoURL;
        let vA2CodigoSector = this.state.valoresURL[0].A2CodigoSectorURL;
        let vA2DescripcionSector = this.state.valoresURL[0].A2DescripcionSectorURL;
        let vA2CodigoSectorPP = this.state.valoresURL[0].A2CodigoSectorPPURL;
        let vA2DescripcionSectorPP = this.state.valoresURL[0].A2DescripcionSectorPPURL;
        let vA2CodigoPartida = this.state.valoresURL[0].A2CodigoPartidaURL;
        let vA2DescripcionPartida = this.state.valoresURL[0].A2DescripcionPartidaURL;
        let vA2NumeroDocumento = this.state.valoresURL[0].A2RucURL;
        let vA2RazonSocial = this.state.valoresURL[0].A2RazonSocialURL;
        let vA2CodigoBloque = this.state.valoresURL[0].A2CodigoBloqueURL;
        let vA2DescripcionBloque = this.state.valoresURL[0].A2DescripcionBloqueURL;
        let vA2FOB = this.state.valoresURL[0].A2FobURL;
        let vA2CodigoUbigeo = this.state.valoresURL[0].A2CodigoUbigeoURL;
        let vA2DescripcionUbigeo = this.state.valoresURL[0].A2DescripcionUbigeoURL;
        //filtros para la siguiente vista
        let vA3Anio = this.state.dAnio;
        let vA3MesInicial = this.state.dMesInicial;
        let vA3MesFinal = this.state.dMesFin;
        let vA3NumeroDocumento = this.state.dRuc;
        let vA3RazonSocial = this.state.dRazonSocial;
        let vA3CodigoUbigeo = this.state.dCodigoUbigeo;
        let vA3DescripcionUbigeo = this.state.dDescripcionUbigeo;
        let vA3CodigoPais = this.state.dCodigoPais;
        let vA3DescripcionPais = this.state.dDescripcionPais;
        //
        let vAnio = vA3Anio;
        let vMesInicial = vA3MesInicial;
        let vMesFinal = vA3MesFinal;
        let vNumeroDocumento = vA3NumeroDocumento;
        let vRazonSocial = vA3RazonSocial;
        let vCodigoUbigeo = vA3CodigoUbigeo;
        let vDescripcionUbigeo = vA3DescripcionUbigeo;
        let vCodigoPais = vA3CodigoPais;
        let vDescripcionPais = vA3DescripcionPais;
        let vCodigoPartida = pPartida;
        let vDescripcionPartida = pPartidaDescripcion;

        var vSeparador = SEPARADOR;

        var vTrama = "";

        vTrama = vTrama +
            //
            vA1AnioInicial + vSeparador +
            vA1AnioFinal + vSeparador +
            vA1CodigoPartida + vSeparador +
            vA1DescripcionPartida + vSeparador +
            vA1CodigoBloque + vSeparador +
            vA1CodigoContinente + vSeparador +
            vA1CodigoPais + vSeparador +
            vA1DescripcionPais + vSeparador +
            vA1CodigoUbigeo + vSeparador +
            //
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
            vA3Anio + vSeparador +
            vA3MesInicial + vSeparador +
            vA3MesFinal + vSeparador +
            vA3NumeroDocumento + vSeparador +
            vA3RazonSocial + vSeparador +
            vA3CodigoUbigeo + vSeparador +
            vA3DescripcionUbigeo + vSeparador +
            vA3CodigoPais + vSeparador +
            vA3DescripcionPais + vSeparador +
            //
            vAnio + vSeparador +
            vMesInicial + vSeparador +
            vMesFinal + vSeparador +
            vNumeroDocumento + vSeparador +
            vRazonSocial + vSeparador +
            vCodigoUbigeo + vSeparador +
            vDescripcionUbigeo + vSeparador +
            vCodigoPais + vSeparador +
            vDescripcionPais + vSeparador +
            vCodigoPartida + vSeparador +
            vDescripcionPartida;

        return encodeURIComponent(vTrama);
    }



    fnExportaDatos = () => {
        fnRegistrarAuditoriaGlobal(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_EXPORTAR_A_EXCEL);

        const url = `${API_URL}Exportaciones/ExportacionesExploracionPaisEmpresaPartidaListarExcel`;

        var vNumeroDocumento = this.state.valoresURL[0].RucURL;
        var vCodigoPais = this.state.valoresURL[0].CodigoPaisURL;
        var vCodigoUbigeo = this.state.valoresURL[0].CodigoUbigeoURL
        var vAnioInicial = document.getElementById("FPB_anioinicio").value;
        var vMesInicial = document.getElementById("FPB_mesinicio").value;
        var vMesFinal = document.getElementById("FPB_mesfin").value;
        var vExportacionExcel = "S";

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                CodigoPaisConsulta: vCodigoPais,
                NumeroDocumento: vNumeroDocumento,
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
                        name: 'RepPaisEmpPart',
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

    fnChangeAnioInicio = (e) => {
        this.setState({
            dAnio: e
        });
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

    render() {

        var sCol3 = this.state.col3;
        var sCol5 = this.state.col5;
        var sRegistrosMostrados = this.state.dRegistrosMostrados;
        var sCodigoPais = this.state.dCodigoPais;
        var sPais = this.state.dDescripcionPais;
        var sRuc = this.state.dRuc;
        var sRazonSocial = this.state.dRazonSocial;
        var sCodigoUbigeo = this.state.dCodigoUbigeo;
        var sUbigeo = this.state.dDescripcionUbigeo;
        var sDatoFiltro = this.state.dDatoFiltro;
        var sTipoDatoFiltro = this.state.dTipoDatoFiltro;
        var sAnio = this.state.dAnio;
        var sMesInicial = this.state.dMesInicial;
        var sMesFin = this.state.dMesFin;
        var sRegresar = this.state.dRegresar;

        let sUrlPag2 = this.state.valoresURL[0].urlPag2;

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
                                    <h1 className="m-0 text-dark">Exploración por Países</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Estadísticas de Exportación</li>
                                        <li className="breadcrumb-item active">Exploración por país</li>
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

                            <Filtro fnChangeAnioInicio={this.fnChangeAnioInicio} ValoresURL={this.state.valoresURL[0]} />

                            <form>

                                <div className="form-group text-center mt-4">
                                    <button type="button" className="btn btn-danger" id="FPB_consultar" onClick={() => this.fnConsultarFiltros(1, "C")} ><i className="fas fa-search"></i> Consultar</button>
                                    &nbsp;<button type="button" hidden={this.state.Ocultar} className="btn btn-success" onClick={this.fnExportaDatos}><i className="fas fa-download"></i> Exportar a Excel</button>
                                </div>

                                <hr />

                                <div className="row">
                                    {/* <div className="row col-sm-4">
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                        <h3>Pais : </h3><p className="float-sm-right">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;{sPais}  </p>                                           
                                    </div>   
                                    <div className="row col-sm-7">
                                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                    <h3>Empresa : </h3><p className="float-sm-right">&nbsp;&nbsp;&nbsp;&nbsp;{sRazonSocial} (RUC: {sRuc} )</p> 
                                    </div>  

                                    <div className="row col-sm-4">
                                    &nbsp;&nbsp;&nbsp;&nbsp;
                                    <h3>Ubigeo : </h3><p className="float-sm-right">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Todos los departamentos</p> 
                                    </div>                              */}
                                    <div className="row col-sm-3">
                                        &nbsp;&nbsp;
                                        <p className="float-sm-right">&nbsp;&nbsp;&nbsp;<Link style={{ textDecoration: 'underline', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Helvetica' }} to={{ pathname: "/detEvoPartRankPais", search: this.fnDevolverSearch02(`${sCodigoPais}`, `${sPais}`, `${sCodigoUbigeo}`, `${sUbigeo}`, `${sDatoFiltro}`, `${sTipoDatoFiltro}`, `${sAnio}`, `${sMesInicial}`, `${sMesFin}`) }}>{sRegresar}</Link></p>
                                    </div>

                                    {/* <div className="row col-sm-9">
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                        <h3>Pais : </h3><p className="float-sm-right">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; {sPais}  </p> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;    
                                         <h3>Empresa : </h3><p className="float-sm-right">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; {sRuc}  |  {sRazonSocial}  </p> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                        <h3>Ubigeo : </h3><p className="float-sm-right">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Todos los departamentos&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</p>                              
                                    </div>                             */}
                                </div>

                                <div id="div_puntonavegacion" className="estilo_navegacion">
                                    <b>País :</b> {sPais} ({sCodigoPais})&nbsp;&nbsp;
                                    <b>Empresa :</b> {sRazonSocial} (RUC: {sRuc} )&nbsp;&nbsp;
                                    <b>Ubigeo :</b> Todos los departamentos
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
                                                <th scope="col">Partida</th>
                                                <th scope="col" onClick={() => this.sortBy3('DESCRIPCION')}><Link>{sCol3}</Link></th>
                                                <th scope="col">Peso Neto Kg.</th>
                                                <th scope="col" onClick={() => this.sortBy5('FOB')}><Link>{sCol5}</Link></th>
                                                <th scope="col">VAR % {this.state.dAnio != '' ? (this.state.dAnio + "/" + (Number(this.state.dAnio) - 1)) : ""}</th>
                                            </tr>

                                        </thead>
                                        <tbody>

                                            {this.state.Lista.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    <td className="">{resu.INDICE}</td>
                                                    <td> <Link to={{ pathname: "/detEvoPartRankPaisExploPaisEmpPartDuaTwo", search: this.fnDevolverSearch(`${resu.PARTIDA}`, `${resu.DESCRIPCION}`, `${sCodigoPais}`, `${sPais}`, `${sRuc}`, `${sRazonSocial}`, `${sCodigoUbigeo}`, `${sUbigeo}`, `${sDatoFiltro}`, `${sTipoDatoFiltro}`) }} >{resu.PARTIDA}</Link></td>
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
                                                    <td className="table_td_text" colSpan="3">MOSTRADOS {sRegistrosMostrados} REGISTROS DE {resuTotal.TOTAL_REGISTROS} </td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTALXP_PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTALXP_FOB, 2, "N")}</td>
                                                    <td className="table_td_right2"></td>
                                                </tr>
                                            )}


                                            {this.state.resultadoTotales.map(resuTotal =>
                                                <tr key={resuTotal.INDICE}>
                                                    <td className="table_td_text" colSpan="3">TOTAL DE LOS {resuTotal.TOTAL_REGISTROS} REGISTROS</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTAL_PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTAL_FOB, 2, "N")}</td>
                                                    <td className="table_td_right2">{(resuTotal.TOTAL_FOB_VAR)}</td>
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

