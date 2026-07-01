import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { API_URL, SEPARADOR, FN_FORMATEAR_NUMERO } from '../../Constantes';
import { dataURL, FN_UPDATE_OBJ_PARAM, FN_DEVOLVER_OBJ_PARAM, FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, EVENTO_BUSCAR, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_MES_F, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, FN_DEVOLVER_MES_LETRAS_MAYUSCULA, ACTUALIZADO_AL_ANIO, NP1ESTILOS, FN_GENERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03 } from '../../Constantes';
import Filtrosimple from '../Filtros/FiltroPeriodoSimple';
import TituloData from '../Comunes/TituloData';
import ParamsData from '../Comunes/Params';
import HeaderReportesB from '../Comunes/HeaderReportesB';
import FooterSesion from '../Comunes/FooterSesion';
import MenuLateral from '../Comunes/MenuLateral';
import $ from "jquery";
import { BrowserRouter as Router, Link } from "react-router-dom";
//Google Analytics
import ReactGA from 'react-ga';

//Google Analytics
var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
//ReactGA.initialize('UA-8757140-5');
// ReactGA.initialize(CodigoGoogleAnalytics);
// ReactGA.pageview(window.location.pathname);

export default class EjecutivoCuadroU12mesesVolumen extends React.Component {


    constructor(props) {
        super(props);
        this.state = {
            resultado: []
            , resultadoTotales: []
            , resultadoSector: []
            , valoresURL: [{
                mesinicioURL: ""
                , anioinicioURL: ""
                , partidaURL: ""
                , partidadescripcionURL: ""
                , paiscodigoURL: ""
                , paisdescripcionURL: ""
                , empresacodigoURL: ""
                , empresadescripcionURL: ""
            }]
            , linkExportacionBI: '#'
            , paramsUrl: {},
        }
        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnChangeControl = this.fnChangeControl.bind(this);

        // var vURL = decodeURIComponent(this.props.location.search.substring(1));
        // var vValores = vURL.split(SEPARADOR);    

        // if (vValores.length == 3) {
        //     this.state.valoresURL[0].anioinicioURL = vValores[1];
        //     this.state.valoresURL[0].mesinicioURL = vValores[2];
        // }
    }

