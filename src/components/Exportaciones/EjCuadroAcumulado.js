import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { API_URL, SEPARADOR, FN_FORMATEAR_NUMERO } from '../../Constantes';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, dataURL, FN_UPDATE_OBJ_PARAM, FN_DEVOLVER_PATH_PARAM, FN_DEVOLVER_OBJ_PARAM, FN_FORMATEAR_NUMERO_VAR_FOB, FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_MES_F, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, ACTUALIZADO_AL_ANIO, NP1ESTILOS, FN_GENERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03 } from '../../Constantes';
import Filtrosimple from '../Filtros/FiltroPeriodoSimpleAcumulado';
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

import { DataContext } from "../Comunes/AuthProvider";


//Google Analytics
var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
//ReactGA.initialize('UA-8757140-5');
// ReactGA.initialize(CodigoGoogleAnalytics);
// ReactGA.pageview(window.location.pathname);
const CURRENT_PAGE = "EjecutivoCuadroMensualAcumulado"
export default class EjCuadroAcumulado extends React.Component {
    static contextType = DataContext;

    constructor(props) {
        super(props);
        this.state = {
            resultado: []
            , resultadototales: []
            , resultadogransector: []
            , dAnioInicioFiltro: ""
            , dMesInicioFiltro: ""
            , dAnioFinFiltro: ""
            , dMesFinFiltro: ""
            , dProcesoFiltro: CURRENT_PAGE
            , dPaisFiltro: ""
            , dPaisDescripcionFiltro: ""
            , dRegionFiltro: ""
            , dRegionDescripcionFiltro: ""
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
                , ProcesoFiltroURL: ""
                , AnioInicioFiltroURL: ""
                , MesInicioFiltroURL: ""
                , AnioFinFiltroURL: ""
                , MesFinFiltroURL: ""
                , PaisFiltroURL: ""
                , RegionFiltroURL: ""
                , filtro_page_path: ""
                , filtro_page_direccion: ""
                , filtroAnio: ""
            }],
            audit: {},
            paramsUrl: {},
            linkVerDetalle: "#",
            isUserInterno: false,
            msgGeneralReporte: ''
        }
        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnDevolverSearch = this.fnDevolverSearch.bind(this);
        this.fnChangeControl = this.fnChangeControl.bind(this);




    }

    fnConsultarFiltros = (pFlag, params) => {
        if (params != 'init')
            fnRegistrarAuditoriaConsulta(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_BUSCAR, this.state.paramsUrl);
        // pFlag "C"=consulta   "I"=inicial
        const auth = this.context;
        const url = `${API_URL}Exportaciones`;
        var vAnioInicial = this.state.paramsUrl.filtro_anioinicio;      // document.getElementById("FIL_anioinicio").value;
        var vMesInicial = this.state.paramsUrl.filtro_mesinicio;        //document.getElementById("FIL_mesinicio").value;
        var vAnioFinal = this.state.paramsUrl.filtro_aniofin;           //document.getElementById("FIL_aniofin").value;
        var vMesFinal = this.state.paramsUrl.filtro_mesfin;             //document.getElementById("FIL_mesfin").value;
        var vPais = this.state.paramsUrl.filtro_pais;                   //document.getElementById("FIL_pais").value;
        var vRegion = this.state.paramsUrl.filtro_region;               //document.getElementById("FIL_region").value;
        let vPaisDescripcion = "TODOS";
        let vRegionDescripcion = "TODOS";

        let x = parseInt(vAnioInicial);
        let y = parseInt(vAnioFinal);
        if (x > y) {
            return alert("La fecha inicial es mayor a la fecha final.");
        }

        let comboPais = document.getElementById("FIL_pais");
        if (comboPais.selectedIndex != -1) {
            vPaisDescripcion = comboPais.options[comboPais.selectedIndex].text;
        }

        let comboRegion = document.getElementById("FIL_region");
        if (comboRegion.selectedIndex != -1) {
            vRegionDescripcion = comboRegion.options[comboRegion.selectedIndex].text;
        }


        if (parseFloat(vAnioInicial + vMesInicial) >= parseFloat(ACTUALIZADO_AL_ANIO + ACTUALIZADO_AL_MES)) {
            alert("El periodo de análisis no puede ser mayor a " + ACTUALIZADO_AL_MES_F + "/" + ACTUALIZADO_AL_ANIO);
            return;
        }


        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                "TIPOCONSULTA": CURRENT_PAGE
                , Anio1Consulta: vAnioInicial
                , Mes1Consulta: vMesInicial
                , Anio2Consulta: vAnioFinal
                , Mes2Consulta: vMesFinal
                , PaisConsulta: vPais == "" ? "00" : vPais
                , UbigeoConsulta: vRegion == "" ? "00" : vRegion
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
                    this.setState({ dProcesoFiltro: CURRENT_PAGE });
                    this.setState({ dAnioInicioFiltro: vAnioInicial });
                    this.setState({ dMesInicioFiltro: vMesInicial });
                    this.setState({ dAnioFinFiltro: vAnioFinal });
                    this.setState({ dMesFinFiltro: vMesFinal });
                    this.setState({ dPaisFiltro: vPais });
                    this.setState({ dPaisDescripcionFiltro: vPaisDescripcion });
                    this.setState({ dRegionFiltro: vRegion });
                    this.setState({ dRegionDescripcionFiltro: vRegionDescripcion });


                    // var data = []
                    // data.push({
                    //     sPageCurrent: CURRENT_PAGE,
                    //     sAnioInicio: vAnioInicial,
                    //     sMesInicio: vMesInicial,
                    //     sAnioFin: vAnioFinal,
                    //     sMesFin: vMesFinal,
                    //     sPaisFiltro: vPais,
                    //     sRegionFiltro: vRegion,
                    //     sSectorCodigo: this.state.valoresURL[0].sectorcodigoURL
                    // })
                    // auth.setDataNavigation(data)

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

    fnDevolverSearch(pSector, pMes, pAnio, pSectorDescripcion, pProcesoFiltro, pAnioInicioFiltro, pMesInicioFiltro, pAnioFinFiltro, pMesFinFiltro, pPaisFiltro, pRegionFiltro, pPaisDescripcionFiltro, pRegionDescripcionFiltro) {

        var vURL = decodeURIComponent(this.props.location.search.substring(1)); vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageDireccion, dataURL.DIRECCION_SIGUIENTE);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnioInicioFiltro, this.state.paramsUrl.filtro_anioinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesInicioFiltro, this.state.paramsUrl.filtro_mesinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesFinFiltro, this.state.paramsUrl.filtro_mesfin);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnioFinFiltro, this.state.paramsUrl.filtro_aniofin);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRegionFiltro, this.state.paramsUrl.filtro_region);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisFiltro, this.state.paramsUrl.filtro_pais);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRegionDescripcionFiltro, this.state.paramsUrl.filtro_region_descripcion);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisDescripcionFiltro, this.state.paramsUrl.filtro_pais_descripcion);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnio, pAnio);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iSector, pSector);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iSectorDescripcion, pSectorDescripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPagePath, this.state.paramsUrl.filtro_page_path);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageNivel, parseInt(this.state.paramsUrl.filtro_page_nivel, 0) + 1);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageDireccion, dataURL.DIRECCION_SIGUIENTE);



        return encodeURIComponent(vURL);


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
        } else {
            var vUSUARIO = datosSession.username;
            var vCODIGO_OPCION = "REPORTES";
            var vCODIGO_PAGINA = "EXP_EJE_CUADRO_ACUMULADO";
            var vCODIGO_SUBPAGINA = "";

            let audit = {
                vUSUARIO,
                vCODIGO_OPCION,
                vCODIGO_PAGINA,
                vCODIGO_SUBPAGINA,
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

                filtro_anioinicio: dataPage.pAnioInicioFiltro == undefined ? String(parseInt(ACTUALIZADO_AL_ANIO) - 1) : dataPage.pAnioInicioFiltro
                , filtro_aniofin: dataPage.pAnioFinFiltro == undefined ? ACTUALIZADO_AL_ANIO : dataPage.pAnioFinFiltro
                , filtro_mesinicio: dataPage.pMesInicioFiltro == undefined ? "01" : dataPage.pMesInicioFiltro
                , filtro_mesfin: dataPage.pMesFinFiltro == undefined ? ACTUALIZADO_AL_MES_F : dataPage.pMesFinFiltro
                , filtro_region: dataPage.pRegionFiltro == undefined ? "" : dataPage.pRegionFiltro
                , filtro_pais: dataPage.pPaisFiltro == undefined ? "" : dataPage.pPaisFiltro
                , filtro_region_descripcion: dataPage.pRegionDescripcionFiltro == undefined ? "TODOS" : dataPage.pRegionDescripcionFiltro
                , filtro_pais_descripcion: dataPage.pPaisDescripcionFiltro == undefined ? "TODOS" : dataPage.pPaisDescripcionFiltro

                , filtro_page_nivel: 0
                , filtro_page_path: "ejcuadroacumulado"
                , filtro_page_direccion: dataPage.pPageDireccion == undefined ? dataURL.DIRECCION_SIGUIENTE : dataPage.pPageDireccion
                , filtroAnio: dataPage.pAnio
            }
            this.setState({
                audit,
                paramsUrl
            }, async () => {
                this.fnConsultarFiltros("I", 'init');
            });

            setTimeout(function () {


                /* Ponga todo su código aquí, que desea ejecutar después de un tiempo de retraso. */
                /* alert("La alerta se muestra después de 5 segundos de retraso.") */
            }, 5000);


            fnRegistrarAuditoriaGlobal(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);
            this.fnObtenerLinkVerDetalle();
            this.fnIsUserInterno();
            this.fnObtenerParametroMsgGeneralReporte();
        }


    }

    fnObtenerLinkVerDetalle() {
        const url = `${API_URL}Comunes/ObtenerParametroDetalleCuadroAcumulado`;

        axios.post(url
            , { headers: { 'Accept': 'application/json' } })
            .then((data) => {
                this.setState({ "linkVerDetalle": data.data.vResult.VALOR });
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

    fnObtenerParametroMsgGeneralReporte() {
        const url = `${API_URL}Comunes/ObtenerParametroMensajeGeneralReporte`;

        axios.post(url
            , { headers: { 'Accept': 'application/json' } })
            .then((data) => {

                this.setState({ "msgGeneralReporte": data.data.vResult.VALOR });
            })
            .catch(function (error) {

                alert('Error de comunicación');
            });
    }

    fnChangeControl(e) {
        let datafilter = this.state.paramsUrl;


        if (e.target.id == "FIL_anioinicio")
            datafilter.filtro_anioinicio = e.target.value;
        else if (e.target.id == "FIL_mesinicio")
            datafilter.filtro_mesinicio = e.target.value;
        else if (e.target.id == "FIL_aniofin")
            datafilter.filtro_aniofin = e.target.value;
        else if (e.target.id == "FIL_mesfin")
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

        var sProcesoFiltro = this.state.dProcesoFiltro;
        var sAnioInicioFiltro = this.state.paramsUrl.filtro_anioinicio;
        var sMesInicioFiltro = this.state.paramsUrl.filtro_mesinicio;
        var sAnioFinFiltro = this.state.paramsUrl.filtro_aniofin;
        var sMesFinFiltro = this.state.paramsUrl.filtro_mesfin;
        var sPaisFiltro = this.state.paramsUrl.filtro_pais;
        var sRegionFiltro = this.state.paramsUrl.filtro_region;
        var sPaisFiltroDescripcion = this.state.paramsUrl.filtro_pais_descripcion;
        var sRegionFiltroDescripcion = this.state.paramsUrl.filtro_region_descripcion;

        return (
            <React.Fragment>
                <HeaderReportesB></HeaderReportesB>
                <MenuLateral></MenuLateral>

                <section style={NP1ESTILOS} className="content-wrapper">
                    <div className="content-header">
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    <h1 className="m-0 text-dark">Cuadro Acumulado</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Exportaciones - Ejecutivo</li>
                                        <li className="breadcrumb-item active">Cuadro acumulado</li>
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
                            <Filtrosimple paramsUrl={this.state.paramsUrl} fnChangeControl={this.fnChangeControl} ValoresURL={this.state.valoresURL[0]} />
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
                                        vURL={this.state.audit.vURL}
                                        hidden={this.state.Ocultar}>
                                        <ReactHTMLTableToExcel className="btn btn-success" table="tblCuadroAcumuladoEXCEL" filename="RptCuadroAcumulado" sheet="Sheet" buttonText="Exportar a Excel" />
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
                                </div>
                                {this.state.isUserInterno ?
                                    (<div className="row">
                                        <div className="row col-sm-9">
                                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                            <a style={{ borderBottom: '1px solid currentColor' }} href={this.state.linkVerDetalle}>Ver Detalle</a>
                                        </div>
                                    </div>) : ('')
                                }
                                <hr />
                                <div className="table-responsive" id="resultadoBusqueda">
                                    <table id="tblCuadroAcumulado" className="table table-bordered">
                                        <thead>
                                            {this.state.resultadototales.map(resu =>
                                                <tr key="01" >
                                                    <th scope="col">SECTOR</th>
                                                    <th scope="col">&nbsp;</th>
                                                    <th scope="col">{FN_DEVOLVER_MES_LETRAS(resu.MESANTERIOR.split("-")[0]).toUpperCase().substr(0, 3)}-{FN_DEVOLVER_MES_LETRAS(resu.MESANTERIOR.split("-")[1]).toUpperCase().substr(0, 3)} {resu.ANIOANTERIOR}</th>
                                                    <th scope="col">&nbsp;</th>
                                                    <th scope="col">{FN_DEVOLVER_MES_LETRAS(resu.MESACTUAL.split("-")[0]).toUpperCase().substr(0, 3)}-{FN_DEVOLVER_MES_LETRAS(resu.MESACTUAL.split("-")[1]).toUpperCase().substr(0, 3)} {resu.ANIOACTUAL} </th>
                                                    <th scope="col">VAR % {resu.ANIOACTUAL}/{resu.ANIOANTERIOR}</th>
                                                </tr>
                                            )}
                                        </thead>
                                        <tbody>
                                            {this.state.resultado.map(resu =>
                                                <tr key={resu.INDICE + resu.TIPOREGISTRO} >

                                                    <td className={(resu.TIPOREGISTRO == "TS" && resu.TIPO_MONTO == "T") ? "table_td_text_2" : (resu.TIPOREGISTRO == "MS" && resu.TIPO_MONTO == "N") ? "table_td_text" : ""}>{(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? '\xa0\xa0\xa0\xa0\xa0\xa0' + FN_LETRA_CAPITAL(resu.SECTOR) : resu.SECTOR} </td>
                                                    <td>{(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ?
                                                        <React.Fragment>
                                                            <Link to={{ pathname: "/detsecacuxpartida", search: this.fnDevolverSearch(`${resu.TIPOREGISTRO}${resu.SECTORCODIGO}`, `${resu.MESANTERIOR}`, `${resu.ANIOANTERIOR}`, `${resu.SECTOR}`, `${sProcesoFiltro}`, `${sAnioInicioFiltro}`, `${sMesInicioFiltro}`, `${sAnioFinFiltro}`, `${sMesFinFiltro}`, `${sPaisFiltro}`, `${sRegionFiltro}`, `${sPaisFiltroDescripcion}`, `${sRegionFiltroDescripcion}`) }}  >[Part]</Link>
                                                            {sPaisFiltro == '' ?
                                                                (<Link to={{ pathname: "/detsecacuxpais", search: this.fnDevolverSearch(`${resu.TIPOREGISTRO}${resu.SECTORCODIGO}`, `${resu.MESANTERIOR}`, `${resu.ANIOANTERIOR}`, `${resu.SECTOR}`, `${sProcesoFiltro}`, `${sAnioInicioFiltro}`, `${sMesInicioFiltro}`, `${sAnioFinFiltro}`, `${sMesFinFiltro}`, `${sPaisFiltro}`, `${sRegionFiltro}`, `${sPaisFiltroDescripcion}`, `${sRegionFiltroDescripcion}`) }}  >[País]</Link>)
                                                                : ('')}
                                                            {<Link to={{ pathname: "/detsecacuxempresa", search: this.fnDevolverSearch(`${resu.TIPOREGISTRO}${resu.SECTORCODIGO}`, `${resu.MESANTERIOR}`, `${resu.ANIOANTERIOR}`, `${resu.SECTOR}`, `${sProcesoFiltro}`, `${sAnioInicioFiltro}`, `${sMesInicioFiltro}`, `${sAnioFinFiltro}`, `${sMesFinFiltro}`, `${sPaisFiltro}`, `${sRegionFiltro}`, `${sPaisFiltroDescripcion}`, `${sRegionFiltroDescripcion}`) }}  >[Empr]</Link>}
                                                        </React.Fragment> : ""}
                                                    </td>
                                                    <td className={(resu.TIPOREGISTRO == "TS" && resu.TIPO_MONTO == "T") ? "table_td_right3" : (resu.TIPOREGISTRO == "MS" && resu.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ANTERIOR, 2, "N")}</td>
                                                    <td>{(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ?
                                                        <React.Fragment>
                                                            <Link to={{ pathname: "/detsecacuxpartida", search: this.fnDevolverSearch(`${resu.TIPOREGISTRO}${resu.SECTORCODIGO}`, `${resu.MESACTUAL}`, `${resu.ANIOACTUAL}`, `${resu.SECTOR}`, `${sProcesoFiltro}`, `${sAnioInicioFiltro}`, `${sMesInicioFiltro}`, `${sAnioFinFiltro}`, `${sMesFinFiltro}`, `${sPaisFiltro}`, `${sRegionFiltro}`, `${sPaisFiltroDescripcion}`, `${sRegionFiltroDescripcion}`) }}  >[Part]</Link>
                                                            {sPaisFiltro == '' ?
                                                                (<Link to={{ pathname: "/detsecacuxpais", search: this.fnDevolverSearch(`${resu.TIPOREGISTRO}${resu.SECTORCODIGO}`, `${resu.MESACTUAL}`, `${resu.ANIOACTUAL}`, `${resu.SECTOR}`, `${sProcesoFiltro}`, `${sAnioInicioFiltro}`, `${sMesInicioFiltro}`, `${sAnioFinFiltro}`, `${sMesFinFiltro}`, `${sPaisFiltro}`, `${sRegionFiltro}`, `${sPaisFiltroDescripcion}`, `${sRegionFiltroDescripcion}`) }}  >[País]</Link>)
                                                                : ('')}
                                                            {<Link to={{ pathname: "/detsecacuxempresa", search: this.fnDevolverSearch(`${resu.TIPOREGISTRO}${resu.SECTORCODIGO}`, `${resu.MESACTUAL}`, `${resu.ANIOACTUAL}`, `${resu.SECTOR}`, `${sProcesoFiltro}`, `${sAnioInicioFiltro}`, `${sMesInicioFiltro}`, `${sAnioFinFiltro}`, `${sMesFinFiltro}`, `${sPaisFiltro}`, `${sRegionFiltro}`, `${sPaisFiltroDescripcion}`, `${sRegionFiltroDescripcion}`) }}  >[Empr]</Link>}
                                                        </React.Fragment> : ""}
                                                    </td>
                                                    <td className={(resu.TIPOREGISTRO == "TS" && resu.TIPO_MONTO == "T") ? "table_td_right3" : (resu.TIPOREGISTRO == "MS" && resu.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ACTUAL, 2, "N")}</td>
                                                    <td className={(resu.TIPOREGISTRO == "TS" && resu.TIPO_MONTO == "T") ? "table_td_right3" : (resu.TIPOREGISTRO == "MS" && resu.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO_VAR_FOB(resu.TOTAL_FOB_VAR)}</td>

                                                    {/* <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "" : "table_td_text"}>{(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? FN_LETRA_CAPITAL(resu.SECTOR) : resu.SECTOR} </td>
                                                    <td>{(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? <React.Fragment><Link to={{ pathname: "/detsecacuxpartida", search: this.fnDevolverSearch(`${resu.TIPOREGISTRO}${resu.SECTORCODIGO}`, `${resu.MESANTERIOR}`, `${resu.ANIOANTERIOR}`, `${resu.SECTOR}`) }}  >[Part]</Link><Link to={{ pathname: "/detsecacuxpais", search: this.fnDevolverSearch(`${resu.TIPOREGISTRO}${resu.SECTORCODIGO}`, `${resu.MESANTERIOR}`, `${resu.ANIOANTERIOR}`, `${resu.SECTOR}`) }}  >[País]</Link>{<Link to={{ pathname: "/detsecacuxempresa", search: this.fnDevolverSearch(`${resu.TIPOREGISTRO}${resu.SECTORCODIGO}`, `${resu.MESANTERIOR}`, `${resu.ANIOANTERIOR}`, `${resu.SECTOR}`) }}  >[Empr]</Link>}</React.Fragment> : ""}</td>
                                                    <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "table_td_right" : "table_td_right2"}  >{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ANTERIOR, 2, "N")}</td>
                                                    <td>{(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? <React.Fragment><Link to={{ pathname: "/detsecacuxpartida", search: this.fnDevolverSearch(`${resu.TIPOREGISTRO}${resu.SECTORCODIGO}`, `${resu.MESACTUAL}`, `${resu.ANIOACTUAL}`, `${resu.SECTOR}`) }}  >[Part]</Link><Link to={{ pathname: "/detsecacuxpais", search: this.fnDevolverSearch(`${resu.TIPOREGISTRO}${resu.SECTORCODIGO}`, `${resu.MESACTUAL}`, `${resu.ANIOACTUAL}`, `${resu.SECTOR}`) }}  >[País]</Link>{<Link to={{ pathname: "/detsecacuxempresa", search: this.fnDevolverSearch(`${resu.TIPOREGISTRO}${resu.SECTORCODIGO}`, `${resu.MESACTUAL}`, `${resu.ANIOACTUAL}`, `${resu.SECTOR}`) }}  >[Empr]</Link>}</React.Fragment> : ""}</td>
                                                    <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "table_td_right" : "table_td_right2"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ACTUAL, 2, "N")}</td>
                                                    <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "table_td_right" : "table_td_right2"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_VAR, 2, "S")}</td> */}

                                                </tr>
                                            )}
                                            {this.state.resultadototales.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "" : "table_td_text_2"}>{resu.SECTOR}</td>
                                                    <td>&nbsp;</td>
                                                    {/* LRZD 20022020 */}
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ANTERIOR, 2, "N")}</td>
                                                    <td>&nbsp;</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ACTUAL, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO_VAR_FOB(resu.TOTAL_FOB_VAR)}</td>
                                                </tr>
                                            )}
                                            <tr><td colSpan="6" className="table_border_bottom_red">&nbsp;</td></tr>
                                            {this.state.resultadototales.map(resu =>
                                                <tr key="sector2">
                                                    <td className="table_th_titulo">SECTOR</td>
                                                    <td>&nbsp;</td>
                                                    <td className="table_th_titulo">{FN_DEVOLVER_MES_LETRAS(resu.MESANTERIOR.split("-")[0]).toUpperCase().substr(0, 3)}-{FN_DEVOLVER_MES_LETRAS(resu.MESANTERIOR.split("-")[1]).toUpperCase().substr(0, 3)} {resu.ANIOANTERIOR}</td>
                                                    <td>&nbsp;</td>
                                                    <td className="table_th_titulo">{FN_DEVOLVER_MES_LETRAS(resu.MESACTUAL.split("-")[0]).toUpperCase().substr(0, 3)}-{FN_DEVOLVER_MES_LETRAS(resu.MESACTUAL.split("-")[1]).toUpperCase().substr(0, 3)} {resu.ANIOACTUAL} </td>
                                                    <td className="table_th_titulo">VAR % {resu.ANIOACTUAL}/{resu.ANIOANTERIOR}</td>
                                                </tr>
                                            )}
                                            {this.state.resultadogransector.map(resuGS =>
                                                <tr key={resuGS.SECTORCODIGO}>
                                                    <td>{'\xa0\xa0\xa0\xa0\xa0\xa0' + FN_LETRA_CAPITAL(resuGS.SECTOR)}</td>
                                                    <td>
                                                        <React.Fragment>
                                                            <Link to={{ pathname: "/detsecacuxpartida", search: this.fnDevolverSearch(`${resuGS.TIPOREGISTRO}${resuGS.SECTORCODIGO}`, `${resuGS.MESANTERIOR}`, `${resuGS.ANIOANTERIOR}`, `${resuGS.SECTOR}`, `${sProcesoFiltro}`, `${sAnioInicioFiltro}`, `${sMesInicioFiltro}`, `${sAnioFinFiltro}`, `${sMesFinFiltro}`, `${sPaisFiltro}`, `${sRegionFiltro}`) }}  >[Part]</Link>
                                                            {sPaisFiltro == '' ?
                                                                (<Link to={{ pathname: "/detsecacuxpais", search: this.fnDevolverSearch(`${resuGS.TIPOREGISTRO}${resuGS.SECTORCODIGO}`, `${resuGS.MESANTERIOR}`, `${resuGS.ANIOANTERIOR}`, `${resuGS.SECTOR}`, `${sProcesoFiltro}`, `${sAnioInicioFiltro}`, `${sMesInicioFiltro}`, `${sAnioFinFiltro}`, `${sMesFinFiltro}`, `${sPaisFiltro}`, `${sRegionFiltro}`) }}  >[País]</Link>)
                                                                : ('')}
                                                            {<Link to={{ pathname: "/detsecacuxempresa", search: this.fnDevolverSearch(`${resuGS.TIPOREGISTRO}${resuGS.SECTORCODIGO}`, `${resuGS.MESANTERIOR}`, `${resuGS.ANIOANTERIOR}`, `${resuGS.SECTOR}`, `${sProcesoFiltro}`, `${sAnioInicioFiltro}`, `${sMesInicioFiltro}`, `${sAnioFinFiltro}`, `${sMesFinFiltro}`, `${sPaisFiltro}`, `${sRegionFiltro}`) }}  >[Empr]</Link>}
                                                        </React.Fragment>
                                                    </td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_ANTERIOR, 2, "N")}</td>
                                                    <td>
                                                        <React.Fragment>
                                                            <Link to={{ pathname: "/detsecacuxpartida", search: this.fnDevolverSearch(`${resuGS.TIPOREGISTRO}${resuGS.SECTORCODIGO}`, `${resuGS.MESACTUAL}`, `${resuGS.ANIOACTUAL}`, `${resuGS.SECTOR}`, `${sProcesoFiltro}`, `${sAnioInicioFiltro}`, `${sMesInicioFiltro}`, `${sAnioFinFiltro}`, `${sMesFinFiltro}`, `${sPaisFiltro}`, `${sRegionFiltro}`) }}  >[Part]</Link>
                                                            {sPaisFiltro == '' ?
                                                                (<Link to={{ pathname: "/detsecacuxpais", search: this.fnDevolverSearch(`${resuGS.TIPOREGISTRO}${resuGS.SECTORCODIGO}`, `${resuGS.MESACTUAL}`, `${resuGS.ANIOACTUAL}`, `${resuGS.SECTOR}`, `${sProcesoFiltro}`, `${sAnioInicioFiltro}`, `${sMesInicioFiltro}`, `${sAnioFinFiltro}`, `${sMesFinFiltro}`, `${sPaisFiltro}`, `${sRegionFiltro}`) }}  >[País]</Link>)
                                                                : ('')}
                                                            {<Link to={{ pathname: "/detsecacuxempresa", search: this.fnDevolverSearch(`${resuGS.TIPOREGISTRO}${resuGS.SECTORCODIGO}`, `${resuGS.MESACTUAL}`, `${resuGS.ANIOACTUAL}`, `${resuGS.SECTOR}`, `${sProcesoFiltro}`, `${sAnioInicioFiltro}`, `${sMesInicioFiltro}`, `${sAnioFinFiltro}`, `${sMesFinFiltro}`, `${sPaisFiltro}`, `${sRegionFiltro}`) }}  >[Empr]</Link>}
                                                        </React.Fragment></td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_ACTUAL, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO_VAR_FOB(resuGS.TOTAL_FOB_VAR)}</td>
                                                </tr>
                                            )}
                                            {this.state.resultadototales.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    <td className="table_td_text_2">{resu.SECTOR}</td>
                                                    <td>&nbsp;</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ANTERIOR, 2, "N")}</td>
                                                    <td>&nbsp;</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ACTUAL, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO_VAR_FOB(resu.TOTAL_FOB_VAR)}</td>
                                                </tr>
                                            )}
                                        </tbody>
                                        <tfoot>
                                        </tfoot>
                                    </table>

                                    <br></br>
                                    <br></br>

                                    <table id="tblCuadroAcumuladoEXCEL" hidden={true} className="table table-bordered">
                                        <thead>
                                            {this.state.resultadototales.map(resu =>
                                                <tr key="01" >
                                                    <th scope="col">SECTOR</th>
                                                    <th scope="col">{FN_DEVOLVER_MES_LETRAS(resu.MESANTERIOR.split("-")[0]).toUpperCase().substr(0, 3)}-{FN_DEVOLVER_MES_LETRAS(resu.MESANTERIOR.split("-")[1]).toUpperCase().substr(0, 3)} {resu.ANIOANTERIOR}</th>
                                                    <th scope="col">{FN_DEVOLVER_MES_LETRAS(resu.MESACTUAL.split("-")[0]).toUpperCase().substr(0, 3)}-{FN_DEVOLVER_MES_LETRAS(resu.MESACTUAL.split("-")[1]).toUpperCase().substr(0, 3)} {resu.ANIOACTUAL} </th>
                                                    <th scope="col">VAR % {resu.ANIOACTUAL}/{resu.ANIOANTERIOR}</th>
                                                </tr>
                                            )}
                                        </thead>
                                        <tbody>
                                            {this.state.resultado.map(resu =>
                                                <tr key={resu.INDICE + resu.TIPOREGISTRO} >
                                                    <td className={(resu.TIPOREGISTRO == "TS" && resu.TIPO_MONTO == "T") ? "table_td_text_2" : (resu.TIPOREGISTRO == "MS" && resu.TIPO_MONTO == "N") ? "table_td_text" : ""}>{(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? '\xa0\xa0\xa0\xa0\xa0\xa0' + FN_LETRA_CAPITAL(resu.SECTOR) : resu.SECTOR} </td>
                                                    <td className={(resu.TIPOREGISTRO == "TS" && resu.TIPO_MONTO == "T") ? "table_td_right3" : (resu.TIPOREGISTRO == "MS" && resu.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ANTERIOR, 2, "N")}</td>
                                                    <td className={(resu.TIPOREGISTRO == "TS" && resu.TIPO_MONTO == "T") ? "table_td_right3" : (resu.TIPOREGISTRO == "MS" && resu.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ACTUAL, 2, "N")}</td>
                                                    <td className={(resu.TIPOREGISTRO == "TS" && resu.TIPO_MONTO == "T") ? "table_td_right3" : (resu.TIPOREGISTRO == "MS" && resu.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_VAR, 2, "S")}</td>
                                                </tr>
                                            )}
                                            {this.state.resultadototales.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "" : "table_td_text_2"}>{resu.SECTOR}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ANTERIOR, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ACTUAL, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_VAR, 2, "S")}</td>
                                                </tr>
                                            )}
                                            <tr><td colSpan="6" className="table_border_bottom_red">&nbsp;</td></tr>
                                            {this.state.resultadototales.map(resu =>
                                                <tr key="sector2">
                                                    <td className="table_th_titulo">SECTOR</td>
                                                    <td className="table_th_titulo">{FN_DEVOLVER_MES_LETRAS(resu.MESANTERIOR.split("-")[0]).toUpperCase().substr(0, 3)}-{FN_DEVOLVER_MES_LETRAS(resu.MESANTERIOR.split("-")[1]).toUpperCase().substr(0, 3)} {resu.ANIOANTERIOR}</td>
                                                    <td className="table_th_titulo">{FN_DEVOLVER_MES_LETRAS(resu.MESACTUAL.split("-")[0]).toUpperCase().substr(0, 3)}-{FN_DEVOLVER_MES_LETRAS(resu.MESACTUAL.split("-")[1]).toUpperCase().substr(0, 3)} {resu.ANIOACTUAL} </td>
                                                    <td className="table_th_titulo">VAR % {resu.ANIOACTUAL}/{resu.ANIOANTERIOR}</td>
                                                </tr>
                                            )}
                                            {this.state.resultadogransector.map(resuGS =>
                                                <tr key={resuGS.SECTORCODIGO}>
                                                    <td>{'\xa0\xa0\xa0\xa0\xa0\xa0' + FN_LETRA_CAPITAL(resuGS.SECTOR)}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_ANTERIOR, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_ACTUAL, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_VAR, 2, "S")}</td>
                                                </tr>
                                            )}
                                            {this.state.resultadototales.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    <td className="table_td_text_2">{resu.SECTOR}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ANTERIOR, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ACTUAL, 2, "N")}</td>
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
