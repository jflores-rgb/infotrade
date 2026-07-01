import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, API_URL, SEPARADOR, FN_FORMATEAR_NUMERO } from '../../Constantes';
import { FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_MES_F, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, ACTUALIZADO_AL_ANIO, NP1ESTILOS, FN_GENERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03 } from '../../Constantes';
import Filtrosimple from '../Filtros/FiltroPeriodoSimple';
import HeaderReportesB from '../Comunes/HeaderReportesB';
import FooterSesion from '../Comunes/FooterSesion';
import MenuLateral from '../Comunes/MenuLateral';
import TituloData from '../Comunes/TituloData';
import ParamsData from '../Comunes/Params';
import $ from "jquery";
import { BrowserRouter as Router, Link } from "react-router-dom";
import ReactHTMLTableToExcel from 'react-html-table-to-excel';
//Google Analytics
import ReactGA from 'react-ga';

//Google Analytics
var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
//ReactGA.initialize('UA-8757140-5');
// ReactGA.initialize(CodigoGoogleAnalytics);
// ReactGA.pageview(window.location.pathname);

export default class EjCuadroMensualVolumen extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            resultado: []
            , resultadototales: []
            , resultadogransector: []
            , dAnioFiltro: ""
            , dMesFiltro: ""
            , dProcesoFiltro: ""
            , Ocultar: ""
            , ExisteValores: 0
            , valoresURL: [{
                mesinicioURL: ""
                , anioinicioURL: ""
                , partidaURL: ""
                , partidadescripcionURL: ""
                , paiscodigoURL: ""
                , paisdescripcionURL: ""
                , empresacodigoURL: ""
                , empresadescripcionURL: ""
                , AnioFiltroURL: ""
                , MesFiltroURL: ""
                , ProcesoFiltroURL: ""
            }]
            , msgGeneralReporte: ''
            , audit: {}
        }
        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnDevolverSearch = this.fnDevolverSearch.bind(this);
    }

    fnConsultarFiltros = (pFlag, params) => {
        if (params != 'init')
            fnRegistrarAuditoriaConsulta(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_BUSCAR, this.state.paramsUrl);
        // pFlag "C"=consulta   "I"=inicial
        const url = `${API_URL}Exportaciones`;
        var vAnioInicial = document.getElementById("FIL_anioinicio").value;
        var vMesInicial = document.getElementById("FIL_mesinicio").value;

        if (pFlag == "I") {
            vAnioInicial = ACTUALIZADO_AL_ANIO;
            vMesInicial = ACTUALIZADO_AL_MES_F;
        }

        if (parseFloat(vAnioInicial + vMesInicial) >= parseFloat(ACTUALIZADO_AL_ANIO + ACTUALIZADO_AL_MES)) {
            // this.setState({
            //       resultado: []
            //     , resultadogransector: []
            //     , resultadototales: []
            // });
            alert("El periodo de análisis no puede ser mayor a " + ACTUALIZADO_AL_MES_F + "/" + ACTUALIZADO_AL_ANIO);
            return;
        }

        const VALORES_URL = [
            {
                anioinicioURL: vAnioInicial
                , mesinicioURL: vMesInicial
                , partidaURL: ""
                , partidadescripcionURL: ""
                , paiscodigoURL: ""
                , paisdescripcionURL: ""
                , empresacodigoURL: ""
                , empresadescripcionURL: ""
            }
        ];

        this.setState({
            valoresURL: VALORES_URL
        });

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                "TIPOCONSULTA": "EjecutivoCuadroMensualVolumen"
                , Anio1Consulta: vAnioInicial
                , Mes1Consulta: vMesInicial
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((data) => {

                this.setState({
                    resultado: data.data.vResult
                    , resultadogransector: data.data.vResultGranSector
                    , resultadototales: data.data.vResultTotales
                });

                if (this.state.resultado.length > 0) {
                    this.setState({ Ocultar: "" });
                    this.setState({ dProcesoFiltro: "EjecutivoCuadroMensualVolumen" });
                    this.setState({ dAnioFiltro: vAnioInicial });
                    this.setState({ dMesFiltro: vMesInicial });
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

    fnDevolverSearch(pSector, pMes, pAnio, pSectorDescripcion, pProcesoFiltro, pAnioFiltro, pMesFiltro) {
        var vSeparador = SEPARADOR;
        var vTrama = "";
        vTrama = vTrama +
            pSector + vSeparador +
            pMes + vSeparador +
            pAnio + vSeparador +
            pSectorDescripcion + vSeparador +
            pProcesoFiltro + vSeparador +
            pAnioFiltro + vSeparador +
            pMesFiltro;

        return encodeURIComponent(vTrama);
    }

    componentDidMount() {

        const Script08 = document.createElement("script");
        Script08.src = "js/utils.js";
        Script08.async = true;
        document.body.appendChild(Script08);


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
        } else {
            var vUSUARIO = datosSession.username;
            var vCODIGO_OPCION = "REPORTES";
            var vCODIGO_PAGINA = "EXP_EJE_CUADRO_MENSUAL_VOLUMEN";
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
            ReactGA.initialize(CodigoGoogleAnalytics);
            // ReactGA.pageview(window.location.pathname + window.location.search + vUSUARIO);

            FN_GENERA_AUDITORIA(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);
            this.fnObtenerParametroMsgGeneralReporte();

            this.setState({
                audit
            }, async () => {
                this.fnConsultarFiltros("I", 'init');
            });



            this.fnRegistrarAuditoria(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);
        }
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

        var sProcesoFiltro = this.state.dProcesoFiltro;
        var sAnioFiltro = this.state.dAnioFiltro;
        var sMesFiltro = this.state.dMesFiltro;

        return (
            <React.Fragment>
                <HeaderReportesB></HeaderReportesB>
                <MenuLateral></MenuLateral>

                <section style={NP1ESTILOS} className="content-wrapper">
                    <div className="content-header">
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    <h1 className="m-0 text-dark">Cuadro Mensual por Volumen</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Exportaciones - Ejecutivo</li>
                                        <li className="breadcrumb-item active">Cuadro mensual por volumen</li>
                                    </ol>
                                </div>
                            </div>
                            <div className="row mb-2">
                                <div className="col-sm-9">
                                    {/* <h1 style={{fontSize: '14px'}} className="m-0 text-dark"><strong>{MENSAJE_ACTUALIZACION_01} {MENSAJE_ACTUALIZACION_02}</strong> {MENSAJE_ACTUALIZACION_03}</h1>           */}
                                    <TituloData />
                                </div>
                            </div>
                        </div>
                    </div>
                    <section className="content">
                        <div className="container-fluid">
                            <Filtrosimple ValoresURL={this.state.valoresURL[0]} />
                            <form>
                                <div className="form-group text-center mt-4">
                                    <button type="button" className="btn btn-danger" id="FPB_consultar" onClick={() => this.fnConsultarFiltros(1)} ><i className="fas fa-search"></i> Consultar</button>
                                    &nbsp;&nbsp;
                                    <label
                                        id="paramsAudit"
                                        vUSUARIO={this.state.audit.vUSUARIO}
                                        vCODIGO_OPCION={this.state.audit.vCODIGO_OPCION}
                                        vCODIGO_PAGINA={this.state.audit.vCODIGO_PAGINA}
                                        vCODIGO_SUBPAGINA={this.state.audit.vCODIGO_SUBPAGINA}
                                        vEVENTO={EVENTO_EXPORTAR_A_EXCEL}
                                        vURL={this.state.audit.vURL} hidden={this.state.Ocultar}>
                                        <ReactHTMLTableToExcel className="btn btn-success" table="tblCuadroMensualVolumenEXCEL" filename="RptCuadroMensualVolumen" sheet="Sheet" buttonText="Exportar a Excel" />
                                    </label>
                                </div>
                                <hr />
                                <div className="row">
                                    <div className="row col-sm-9">
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                        <h3>Resultados de la búsqueda: </h3><p className="float-sm-right">&nbsp;&nbsp;(cifras expresadas en millones de dólares)</p>
                                    </div>
                                    {/* <div className="col-sm-6">
                                        <p className="float-sm-right"><strong>Actualizado al: {ACTUALIZADO_AL_DIA} de {FN_LETRA_CAPITAL(FN_DEVOLVER_MES_LETRAS(ACTUALIZADO_AL_MES))} {ACTUALIZADO_AL_ANIO}</strong> (No Incluye Mes en Análisis Preliminar)</p>
                                    </div> */}
                                    <div className="col-sm-12"><a style={{ borderBottom: '1px solid currentColor' }} href="ejcuadromensual">Ver Cuadro Mensual Simple</a></div>
                                </div>

                                <hr />
                                <div className="table-responsive" id="resultadoBusqueda">
                                    <table id="tblCuadroMensualVolumen" style={{ width: '1200px' }} className="table table-bordered">
                                        <thead>
                                            {this.state.resultadototales.map(resu =>
                                                <React.Fragment key="cabecera">
                                                    <tr>
                                                        <th scope="col" rowSpan="2">SECTOR</th>
                                                        <th scope="col" colSpan="3">{FN_DEVOLVER_MES_LETRAS(resu.MESANTERIOR).toUpperCase()} {resu.ANIOANTERIOR}</th>
                                                        <th scope="col" colSpan="3">{FN_DEVOLVER_MES_LETRAS(resu.MESACTUAL).toUpperCase()} {resu.ANIOACTUAL}</th>
                                                        <th scope="col" rowSpan="2">VAR % V2/V1</th>
                                                        <th scope="col" rowSpan="2">VAR % {resu.ANIOACTUAL}/{resu.ANIOANTERIOR}</th>
                                                    </tr>
                                                    <tr>
                                                        <th scope="col">Explorar</th>
                                                        <th scope="col">Vol. N1</th>
                                                        <th scope="col">FOB</th>
                                                        <th scope="col">Explorar</th>
                                                        <th scope="col">Vol. N2</th>
                                                        <th scope="col">FOB</th>
                                                    </tr>
                                                </React.Fragment>
                                            )}
                                        </thead>
                                        <tbody>
                                            {this.state.resultado.map(resu =>
                                                <tr key={resu.INDICE}>

                                                    <td className={(resu.TIPOREGISTRO == "TS" && resu.TIPO_MONTO == "T") ? "table_td_text_2" : (resu.TIPOREGISTRO == "MS" && resu.TIPO_MONTO == "N") ? "table_td_text" : ""}>{(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? '\xa0\xa0\xa0\xa0\xa0\xa0' + FN_LETRA_CAPITAL(resu.SECTOR) : resu.SECTOR} </td>
                                                    <td>{(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? <React.Fragment><Link to={{ pathname: "/detsectorxpartida", search: this.fnDevolverSearch(`${resu.TIPOREGISTRO}${resu.SECTORCODIGO}`, `${resu.MESANTERIOR}`, `${resu.ANIOANTERIOR}`, `${resu.SECTOR}`, `${sProcesoFiltro}`, `${sAnioFiltro}`, `${sMesFiltro}`) }}  >[Part]</Link><Link to={{ pathname: "/detsectorxpais", search: this.fnDevolverSearch(`${resu.TIPOREGISTRO}${resu.SECTORCODIGO}`, `${resu.MESANTERIOR}`, `${resu.ANIOANTERIOR}`, `${resu.SECTOR}`, `${sProcesoFiltro}`, `${sAnioFiltro}`, `${sMesFiltro}`) }}  >[País]</Link><Link to={{ pathname: "/detsectorxempresa", search: this.fnDevolverSearch(`${resu.TIPOREGISTRO}${resu.SECTORCODIGO}`, `${resu.MESANTERIOR}`, `${resu.ANIOANTERIOR}`, `${resu.SECTOR}`, `${sProcesoFiltro}`, `${sAnioFiltro}`, `${sMesFiltro}`) }}  >[Empr]</Link></React.Fragment> : ""}</td>
                                                    <td className={(resu.TIPOREGISTRO == "TS" && resu.TIPO_MONTO == "T") ? "table_td_right3" : (resu.TIPOREGISTRO == "MS" && resu.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_ANTERIOR, 2, "N")}</td>
                                                    <td className={(resu.TIPOREGISTRO == "TS" && resu.TIPO_MONTO == "T") ? "table_td_right3" : (resu.TIPOREGISTRO == "MS" && resu.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ANTERIOR, 2, "N")}</td>
                                                    <td>{(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? <React.Fragment><Link to={{ pathname: "/detsectorxpartida", search: this.fnDevolverSearch(`${resu.TIPOREGISTRO}${resu.SECTORCODIGO}`, `${resu.MESACTUAL}`, `${resu.ANIOACTUAL}`, `${resu.SECTOR}`, `${sProcesoFiltro}`, `${sAnioFiltro}`, `${sMesFiltro}`) }}  >[Part]</Link><Link to={{ pathname: "/detsectorxpais", search: this.fnDevolverSearch(`${resu.TIPOREGISTRO}${resu.SECTORCODIGO}`, `${resu.MESACTUAL}`, `${resu.ANIOACTUAL}`, `${resu.SECTOR}`, `${sProcesoFiltro}`, `${sAnioFiltro}`, `${sMesFiltro}`) }}  >[País]</Link><Link to={{ pathname: "/detsectorxempresa", search: this.fnDevolverSearch(`${resu.TIPOREGISTRO}${resu.SECTORCODIGO}`, `${resu.MESACTUAL}`, `${resu.ANIOACTUAL}`, `${resu.SECTOR}`, `${sProcesoFiltro}`, `${sAnioFiltro}`, `${sMesFiltro}`) }}  >[Empr]</Link></React.Fragment> : ""}</td>
                                                    <td className={(resu.TIPOREGISTRO == "TS" && resu.TIPO_MONTO == "T") ? "table_td_right3" : (resu.TIPOREGISTRO == "MS" && resu.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_ACTUAL, 2, "N")}</td>
                                                    <td className={(resu.TIPOREGISTRO == "TS" && resu.TIPO_MONTO == "T") ? "table_td_right3" : (resu.TIPOREGISTRO == "MS" && resu.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ACTUAL, 2, "N")}</td>
                                                    <td className={(resu.TIPOREGISTRO == "TS" && resu.TIPO_MONTO == "T") ? "table_td_right3" : (resu.TIPOREGISTRO == "MS" && resu.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_VAR, 2, "S")}</td>
                                                    <td className={(resu.TIPOREGISTRO == "TS" && resu.TIPO_MONTO == "T") ? "table_td_right3" : (resu.TIPOREGISTRO == "MS" && resu.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_VAR, 2, "S")}</td>

                                                    {/* <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "" : "table_td_text"}>{(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? FN_LETRA_CAPITAL(resu.SECTOR) : resu.SECTOR} </td>
                                                    <td>{(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? <React.Fragment><Link to={{ pathname: "/detsectorxpartida", search: this.fnDevolverSearch(`${resu.TIPOREGISTRO}${resu.SECTORCODIGO}`, `${resu.MESANTERIOR}`, `${resu.ANIOANTERIOR}`, `${resu.SECTOR}`) }}  >[Part]</Link><Link to={{ pathname: "/detsectorxpais", search: this.fnDevolverSearch(`${resu.TIPOREGISTRO}${resu.SECTORCODIGO}`, `${resu.MESANTERIOR}`, `${resu.ANIOANTERIOR}`, `${resu.SECTOR}`) }}  >[País]</Link><Link to={{ pathname: "/detsectorxempresa", search: this.fnDevolverSearch(`${resu.TIPOREGISTRO}${resu.SECTORCODIGO}`, `${resu.MESANTERIOR}`, `${resu.ANIOANTERIOR}`, `${resu.SECTOR}`) }}  >[Empr]</Link></React.Fragment> : ""}</td>
                                                    <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "table_td_right" : "table_td_right2"} >{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_ANTERIOR, 2, "N")}</td>
                                                    <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "table_td_right" : "table_td_right2"} >{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ANTERIOR, 2, "N")}</td>
                                                    <td>{(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? <React.Fragment><Link to={{ pathname: "/detsectorxpartida", search: this.fnDevolverSearch(`${resu.TIPOREGISTRO}${resu.SECTORCODIGO}`, `${resu.MESACTUAL}`, `${resu.ANIOACTUAL}`, `${resu.SECTOR}`) }}  >[Part]</Link><Link to={{ pathname: "/detsectorxpais", search: this.fnDevolverSearch(`${resu.TIPOREGISTRO}${resu.SECTORCODIGO}`, `${resu.MESACTUAL}`, `${resu.ANIOACTUAL}`, `${resu.SECTOR}`) }}  >[País]</Link><Link to={{ pathname: "/detsectorxempresa", search: this.fnDevolverSearch(`${resu.TIPOREGISTRO}${resu.SECTORCODIGO}`, `${resu.MESACTUAL}`, `${resu.ANIOACTUAL}`, `${resu.SECTOR}`) }}  >[Empr]</Link></React.Fragment> : ""}</td>
                                                    <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "table_td_right" : "table_td_right2"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_ACTUAL, 2, "N")}</td>
                                                    <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "table_td_right" : "table_td_right2"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ACTUAL, 2, "N")}</td>
                                                    <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "table_td_right" : "table_td_right2"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_VAR, 2, "S")}</td>
                                                    <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "table_td_right" : "table_td_right2"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_VAR, 2, "S")}</td> */}

                                                    {/* <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_ACTUAL, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ACTUAL, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_VAR, 2, "S")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_VAR, 2, "S")}</td> */}

                                                </tr>
                                            )}
                                            {this.state.resultadototales.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "" : "table_td_text_2"}>{resu.SECTOR}</td>
                                                    <td>&nbsp;</td>
                                                    <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "table_td_right" : "table_td_right3"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_ANTERIOR, 2, "N")}</td>
                                                    <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "table_td_right" : "table_td_right3"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ANTERIOR, 2, "N")}</td>
                                                    <td>&nbsp;</td>
                                                    <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "table_td_right" : "table_td_right3"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_ACTUAL, 2, "N")}</td>
                                                    <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "table_td_right" : "table_td_right3"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ACTUAL, 2, "N")}</td>
                                                    <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "table_td_right" : "table_td_right3"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_VAR, 2, "S")}</td>
                                                    <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "table_td_right" : "table_td_right3"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_VAR, 2, "S")}</td>

                                                    {/* <td>{resu.SECTOR}</td>
                                                    <td>&nbsp;</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_ANTERIOR, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ANTERIOR, 2, "N")}</td>
                                                    <td>&nbsp;</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_ACTUAL, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ACTUAL, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_VAR, 2, "S")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_VAR, 2, "S")}</td> */}

                                                </tr>
                                            )}
                                            <tr><td colSpan="9" className="table_border_bottom_red">&nbsp;</td></tr>
                                            {this.state.resultadototales.map(resu =>
                                                <React.Fragment key="cabecera2">
                                                    <tr>
                                                        <td rowSpan="2" className="table_th_titulo">SECTOR</td>
                                                        <td colSpan="3" className="table_th_titulo">{FN_DEVOLVER_MES_LETRAS(resu.MESANTERIOR).toUpperCase()} {resu.ANIOANTERIOR}</td>
                                                        <td colSpan="3" className="table_th_titulo">{FN_DEVOLVER_MES_LETRAS(resu.MESACTUAL).toUpperCase()} {resu.ANIOACTUAL}</td>
                                                        <td rowSpan="2" className="table_th_titulo">VAR % V2/V1</td>
                                                        <td rowSpan="2" className="table_th_titulo">VAR % {resu.ANIOACTUAL}/{resu.ANIOANTERIOR}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="table_th_titulo">Explorar</td>
                                                        <td className="table_th_titulo">Vol. N1</td>
                                                        <td className="table_th_titulo">FOB</td>
                                                        <td className="table_th_titulo">Explorar</td>
                                                        <td className="table_th_titulo">Vol. N2</td>
                                                        <td className="table_th_titulo">FOB</td>
                                                    </tr>
                                                </React.Fragment>
                                            )}

                                            {this.state.resultadogransector.map(resuGS =>
                                                <tr key={resuGS.SECTORCODIGO}>
                                                    <td>{'\xa0\xa0\xa0\xa0\xa0\xa0' + FN_LETRA_CAPITAL(resuGS.SECTOR)}</td>
                                                    <td><React.Fragment><Link to={{ pathname: "/detsectorxpartida", search: this.fnDevolverSearch(`${resuGS.TIPOREGISTRO}${resuGS.SECTORCODIGO}`, `${resuGS.MESANTERIOR}`, `${resuGS.ANIOANTERIOR}`, `${resuGS.SECTOR}`, `${sProcesoFiltro}`, `${sAnioFiltro}`, `${sMesFiltro}`) }}  >[Part]</Link><Link to={{ pathname: "/detsectorxpais", search: this.fnDevolverSearch(`${resuGS.TIPOREGISTRO}${resuGS.SECTORCODIGO}`, `${resuGS.MESANTERIOR}`, `${resuGS.ANIOANTERIOR}`, `${resuGS.SECTOR}`, `${sProcesoFiltro}`, `${sAnioFiltro}`, `${sMesFiltro}`) }}  >[País]</Link><Link to={{ pathname: "/detsectorxempresa", search: this.fnDevolverSearch(`${resuGS.TIPOREGISTRO}${resuGS.SECTORCODIGO}`, `${resuGS.MESANTERIOR}`, `${resuGS.ANIOANTERIOR}`, `${resuGS.SECTOR}`, `${sProcesoFiltro}`, `${sAnioFiltro}`, `${sMesFiltro}`) }}  >[Empr]</Link></React.Fragment></td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_PESONETO_ANTERIOR, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_ANTERIOR, 2, "N")}</td>
                                                    <td><React.Fragment><Link to={{ pathname: "/detsectorxpartida", search: this.fnDevolverSearch(`${resuGS.TIPOREGISTRO}${resuGS.SECTORCODIGO}`, `${resuGS.MESACTUAL}`, `${resuGS.ANIOACTUAL}`, `${resuGS.SECTOR}`, `${sProcesoFiltro}`, `${sAnioFiltro}`, `${sMesFiltro}`) }}  >[Part]</Link><Link to={{ pathname: "/detsectorxpais", search: this.fnDevolverSearch(`${resuGS.TIPOREGISTRO}${resuGS.SECTORCODIGO}`, `${resuGS.MESACTUAL}`, `${resuGS.ANIOACTUAL}`, `${resuGS.SECTOR}`, `${sProcesoFiltro}`, `${sAnioFiltro}`, `${sMesFiltro}`) }}  >[País]</Link><Link to={{ pathname: "/detsectorxempresa", search: this.fnDevolverSearch(`${resuGS.TIPOREGISTRO}${resuGS.SECTORCODIGO}`, `${resuGS.MESACTUAL}`, `${resuGS.ANIOACTUAL}`, `${resuGS.SECTOR}`, `${sProcesoFiltro}`, `${sAnioFiltro}`, `${sMesFiltro}`) }}  >[Empr]</Link></React.Fragment></td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_PESONETO_ACTUAL, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_ACTUAL, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_PESONETO_VAR, 2, "S")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_VAR, 2, "S")}</td>
                                                </tr>
                                            )}
                                            {this.state.resultadototales.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    <td className="table_td_text_2">{resu.SECTOR}</td>
                                                    <td>&nbsp;</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_ANTERIOR, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ANTERIOR, 2, "N")}</td>
                                                    <td>&nbsp;</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_ACTUAL, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ACTUAL, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_VAR, 2, "S")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_VAR, 2, "S")}</td>

                                                    {/* <td>{resu.SECTOR}</td>
                                    <td>&nbsp;</td>
                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_ANTERIOR, 2, "N")}</td>
                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ANTERIOR, 2, "N")}</td>
                                    <td>&nbsp;</td>
                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_ACTUAL, 2, "N")}</td>
                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ACTUAL, 2, "N")}</td>
                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_VAR, 2, "S")}</td>
                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_VAR, 2, "S")}</td> */}

                                                </tr>
                                            )}
                                        </tbody>
                                        <tfoot>
                                        </tfoot>
                                    </table>

                                    <br></br>
                                    <br></br>
                                    <br></br>
                                    <br></br>

                                    <table id="tblCuadroMensualVolumenEXCEL" hidden={true} style={{ width: '1000px' }} className="table table-bordered">
                                        <thead>
                                            {this.state.resultadototales.map(resu =>
                                                <React.Fragment key="cabecera">
                                                    <tr>
                                                        <th scope="col" rowSpan="2">SECTOR</th>
                                                        <th scope="col" colSpan="2">{FN_DEVOLVER_MES_LETRAS(resu.MESANTERIOR).toUpperCase()} {resu.ANIOANTERIOR}</th>
                                                        <th scope="col" colSpan="2">{FN_DEVOLVER_MES_LETRAS(resu.MESACTUAL).toUpperCase()} {resu.ANIOACTUAL}</th>
                                                        <th scope="col" rowSpan="2">VAR % V2/V1</th>
                                                        <th scope="col" rowSpan="2">VAR % {resu.ANIOACTUAL}/{resu.ANIOANTERIOR}</th>
                                                    </tr>
                                                    <tr>
                                                        <th scope="col">Vol. N1</th>
                                                        <th scope="col">FOB</th>
                                                        <th scope="col">Vol. N2</th>
                                                        <th scope="col">FOB</th>
                                                    </tr>
                                                </React.Fragment>
                                            )}
                                        </thead>
                                        <tbody>
                                            {this.state.resultado.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    <td className={(resu.TIPOREGISTRO == "TS" && resu.TIPO_MONTO == "T") ? "table_td_text_2" : (resu.TIPOREGISTRO == "MS" && resu.TIPO_MONTO == "N") ? "table_td_text" : ""}>{(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? '\xa0\xa0\xa0\xa0\xa0\xa0' + FN_LETRA_CAPITAL(resu.SECTOR) : resu.SECTOR} </td>
                                                    <td className={(resu.TIPOREGISTRO == "TS" && resu.TIPO_MONTO == "T") ? "table_td_right3" : (resu.TIPOREGISTRO == "MS" && resu.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_ANTERIOR, 2, "N")}</td>
                                                    <td className={(resu.TIPOREGISTRO == "TS" && resu.TIPO_MONTO == "T") ? "table_td_right3" : (resu.TIPOREGISTRO == "MS" && resu.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ANTERIOR, 2, "N")}</td>
                                                    <td className={(resu.TIPOREGISTRO == "TS" && resu.TIPO_MONTO == "T") ? "table_td_right3" : (resu.TIPOREGISTRO == "MS" && resu.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_ACTUAL, 2, "N")}</td>
                                                    <td className={(resu.TIPOREGISTRO == "TS" && resu.TIPO_MONTO == "T") ? "table_td_right3" : (resu.TIPOREGISTRO == "MS" && resu.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ACTUAL, 2, "N")}</td>
                                                    <td className={(resu.TIPOREGISTRO == "TS" && resu.TIPO_MONTO == "T") ? "table_td_right3" : (resu.TIPOREGISTRO == "MS" && resu.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_VAR, 2, "S")}</td>
                                                    <td className={(resu.TIPOREGISTRO == "TS" && resu.TIPO_MONTO == "T") ? "table_td_right3" : (resu.TIPOREGISTRO == "MS" && resu.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_VAR, 2, "S")}</td>
                                                </tr>
                                            )}
                                            {this.state.resultadototales.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "" : "table_td_text_2"}>{resu.SECTOR}</td>
                                                    <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "table_td_right" : "table_td_right3"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_ANTERIOR, 2, "N")}</td>
                                                    <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "table_td_right" : "table_td_right3"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ANTERIOR, 2, "N")}</td>
                                                    <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "table_td_right" : "table_td_right3"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_ACTUAL, 2, "N")}</td>
                                                    <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "table_td_right" : "table_td_right3"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ACTUAL, 2, "N")}</td>
                                                    <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "table_td_right" : "table_td_right3"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_VAR, 2, "S")}</td>
                                                    <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "table_td_right" : "table_td_right3"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_VAR, 2, "S")}</td>
                                                </tr>
                                            )}
                                            <tr><td colSpan="9" className="table_border_bottom_red">&nbsp;</td></tr>
                                            {this.state.resultadototales.map(resu =>
                                                <React.Fragment key="cabecera2">
                                                    <tr>
                                                        <td rowSpan="2" className="table_th_titulo">SECTOR</td>
                                                        <td colSpan="2" className="table_th_titulo">{FN_DEVOLVER_MES_LETRAS(resu.MESANTERIOR).toUpperCase()} {resu.ANIOANTERIOR}</td>
                                                        <td colSpan="2" className="table_th_titulo">{FN_DEVOLVER_MES_LETRAS(resu.MESACTUAL).toUpperCase()} {resu.ANIOACTUAL}</td>
                                                        <td rowSpan="2" className="table_th_titulo">VAR % V2/V1</td>
                                                        <td rowSpan="2" className="table_th_titulo">VAR % {resu.ANIOACTUAL}/{resu.ANIOANTERIOR}</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="table_th_titulo">Vol. N1</td>
                                                        <td className="table_th_titulo">FOB</td>
                                                        <td className="table_th_titulo">Vol. N2</td>
                                                        <td className="table_th_titulo">FOB</td>
                                                    </tr>
                                                </React.Fragment>
                                            )}
                                            {this.state.resultadogransector.map(resuGS =>
                                                <tr key={resuGS.SECTORCODIGO}>
                                                    <td>{'\xa0\xa0\xa0\xa0\xa0\xa0' + FN_LETRA_CAPITAL(resuGS.SECTOR)}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_PESONETO_ANTERIOR, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_ANTERIOR, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_PESONETO_ACTUAL, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_ACTUAL, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_PESONETO_VAR, 2, "S")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_VAR, 2, "S")}</td>
                                                </tr>
                                            )}
                                            {this.state.resultadototales.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    <td className="table_td_text_2">{resu.SECTOR}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_ANTERIOR, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ANTERIOR, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_ACTUAL, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ACTUAL, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_VAR, 2, "S")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_VAR, 2, "S")}</td>
                                                </tr>
                                            )}
                                        </tbody>
                                        <tfoot>
                                        </tfoot>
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