    fnConsultarFiltros = (pFlag, params) => {
        if (params != 'init')
            fnRegistrarAuditoriaConsulta(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_BUSCAR, this.state.paramsUrl);

        const url = `${API_URL}Exportaciones/ExportacionesEjecutivoUltimos12MesesVolumen`;
        var vAnioInicial = document.getElementById("FIL_anioinicio").value;
        var vMesInicial = document.getElementById("FIL_mesinicio").value;
        var vExportacionExcel = "N";

        // if (pFlag == "I") {
        //     vAnioInicial = ACTUALIZADO_AL_ANIO;
        //     // vMesInicial = ACTUALIZADO_AL_MES;
        //     vMesInicial = ACTUALIZADO_AL_MES_F;
        // }
        let ANIO_MES = this.state.paramsUrl.filtro_anioinicio + '' + this.state.paramsUrl.filtro_mesinicio;
        if (parseFloat(ANIO_MES) >= parseFloat(ACTUALIZADO_AL_ANIO + ACTUALIZADO_AL_MES)) {
            this.setState({
                resultado: []
                , resultadoSector: []
                , resultadoTotales: []
            });
            alert("El periodo de análisis no puede ser mayor a " + ACTUALIZADO_AL_MES_F + "/" + ACTUALIZADO_AL_ANIO);
            return;
        }

        const VALORES_URL = [
            {
                anioinicioURL: this.state.paramsUrl.filtro_anioinicio //vAnioInicial
                , mesinicioURL: this.state.paramsUrl.filtro_mesinicio //vMesInicial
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
                Anio1Consulta: this.state.paramsUrl.filtro_anioinicio //vAnioInicial
                , Mes1Consulta: this.state.paramsUrl.filtro_mesinicio //vMesInicial
                , ExportacionExcel: vExportacionExcel
                , PaisConsulta: this.state.paramsUrl.filtro_pais == "" ? "00" : this.state.paramsUrl.filtro_pais //vPais
                , UbigeoConsulta: this.state.paramsUrl.filtro_region == "" ? "00" : this.state.paramsUrl.filtro_region //vRegion
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((data) => {
                this.setState({
                    resultado: data.data.vResultExportacion,
                    resultadoSector: data.data.vResultSector,
                    resultadoTotales: data.data.vResultTotales
                });
                spinner.setAttribute('hidden', '');
            })
            .catch(function (error) {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });
    }

    componentDidMount() {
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
            var vCODIGO_PAGINA = "EXP_EJE_ULTIMOS_12_MESES_VOLUMEN";
            var vCODIGO_SUBPAGINA = "";

            // //Google Analytics
            // var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
            // //ReactGA.initialize('UA-8757140-5');
            ReactGA.initialize(CodigoGoogleAnalytics);
            // ReactGA.pageview(window.location.pathname + window.location.search + vUSUARIO);

            FN_GENERA_AUDITORIA(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);

            var vURL = decodeURIComponent(this.props.location.search.substring(1));
            let dataPage = FN_DEVOLVER_OBJ_PARAM(vURL);
            debugger
            var paramsUrl = {
                filtro_anioinicio: dataPage.pAnioInicioFiltro == undefined ? String(ACTUALIZADO_AL_ANIO) : dataPage.pAnioInicioFiltro
                , filtro_mesinicio: dataPage.pMesInicioFiltro == undefined ? ACTUALIZADO_AL_MES_F : dataPage.pMesInicioFiltro
                // , AnioFinFiltroURL: dataPage.pAnioFinFiltro == undefined ? ACTUALIZADO_AL_ANIO : dataPage.pAnioFinFiltro
                // , MesFinFiltroURL: dataPage.pMesFinFiltro == undefined ? ACTUALIZADO_AL_MES_F : dataPage.pMesFinFiltro
                , filtro_region: dataPage.pRegionFiltro == undefined ? "" : dataPage.pRegionFiltro
                , filtro_pais: dataPage.pPaisFiltro == undefined ? "" : dataPage.pPaisFiltro
                , filtro_region_descripcion: dataPage.pRegionDescripcionFiltro == undefined ? "TODOS" : dataPage.pRegionDescripcionFiltro
                , filtro_pais_descripcion: dataPage.pPaisDescripcionFiltro == undefined ? "TODOS" : dataPage.pPaisDescripcionFiltro

            }
            this.setState({
                paramsUrl
            }, async () => {
                this.fnConsultarFiltros("I", 'init');
            });

            // this.fnConsultarFiltros("I");

            setTimeout(function () {
                /* Ponga todo su código aquí, que desea ejecutar después de un tiempo de retraso. */
                /* alert("La alerta se muestra después de 5 segundos de retraso.") */
            }, 5000);

            fnRegistrarAuditoriaGlobal(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);
            this.fnObtenerLinkExportacionBI();
            this.fnIsUserInterno();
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

    fnObtenerLinkExportacionBI() {
        const url = `${API_URL}Comunes/ObtenerParametroExportacionBI`;

        axios.post(url
            , { headers: { 'Accept': 'application/json' } })
            .then((data) => {
                this.setState({ "linkExportacionBI": data.data.vResult.VALOR });
            })
            .catch(function (error) {
                alert('Error de comunicación: ' + error);
            });
    }

    fnIsUserInterno() {
        let userStr = localStorage.getItem("user");
        if (userStr != null) {
            let user = JSON.parse(userStr);
            let username = user.username;
            let isInterno = username.split("@").includes("promperu.gob.pe");
            this.setState({ "isUserInterno": isInterno });
        }
    }

    fnDevolverSearch() {
        var vURL = decodeURIComponent(this.props.location.search.substring(1));
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnioInicioFiltro, this.state.paramsUrl.filtro_anioinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesInicioFiltro, this.state.paramsUrl.filtro_mesinicio);
        return encodeURIComponent(vURL);
    }


    fnChangeControl(e) {
        let datafilter = this.state.paramsUrl;
        if (e.target.id == "FIL_anioinicio")
            datafilter.filtro_anioinicio = e.target.value;
        else if (e.target.id == "FIL_mesinicio")
            datafilter.filtro_mesinicio = e.target.value;
        else if (e.target.id == "FIL_mesfin")
            datafilter.filtro_mesfin = e.target.value;
        else if (e.target.id == "FIL_pais") {
            datafilter.PaisFiltroURL = e.target.value;
            datafilter.PaisDescripcionFiltroURL = e.target.options[e.target.selectedIndex].text;
        }
        else if (e.target.id == "FIL_region") {
            datafilter.RegionFiltroURL = e.target.value;
            datafilter.RegionDescripcionFiltroURL = e.target.options[e.target.selectedIndex].text;
        }
        this.setState({
            paramsUrl: datafilter
        });

    }
    render() {

        return (
            <React.Fragment>
                <HeaderReportesB></HeaderReportesB>
                <MenuLateral></MenuLateral>

                <section style={NP1ESTILOS} className="content-wrapper">
                    <div className="content-header">
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-7">
                                    <h1 style={{ fontSize: '24px' }} className="m-0 text-dark">Exportaciones del Perú por Sectores Económicos</h1>
                                </div>
                                <div className="col-sm-5">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Exportaciones - Ejecutivo</li>
                                        <li className="breadcrumb-item active">Ultimos 12 meses</li>
                                    </ol>
                                </div>
                            </div>
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    <a className="m-0 text-dark">ULTIMOS 12 MESES HASTA {FN_DEVOLVER_MES_LETRAS_MAYUSCULA(ACTUALIZADO_AL_MES_F)} {ACTUALIZADO_AL_ANIO} (Millones de dólares)</a>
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
                            <Filtrosimple fnChangeControl={this.fnChangeControl} paramsUrl={this.state.paramsUrl} ValoresURL={this.state.valoresURL[0]} />
                            <form>
                                <div className="form-group text-center mt-4">
                                    <button type="button" className="btn btn-danger" id="FPB_consultar" onClick={() => this.fnConsultarFiltros(1)} ><i className="fas fa-search"></i> Consultar</button>
                                </div>
                                <hr />
                                <div className="row">
                                    <div className="col-sm-12">
                                        {/* <a style={{ borderBottom: '1px solid currentColor' }} href="ejCuadroU12meses">Volver  -  Últimos 12 meses (Solo FOB)  </a> */}
                                        <React.Fragment>
                                            <Link to={{ pathname: "/ejCuadroU12meses", search: this.fnDevolverSearch() }} style={{ borderBottom: '1px solid currentColor' }}>Volver  -  Últimos 12 meses (Solo FOB)</Link>
                                        </React.Fragment>
                                    </div>
                                    {this.state.isUserInterno ?
                                        (<div className="col-sm-12 mt-2">
                                            <a style={{ borderBottom: '1px solid currentColor' }} href={this.state.linkExportacionBI}>Ver versión dinámica de Power BI</a>
                                        </div>) : ('')
                                    }
                                </div>

                                <hr />
                                <div className="table-responsive" id="resultadoBusqueda">
                                    <table style={{ width: '2300px' }} className="table table-bordered">
                                        <thead>
                                            {this.state.resultadoTotales.map(resu =>
                                                <React.Fragment key={resu.SECTOR}>
                                                    <tr>
                                                        <th scope="col" rowSpan="2">SECTOR</th>
                                                        <th scope="col" colSpan="2">{resu.PERIODO_1}</th>
                                                        <th scope="col" colSpan="2">{resu.PERIODO_2}</th>
                                                        <th scope="col" colSpan="2">{resu.PERIODO_3}</th>
                                                        <th scope="col" colSpan="2">{resu.PERIODO_4}</th>
                                                        <th scope="col" colSpan="2">{resu.PERIODO_5}</th>
                                                        <th scope="col" colSpan="2">{resu.PERIODO_6}</th>
                                                        <th scope="col" colSpan="2">{resu.PERIODO_7}</th>
                                                        <th scope="col" colSpan="2">{resu.PERIODO_8}</th>
                                                        <th scope="col" colSpan="2">{resu.PERIODO_9}</th>
                                                        <th scope="col" colSpan="2">{resu.PERIODO_10}</th>
                                                        <th scope="col" colSpan="2">{resu.PERIODO_11}</th>
                                                        <th scope="col" colSpan="2">{resu.PERIODO_12}</th>
                                                        <th scope="col" colSpan="2">TOTAL</th>
                                                    </tr>
                                                    <tr>
                                                        <th scope="col">FOB</th>
                                                        <th scope="col">PESO</th>
                                                        <th scope="col">FOB</th>
                                                        <th scope="col">PESO</th>
                                                        <th scope="col">FOB</th>
                                                        <th scope="col">PESO</th>
                                                        <th scope="col">FOB</th>
                                                        <th scope="col">PESO</th>
                                                        <th scope="col">FOB</th>
                                                        <th scope="col">PESO</th>
                                                        <th scope="col">FOB</th>
                                                        <th scope="col">PESO</th>
                                                        <th scope="col">FOB</th>
                                                        <th scope="col">PESO</th>
                                                        <th scope="col">FOB</th>
                                                        <th scope="col">PESO</th>
                                                        <th scope="col">FOB</th>
                                                        <th scope="col">PESO</th>
                                                        <th scope="col">FOB</th>
                                                        <th scope="col">PESO</th>
                                                        <th scope="col">FOB</th>
                                                        <th scope="col">PESO</th>
                                                        <th scope="col">FOB</th>
                                                        <th scope="col">PESO</th>
                                                        <th scope="col">FOB</th>
                                                        <th scope="col">PESO</th>
                                                    </tr>
                                                </React.Fragment>
                                            )}
                                        </thead>
                                        <tbody>
                                            {this.state.resultado.map(res =>
                                                <tr key={res.INDICE}>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_text_2" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_text" : ""}>{(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? res.SECTOR : '\xa0\xa0\xa0\xa0\xa0\xa0' + FN_LETRA_CAPITAL(res.SECTOR)} </td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_1, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_PESONETO_1, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_2, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_PESONETO_2, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_3, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_PESONETO_3, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_4, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_PESONETO_4, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_5, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_PESONETO_5, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_6, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_PESONETO_6, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_7, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_PESONETO_7, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_8, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_PESONETO_8, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_9, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_PESONETO_9, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_10, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_PESONETO_10, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_11, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_PESONETO_11, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_12, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_PESONETO_12, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_13, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_PESONETO_13, 2, "N")}</td>
                                                    {/* <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_text" : ""}>{(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? res.SECTOR : FN_LETRA_CAPITAL(res.SECTOR)} </td>                     
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_1, 2, "N")}</td>                                       
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_PESONETO_1, 2, "N")}</td>    
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_2, 2, "N")}</td>
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_PESONETO_2, 2, "N")}</td>   
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_3, 2, "N")}</td>
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_PESONETO_3, 2, "N")}</td>   
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_4, 2, "N")}</td>
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_PESONETO_4, 2, "N")}</td>   
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_5, 2, "N")}</td>
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_PESONETO_5, 2, "N")}</td>   
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_6, 2, "N")}</td>
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_PESONETO_6, 2, "N")}</td>   
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_7, 2, "N")}</td>
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_PESONETO_7, 2, "N")}</td>   
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_8, 2, "N")}</td>
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_PESONETO_8, 2, "N")}</td>   
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_9, 2, "N")}</td>
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_PESONETO_9, 2, "N")}</td>   
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_10, 2, "N")}</td>
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_PESONETO_10, 2, "N")}</td>   
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_11, 2, "N")}</td>
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_PESONETO_11, 2, "N")}</td>   
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_12, 2, "N")}</td>
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_PESONETO_12, 2, "N")}</td>   
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_13, 2, "N")}</td>
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_PESONETO_13, 2, "N")}</td>   
                                         */}
                                                </tr>)}
                                            {this.state.resultadoTotales.map(resu =>
                                                <tr key={resu.SECTOR}>
                                                    <td className="table_td_text_2">{resu.SECTOR}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_1, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_1, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_2, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_2, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_3, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_3, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_4, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_4, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_5, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_5, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_6, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_6, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_7, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_7, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_8, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_8, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_9, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_9, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_10, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_10, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_11, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_11, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_12, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_12, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_13, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_13, 2, "N")}</td>
                                                </tr>)}

