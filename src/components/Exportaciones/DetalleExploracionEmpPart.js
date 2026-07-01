import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import {
    EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL,
    FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_ANIO, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL,
    API_URL, SEPARADOR, FN_FORMATEAR_NUMERO, MOSTRAR_REGISTROS, MOSTRAR_REGISTROS_DEF, NP1ESTILOS, FN_RECUPERA_AUDITORIA, MENSAJE_ACTUALIZACION_01,
    MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03, FN_FORMATEAR_NUMERO_VAR_FOB
} from '../../Constantes';
import Filtro from '../Filtros/FiltroExportacionDetEmpExpPorEmp';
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

export default class DetalleExploracionEmpPart extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            resultado: []
            , resultadoTotales: []
            , resultadoPartidas: []
            , Lista: []
            , ListaParcial: []
            , MostrarRegistros: []
            , Ocultar: "true"
            , dRegresar: "Volver >>>"
            , dRazonSocial: ""
            , dRazonSocialFiltro: ""
            , dPalabraExactaFiltro: ""
            , dRuc: ""
            , dTelefono: ""
            , dEmail: ""
            , dWebsite: ""
            , dMesInicial: ""
            , dMesFin: ""
            , dAnio: ""
            , col3: "Descripción▲"
            , col5: "Valor FOB USD▼"
            , dRegistrosMostrados: 0
            , valoresURL: [{
                RucURL: ""
                , RazonSocialURL: ""
                , RazonSocialFiltroURL: ""
                , PalabraExactaFiltroURL: ""
                , AnioURL: ""
                , MesInicialURL: ""
                , MesFinalURL: ""
                , PartidaURL: ""
            }]
            , msgGeneralReporte: ''
            , audit: {}
        }
        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnExportaDatos = this.fnExportaDatos.bind(this);
        this.fnDevolverSearch = this.fnDevolverSearch.bind(this);

        var vURL = decodeURIComponent(this.props.location.search.substring(1));
        var vValores = vURL.split(SEPARADOR);

        if (vValores.length == 7) {
            this.state.valoresURL[0].RucURL = vValores[0];
            this.state.valoresURL[0].RazonSocialURL = vValores[1];
            this.state.valoresURL[0].RazonSocialFiltroURL = vValores[2];
            this.state.valoresURL[0].PalabraExactaFiltroURL = vValores[3];
            this.state.valoresURL[0].AnioURL = vValores[4];
            this.state.valoresURL[0].MesInicialURL = vValores[5];
            this.state.valoresURL[0].MesFinalURL = vValores[6];
        }

        this.setState({ dRuc: this.state.valoresURL[0].RucURL });
        this.setState({ dRazonSocial: this.state.valoresURL[0].RazonSocialURL });
        this.setState({ dMesInicial: this.state.valoresURL[0].MesInicialURL });
        this.setState({ dMesFin: this.state.valoresURL[0].MesFinalURL });
        this.setState({ dAnio: this.state.valoresURL[0].AnioURL });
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
            datosAuditoria.CODIGO_SUBPAGINA = "EXP_EJE_EXPLORACION_EMPRESA_PART";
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

    fnDevolverSearch(pPartida, pPartidaDescripcion, pRuc, pRazonSocialFiltro, pPalabraExactaFiltro) {
        var vAnio = document.getElementById("FPB_anioinicio").value;
        var vMesInicial = document.getElementById("FPB_mesinicio").value;
        var vMesFin = document.getElementById("FPB_mesfin").value;
        let url = "/detExploracionEmpPart";

        var vSeparador = SEPARADOR;
        var vTrama = "";
        vTrama = vTrama +
            pPartida + vSeparador +
            pPartidaDescripcion + vSeparador +
            pRuc + vSeparador +
            pRazonSocialFiltro + vSeparador +
            pPalabraExactaFiltro + vSeparador +
            vAnio + vSeparador +
            vMesInicial + vSeparador +
            vMesFin + vSeparador +
            url;

        return encodeURIComponent(vTrama);
    }


    fnDevolver(pRuc, pRazonSocial, pRazonSocialFiltro, pPalabraExactaFiltro, pAnio, pMesInicial, pMesfin) {
        var vSeparador = SEPARADOR;
        var vTrama = "";
        vTrama = vTrama +
            pRuc + vSeparador +
            pRazonSocial + vSeparador +
            pRazonSocialFiltro + vSeparador +
            pPalabraExactaFiltro + vSeparador +
            pAnio + vSeparador +
            pMesInicial + vSeparador +
            pMesfin;

        return encodeURIComponent(vTrama);
    }


    // fnDevolverSearch(pEmpresaRUC, pPartida, pFechaEmbarque) {
    //     var vSeparador = SEPARADOR;
    //     var vDescripcionProducto0 = document.getElementById("FPB_descripcionproducto0").value;
    //     var vCondicionProducto1 = document.getElementById("FPB_condicion1").value;
    //     var vDescripcionProducto1 = document.getElementById("FPB_descripcionproducto1").value;
    //     var vCondicionProducto2 = document.getElementById("FPB_condicion2").value;
    //     var vDescripcionProducto2 = document.getElementById("FPB_descripcionproducto2").value;
    //     var vPalabraExacta = (document.getElementById("FPB_palabraexacta").checked == true ? "S" : "N");
    //     var vAnioInicial = document.getElementById("FPB_anioinicio").value;
    //     var vMesInicial = document.getElementById("FPB_mesinicio").value;
    //     var vMesFinal = document.getElementById("FPB_mesfin").value;
    //     var vTrama = "";
    //     if (pEmpresaRUC != "") {
    //         vTrama = pEmpresaRUC + vSeparador;
    //     } else if (pPartida != "") {
    //         vTrama = pPartida + vSeparador;
    //     }
    //     vTrama = vTrama +
    //         vAnioInicial + vSeparador +
    //         vMesInicial + vSeparador +
    //         vMesFinal + vSeparador +
    //         vDescripcionProducto0 + vSeparador +
    //         vCondicionProducto1 + vSeparador +
    //         vDescripcionProducto1 + vSeparador +
    //         vCondicionProducto2 + vSeparador +
    //         vDescripcionProducto2 + vSeparador +
    //         vPalabraExacta;

    //     return encodeURIComponent(vTrama);
    // }


    fnConsultarFiltros = (pPaginacion, tipo, params) => {
        if (params != 'init')
            fnRegistrarAuditoriaConsulta(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_BUSCAR, this.state.paramsUrl);

        this.state.Lista = [];
        this.state.ListaParcial = [];

        const url = `${API_URL}Exportaciones/ExportacionesDatosPartidasLeer`;
        var vNumeroDocumento = this.state.valoresURL[0].RucURL; //"20340584237";
        var vAnioInicial = this.state.valoresURL[0].AnioURL; //"2019";
        var vMesInicial = this.state.valoresURL[0].MesInicialURL; //"01";
        var vMesFinal = this.state.valoresURL[0].MesFinalURL;  //"01";

        var vRazonSocialFiltro = this.state.valoresURL[0].RazonSocialFiltroURL;
        var vPalabraExactaFiltro = this.state.valoresURL[0].PalabraExactaFiltroURL;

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
                Anio1Consulta: vAnioInicial,
                Mes1Consulta: vMesInicial,
                Mes2Consulta: vMesFinal
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {
                this.setState({
                    resultado: datos.data.vResult
                    , resultadoPartidas: datos.data.vResultPartidas
                    , resultadoTotales: datos.data.vResultTotales
                });

                this.setState({ dRazonSocial: this.state.resultado[0].RAZONSOCIAL });
                this.setState({ dRuc: this.state.resultado[0].RUC });
                this.setState({ dTelefono: this.state.resultado[0].TELEFONO });
                this.setState({ dEmail: this.state.resultado[0].EMAIL });
                this.setState({ dWebsite: this.state.resultado[0].WEBSITE });
                this.setState({ dAnio: vAnioInicial });
                this.setState({ dMesInicial: vMesInicial });
                this.setState({ dMesFin: vMesFinal });

                this.setState({ dRazonSocialFiltro: vRazonSocialFiltro });
                this.setState({ dPalabraExactaFiltro: vPalabraExactaFiltro });

                if (this.state.resultadoPartidas.length > 0) {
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
                        var sRes = this.state.resultadoPartidas[i];
                        vPESONETO = parseFloat(vPESONETO) + this.state.resultadoPartidas[i].PESONETO;
                        vFOB = parseFloat(vFOB) + this.state.resultadoPartidas[i].FOB;
                        if (this.state.resultado[i].VALOR_FOB_VAR != 9999.99) {
                            vValorFob = parseFloat(vValorFob) + this.state.resultado[i].VALOR_FOB_VAR;
                        }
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
                var sRes = this.state.resultadoPartidas[i];
                vPESONETO = parseFloat(vPESONETO) + this.state.resultadoPartidas[i].PESONETO;
                vFOB = parseFloat(vFOB) + this.state.resultadoPartidas[i].FOB;
                if (this.state.resultado[i].VALOR_FOB_VAR != 9999.99) {
                    vValorFob = parseFloat(vValorFob) + this.state.resultado[i].VALOR_FOB_VAR;
                }
                this.state.ListaParcial.push(sRes);
            }
        }

        if (sCantidadRegistros < sTotalRegistros) {
            this.setState({ dRegistrosMostrados: sCantidadRegistros });

            for (let i = 0; i < sCantidadRegistros; i++) {
                var sRes = this.state.resultadoPartidas[i];
                vPESONETO = parseFloat(vPESONETO) + this.state.resultadoPartidas[i].PESONETO;
                vFOB = parseFloat(vFOB) + this.state.resultadoPartidas[i].FOB;
                if (this.state.resultado[i].VALOR_FOB_VAR != 9999.99) {
                    vValorFob = parseFloat(vValorFob) + this.state.resultado[i].VALOR_FOB_VAR;
                }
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

        const url = `${API_URL}Exportaciones/ExportacionesDatosPartidasLeerExcel`;

        var vNumeroDocumento = this.state.valoresURL[0].RucURL; //"20340584237";
        var vAnioInicial = document.getElementById("FPB_anioinicio").value; //"2019";
        var vMesInicial = document.getElementById("FPB_mesinicio").value; //"01";
        var vMesFinal = document.getElementById("FPB_mesfin").value; //"12";

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                NumeroDocumento: vNumeroDocumento,
                Anio1Consulta: vAnioInicial,
                Mes1Consulta: vMesInicial,
                Mes2Consulta: vMesFinal
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {

                let data = datos.data.vResult;

                try {
                    json2excel({
                        data,
                        name: 'RepEmpPart',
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

    fnDevolverSearch02(pFiltroRazonSocial, pFiltroPalabraExacta) {
        var vSeparador = SEPARADOR;
        var vTrama = "";
        vTrama = vTrama +

            pFiltroRazonSocial + vSeparador +
            pFiltroPalabraExacta;

        return encodeURIComponent(vTrama);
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
    chageAnio = (data) => {
        this.setState({
            dAnio: data
        });
    }

    render() {

        var sCol3 = this.state.col3;
        var sCol5 = this.state.col5;
        var sRegistrosMostrados = this.state.dRegistrosMostrados;
        var sRazonSocial = this.state.dRazonSocial;
        var sRuc = this.state.dRuc;
        var sMesInicial = this.state.dMesInicial;
        var sMesFin = this.state.dMesFin;
        var sAnio = this.state.dAnio;
        var sRazonSocialFiltro = this.state.dRazonSocialFiltro;
        var sPalabraExactaFiltro = this.state.dPalabraExactaFiltro;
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
                                    <h1 className="m-0 text-dark">Exploración por Empresas</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Estadísticas de Exportación</li>
                                        <li className="breadcrumb-item active">Exploración por empresa</li>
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
                            <Filtro ValoresURL={this.state.valoresURL[0]} chageAnio={this.chageAnio} />

                            <form>

                                <div className="form-group text-center mt-4">
                                    <button type="button" className="btn btn-danger" id="FPB_consultar" onClick={() => this.fnConsultarFiltros(1, "C")} ><i className="fas fa-search"></i> Consultar</button>
                                    &nbsp;<button type="button" hidden={this.state.Ocultar} className="btn btn-success" onClick={this.fnExportaDatos}><i className="fas fa-download"></i> Exportar a Excel</button>
                                </div>

                                <hr />

                                <div className="row">
                                    {/* <div className="row col-sm-5">
                                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                    <h3>Empresa : </h3><p className="float-sm-right">&nbsp;&nbsp;&nbsp;&nbsp;{sRazonSocial} (RUC: {sRuc} )</p> 
                                    </div>   

                                    <div className="row col-sm-7">
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;                             
                                        <h3>Ubigeo : </h3><p className="float-sm-right">&nbsp;&nbsp;&nbsp;&nbsp;Todos los departamentos&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<Link style={{ borderBottom: '1px solid currentColor' }} to={{ pathname: "/detExploracionEmpPais", search: this.fnDevolver(`${sRuc}`,`${sRazonSocial}`,`${sRazonSocialFiltro}`,`${sPalabraExactaFiltro}`,`${sAnio}`,`${sMesInicial}`,`${sMesFin}`)  }}  >Ver por país</Link></p>                                                                    
                                    </div>  */}

                                    <div className="row col-sm-3">
                                        &nbsp;&nbsp;
                                        <p className="float-sm-right">&nbsp;&nbsp;&nbsp;<Link style={{ textDecoration: 'underline', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Helvetica' }} to={{ pathname: "/expExploracionPorEmpresas", search: this.fnDevolverSearch02(`${sRazonSocialFiltro}`, `${sPalabraExactaFiltro}`) }}>{sRegresar}</Link></p>
                                    </div>

                                    <div className="row col-sm-3">
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                        <p className="float-sm-right">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<Link style={{ borderBottom: '1px solid currentColor' }} to={{ pathname: "/detExploracionEmpPais", search: this.fnDevolver(`${sRuc}`, `${sRazonSocial}`, `${sRazonSocialFiltro}`, `${sPalabraExactaFiltro}`, `${sAnio}`, `${sMesInicial}`, `${sMesFin}`) }}  >Ver por país</Link></p>
                                    </div>

                                </div>

                                <div id="div_puntonavegacion" className="estilo_navegacion">
                                    <b>Empresa :</b> {sRazonSocial} (RUC: {sRuc} )&nbsp;&nbsp;<b>Ubigeo :</b> Todos los departamentos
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
                                                    {/* <td className="">{resu.PARTIDA}</td> */}
                                                    <td> <Link to={{ pathname: "/detExploracionEmpPartPais", search: this.fnDevolverSearch(`${resu.PARTIDA}`, `${resu.DESCRIPCION}`, `${sRuc}`, `${sRazonSocialFiltro}`, `${sPalabraExactaFiltro}`) }}  >{resu.PARTIDA}</Link></td>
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
                                                    {/* <td className=""></td> */}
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