                                            <tr><td colSpan="26" className="table_border_bottom_red">&nbsp;</td></tr>

                                            {this.state.resultadoTotales.map(resu =>
                                                <React.Fragment key={resu.SECTOR}>
                                                    <tr>
                                                        <td className="table_th_titulo" rowSpan="2">SECTOR</td>
                                                        <td className="table_th_titulo" colSpan="2">{resu.PERIODO_1}</td>
                                                        <td className="table_th_titulo" colSpan="2">{resu.PERIODO_2}</td>
                                                        <td className="table_th_titulo" colSpan="2">{resu.PERIODO_3}</td>
                                                        <td className="table_th_titulo" colSpan="2">{resu.PERIODO_4}</td>
                                                        <td className="table_th_titulo" colSpan="2">{resu.PERIODO_5}</td>
                                                        <td className="table_th_titulo" colSpan="2">{resu.PERIODO_6}</td>
                                                        <td className="table_th_titulo" colSpan="2">{resu.PERIODO_7}</td>
                                                        <td className="table_th_titulo" colSpan="2">{resu.PERIODO_8}</td>
                                                        <td className="table_th_titulo" colSpan="2">{resu.PERIODO_9}</td>
                                                        <td className="table_th_titulo" colSpan="2">{resu.PERIODO_10}</td>
                                                        <td className="table_th_titulo" colSpan="2">{resu.PERIODO_11}</td>
                                                        <td className="table_th_titulo" colSpan="2">{resu.PERIODO_12}</td>
                                                        <td className="table_th_titulo" colSpan="2">TOTAL</td>
                                                    </tr>
                                                    <tr>
                                                        <td className="table_th_titulo">FOB</td>
                                                        <td className="table_th_titulo">PESO</td>
                                                        <td className="table_th_titulo">FOB</td>
                                                        <td className="table_th_titulo">PESO</td>
                                                        <td className="table_th_titulo">FOB</td>
                                                        <td className="table_th_titulo">PESO</td>
                                                        <td className="table_th_titulo">FOB</td>
                                                        <td className="table_th_titulo">PESO</td>
                                                        <td className="table_th_titulo">FOB</td>
                                                        <td className="table_th_titulo">PESO</td>
                                                        <td className="table_th_titulo">FOB</td>
                                                        <td className="table_th_titulo">PESO</td>
                                                        <td className="table_th_titulo">FOB</td>
                                                        <td className="table_th_titulo">PESO</td>
                                                        <td className="table_th_titulo">FOB</td>
                                                        <td className="table_th_titulo">PESO</td>
                                                        <td className="table_th_titulo">FOB</td>
                                                        <td className="table_th_titulo">PESO</td>
                                                        <td className="table_th_titulo">FOB</td>
                                                        <td className="table_th_titulo">PESO</td>
                                                        <td className="table_th_titulo">FOB</td>
                                                        <td className="table_th_titulo">PESO</td>
                                                        <td className="table_th_titulo">FOB</td>
                                                        <td className="table_th_titulo">PESO</td>
                                                        <td className="table_th_titulo">FOB</td>
                                                        <td className="table_th_titulo">PESO</td>
                                                    </tr>
                                                </React.Fragment>
                                            )}
                                            {this.state.resultadoSector.map(resuGS =>
                                                <tr key={resuGS.SECTOR}>
                                                    <td>{'\xa0\xa0\xa0\xa0\xa0\xa0' + FN_LETRA_CAPITAL(resuGS.SECTOR)}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_1, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_PESONETO_1, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_2, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_PESONETO_2, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_3, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_PESONETO_3, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_4, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_PESONETO_4, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_5, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_PESONETO_5, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_6, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_PESONETO_6, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_7, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_PESONETO_7, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_8, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_PESONETO_8, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_9, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_PESONETO_9, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_10, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_PESONETO_10, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_11, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_PESONETO_11, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_12, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_PESONETO_12, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_13, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_PESONETO_13, 2, "N")}</td>
                                                </tr>)}
                                            {this.state.resultadoTotales.map(resu =>
                                                <tr key={resu.SECTOR}>
                                                    <td className="table_td_text_2">{resu.SECTOR}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_1, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_1, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_2, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_2, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_3, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_3, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_4, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_4, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_5, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_5, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_6, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_6, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_7, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_7, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_8, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_8, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_9, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_9, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_10, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_10, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_11, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_11, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_12, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_12, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_13, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_PESONETO_13, 2, "N")}</td>
                                                </tr>)}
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
