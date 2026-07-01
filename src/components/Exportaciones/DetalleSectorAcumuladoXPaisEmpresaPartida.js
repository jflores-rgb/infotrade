import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { API_URL, CANTIDAD_REGITROS_X_PAGINA, SEPARADOR, FN_FORMATEAR_NUMERO, FN_DEVOLVER_MES_LETRAS, FN_FORMATEAR_NUMERO_VAR_FOB } from '../../Constantes';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, FN_DEVOLVER_PATH_PARAM, dataURL, FN_UPDATE_OBJ_PARAM, FN_DEVOLVER_OBJ_PARAM, ACTUALIZADO_AL_DIA, GOOGLE_ANALYTICS_CODE, FN_RECUPERA_TOKEN, ACTUALIZADO_AL_MES, FN_LETRA_CAPITAL, ACTUALIZADO_AL_ANIO, NP1ESTILOS, FN_RECUPERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03 } from '../../Constantes';
import Filtro from '../Filtros/FiltroPeriodoSimpleAcumulado_SectorCompleto';
import TituloData from '../Comunes/TituloData';
import ParamsData from '../Comunes/Params';
import LabelFiltro from '../Comunes/LabelFiltro';
import Paginacion from '../Comunes/Paginacion';
import HeaderReportesB from '../Comunes/HeaderReportesB';
import FooterSesion from '../Comunes/FooterSesion';
import MenuLateral from '../Comunes/MenuLateral';
import $ from "jquery";
import { json2excel } from '../../utils/json2excel';
import { BrowserRouter as Router, Link } from "react-router-dom";
import ReactHTMLTableToExcel from 'react-html-table-to-excel';
//Google Analytics
import ReactGA from 'react-ga';

//Google Analytics
var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
//ReactGA.initialize('UA-8757140-5');
// ReactGA.initialize(CodigoGoogleAnalytics);
// ReactGA.pageview(window.location.pathname);

export default class DetalleSectorAcumuladoXPaisEmpresaPartida extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            resultado: []
            , resultadototales: []
            , valoresURL: [{
                mesinicioURL: ""
                , mesfinURL: ""
                , anioinicioURL: ""
                , partidaURL: ""
                , partidadescripcionURL: ""
                , paiscodigoURL: ""
                , paisdescripcionURL: ""
                , empresacodigoURL: ""
                , empresadescripcionURL: ""
                , sectorcodigoURL: ""
                , sectordescripcionURL: ""
            }]
            , filtro_anioinicio: ""
            , filtro_mesinicio: ""
            , filtro_mesfin: ""
            , filtro_empresa: ""
            , filtro_empresadescripcion: ""
            , filtro_paiscodigo: ""
            , filtro_paisdescripcion: ""
            , filtro_sectorcodigo: ""
            , filtro_sectordescripcion: ""
            , Ocultar: true
            , dRegresar: "Volver >>>"
            , audit: {}
            , paramsUrl: {
                filtro_sector: ""
                , filtro_anioinicio: ""
                , filtro_mesinicio: ""
                , filtro_mesfin: ""
                , filtro_sectorcompleto: ""
                , filtro_region: ""
                , filtro_pais: ""
                , filtro_paisdescripcion: ""
                , filtro_partida: ""
                , filtro_partidadescripcion: ""
                , filtro_ruc: ""
                , filtro_rucdescripcion: ""
                , filtro_region_descripcion: ""
                , filtro_pais_descripcion: ""
                , filtro_opcion: ""
                , filtro_periodo: ""
                , filtro_anio: ""
            },
        }
        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnDevolverSearch = this.fnDevolverSearch.bind(this);
        this.fnChangeControl = this.fnChangeControl.bind(this);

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
            var datosAuditoria = FN_RECUPERA_AUDITORIA();
            datosAuditoria.CODIGO_SUBPAGINA = "EXP_EJE_CUADRO_ACUMULADO_PAIS_EMP_PART";

            // //Google Analytics
            // var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
            // //ReactGA.initialize('UA-8757140-5');
            ReactGA.initialize(CodigoGoogleAnalytics);
            // ReactGA.pageview(window.location.pathname + window.location.search + datosAuditoria.USUARIO);
            let audit = {
                vUSUARIO: datosAuditoria.USUARIO,
                vCODIGO_OPCION: datosAuditoria.CODIGO_OPCION,
                vCODIGO_PAGINA: datosAuditoria.CODIGO_PAGINA,
                vCODIGO_SUBPAGINA: datosAuditoria.CODIGO_SUBPAGINA,
                vURL: `${API_URL}user/RegistrarAuditoria`
            }
            var vURL = decodeURIComponent(this.props.location.search.substring(1));
            let dataPage = FN_DEVOLVER_OBJ_PARAM(vURL);
            debugger
            var paramsUrl = {
                filtro_anioinicio: dataPage.pAnioInicioFiltro
                , filtro_anio: dataPage.pAnio
                , filtro_aniofin: dataPage.pAnioFinFiltro
                , filtro_mesinicio: dataPage.pMesInicioFiltro
                , filtro_mesfin: dataPage.pMesFinFiltro
                , filtro_sectorcompleto: dataPage.pSectorDescripcion
                , filtro_sector: dataPage.pSector
                , filtro_region: dataPage.pRegionFiltro
                , filtro_pais: dataPage.pPaisFiltro
                , filtro_region_descripcion: dataPage.pRegionDescripcionFiltro
                , filtro_pais_descripcion: dataPage.pPaisDescripcionFiltro
                , filtro_partida: dataPage.pPartidaFiltro
                , filtro_partidadescripcion: dataPage.pPartidaDescripcionFiltro
                , filtro_ruc: dataPage.pRucFiltro
                , filtro_rucdescripcion: dataPage.pRucDescripcionFiltro
                , filtro_page_nivel: dataPage.pPageNivel
                , filtro_page_path: FN_DEVOLVER_PATH_PARAM(dataPage.pPagePath, "detsecacuxpaisemprpartida", dataPage.pPageNivel, dataPage.pPageDireccion)
                , filtro_page_direccion: dataPage.pPageDireccion == undefined ? dataURL.DIRECCION_SIGUIENTE : dataPage.pPageDireccion
            }
            this.setState({
                paramsUrl,
                audit
            }, async () => {
                this.fnConsultarFiltros("1", "I", 'init');
            });
            // this.fnConsultarFiltros("1", "I");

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

    fnConsultarFiltros = (pPaginacion, pFlag, params) => {
        if (params != 'init')
            fnRegistrarAuditoriaConsulta(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_BUSCAR, this.state.paramsUrl);
        // pFlag "C"=consulta   "I"=inicial
        const url = `${API_URL}Exportaciones`;
        var vAnioInicial = document.getElementById("FIL_anioinicio").value;
        var vMesInicial = document.getElementById("FIL_mesinicio").value;
        var vMesFinal = document.getElementById("FIL_mesfin").value;
        var vEmpresaCodigo = document.getElementById("FIL_empresacodigo").value;
        var vEmpresaDescripcion = document.getElementById("FIL_empresadescripcion").value;
        var vPaisCodigo = document.getElementById("FIL_paiscodigo").value;
        var vPaisDescripcion = document.getElementById("FIL_paisdescripcion").value;
        var vSectorCodigo = document.getElementById("FIL_sectorcodigo").value;
        var vSectorDescripcion = document.getElementById("FIL_sectordescripcion").value;
        document.getElementById("FIL_paginacion").value = pPaginacion;
        var vIndicePaginacion = document.getElementById("FIL_paginacion").value;

        // if (pFlag == "I"){
        //     var vURL = decodeURIComponent(this.props.location.search.substring(1));
        //     var vValores = vURL.split(SEPARADOR);

        //     if (vValores.length == 9) {
        //         vEmpresaCodigo = vValores[0];
        //         vMesInicial = vValores[1];
        //         vMesFinal = vValores[2];
        //         vAnioInicial = vValores[3];
        //         vEmpresaDescripcion = vValores[4];
        //         vPaisCodigo = vValores[5];
        //         vPaisDescripcion = vValores[6];
        //         vSectorCodigo = vValores[7];
        //         vSectorDescripcion = vValores[8];
        //     }
        // }

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                "TIPOCONSULTA": "EjecutivoCuadroMensualAcumuladoPaisEmpresaPartida"
                , "Anio1Consulta": this.state.paramsUrl.filtro_anio    //vAnioInicial
                , "Mes1Consulta": this.state.paramsUrl.filtro_mesinicio   //vMesInicial
                , "Mes2Consulta": this.state.paramsUrl.filtro_mesfin   //vMesFinal
                , "EmpresaDocumento": this.state.paramsUrl.filtro_ruc   //vEmpresaCodigo
                , "CodigoPaisConsulta": this.state.paramsUrl.filtro_pais   //vPaisCodigo
                , "TipoSector": this.state.paramsUrl.filtro_sector   //vSectorCodigo
                , "IndicePaginacion": vIndicePaginacion

            }
            , { headers: { 'Accept': 'application/json' } })
            .then((data) => {

                this.setState({
                    resultado: data.data.vResult
                    , resultadototales: data.data.vResultTotales
                    // , filtro_anioinicio: vAnioInicial
                    // , filtro_mesinicio: vMesInicial
                    // , filtro_mesfin: vMesFinal
                    // , filtro_empresa: vEmpresaCodigo
                    // , filtro_empresadescripcion: vEmpresaDescripcion
                    // , filtro_paiscodigo: vPaisCodigo
                    // , filtro_paisdescripcion: vPaisDescripcion
                    // , filtro_sectorcodigo: vSectorCodigo
                    // , filtro_sectordescripcion: vSectorDescripcion
                    // , Ocultar : false
                });
                spinner.setAttribute('hidden', '');
            })
            .catch(function (error) {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });
    }
    fnExportaDatos = () => { }

    // fnDevolverSearch(pCodigoPais, pPais, pPartida, pPartidaDescripcion, pEmpresaCodigo, pEmpresaDescripcion, pMes1Consulta, pMes2Consulta, pAnio1Consulta){

    fnDevolverSearch(pPartida, pMesInicio, pMesFin, pAnio, pPartidaDescripcion, pCodigoPais, pPais, pEmpresaCodigo, pEmpresaDescripcion) {
        // var vSeparador = SEPARADOR;
        // var vTrama = "";
        // vTrama = vTrama +
        //     pPartida + vSeparador +
        //     pMesInicio + vSeparador +
        //     pMesFin + vSeparador +
        //     pAnio + vSeparador +
        //     pPartidaDescripcion + vSeparador +
        //     pCodigoPais + vSeparador +
        //     pPais + vSeparador +
        //     pEmpresaCodigo + vSeparador +
        //     pEmpresaDescripcion;
        // return encodeURIComponent(vTrama);

        var vURL = decodeURIComponent(this.props.location.search.substring(1));
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnioInicioFiltro, this.state.paramsUrl.filtro_anioinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesInicioFiltro, this.state.paramsUrl.filtro_mesinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesFinFiltro, this.state.paramsUrl.filtro_mesfin);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnio, this.state.paramsUrl.filtro_anio);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iSector, this.state.paramsUrl.filtro_sector);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iSectorDescripcion, this.state.paramsUrl.filtro_sectorcompleto);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaFiltro, pPartida);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaDescripcionFiltro, pPartidaDescripcion);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPagePath, this.state.paramsUrl.filtro_page_path);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageNivel, parseInt(this.state.paramsUrl.filtro_page_nivel, 0) + 1);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageDireccion, dataURL.DIRECCION_SIGUIENTE);

        return encodeURIComponent(vURL);

    }

    fnChangeControl(e) {
        let datafilter = this.state.paramsUrl;
        if (e.target.id == "FIL_anioinicio")
            datafilter.filtro_anio = e.target.value;
        else if (e.target.id == "FIL_mesinicio")
            datafilter.filtro_mesinicio = e.target.value;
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
        var vFiltro_AnioInicio = this.state.filtro_anio;
        var vFiltro_MesInicio = FN_DEVOLVER_MES_LETRAS(this.state.filtro_mesinicio);
        var vFiltro_MesFin = FN_DEVOLVER_MES_LETRAS(this.state.filtro_mesfin);
        var vFiltro_PaisCodigo = this.state.filtro_paiscodigo;
        var vFiltro_PaisDescripcion = this.state.filtro_paisdescripcion;
        var vFiltro_EmpresaCodigo = this.state.filtro_empresa;
        var vFiltro_EmpresaDescripcion = this.state.filtro_empresadescripcion;
        var vFiltro_Sector = this.state.filtro_sectorcodigo;
        var vFiltro_SectorDescripcion = this.state.filtro_sectordescripcion;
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
                                    <h1 className="m-0 text-dark">Partidas por país empresa partida</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Exportaciones</li>
                                        <li className="breadcrumb-item active">Partidas por país empresa partida</li>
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
                            {/* <ParamsData Params={this.state.paramsUrl} /> */}
                            <Filtro fnChangeControl={this.fnChangeControl} paramsUrl={this.state.paramsUrl} ValoresURL={this.state.valoresURL[0]} />
                            <form>
                                <div className="form-group text-center mt-4">
                                    <button type="button" className="btn btn-danger" id="FPB_consultar" onClick={() => this.fnConsultarFiltros(1)} ><i className="fas fa-search"></i> Consultar</button>
                                    <label
                                        id="paramsAudit"
                                        vUSUARIO={this.state.audit.vUSUARIO}
                                        vCODIGO_OPCION={this.state.audit.vCODIGO_OPCION}
                                        vCODIGO_PAGINA={this.state.audit.vCODIGO_PAGINA}
                                        vCODIGO_SUBPAGINA={this.state.audit.vCODIGO_SUBPAGINA}
                                        vEVENTO={EVENTO_EXPORTAR_A_EXCEL}
                                        vURL={this.state.audit.vURL}
                                        hidden={this.state.Ocultar}>
                                        <ReactHTMLTableToExcel className="btn btn-success" table="tblSectorAcuPaisEmpresaPartEXCEL" filename="RptSectorAcumuladoPaisEmpPart" sheet="Sheet" buttonText="Exportar a Excel" />
                                    </label>
                                    {/* &nbsp;<button type="button" className="btn btn-success" onClick={this.fnExportaDatos}><i className="fas fa-download"></i> Exportar a Excel</button> */}

                                </div>
                                <hr />
                                <div className="row">
                                    <div className="row col-sm-9">
                                        <h3>Resultados de la búsqueda: </h3><p className="float-sm-right">&nbsp;&nbsp;(se muestra en paginación de {CANTIDAD_REGITROS_X_PAGINA} registros)</p>
                                    </div>
                                    {/* <div className="col-sm-6">
                                        <p className="float-sm-right"><strong>Actualizado al: {ACTUALIZADO_AL_DIA} de {FN_LETRA_CAPITAL(FN_DEVOLVER_MES_LETRAS(ACTUALIZADO_AL_MES))} {ACTUALIZADO_AL_ANIO}</strong> (No Incluye Mes en Análisis Preliminar)</p>
                                    </div> */}
                                    <div id="div_puntonavegacion" className="estilo_navegacion">
                                        {/* <b>FILTROS</b>&nbsp;&nbsp;&nbsp; Año: {vFiltro_AnioInicio} | Mes Inicio: {vFiltro_MesInicio} | Mes Fin: {vFiltro_MesFin} | País: {vFiltro_PaisCodigo}-{vFiltro_PaisDescripcion} | Empresa: {vFiltro_EmpresaCodigo}-{vFiltro_EmpresaDescripcion} | Sector: {vFiltro_Sector}-{vFiltro_SectorDescripcion} */}
                                        <LabelFiltro paramsUrl={this.state.paramsUrl} />
                                    </div>
                                </div>

                                <hr />
                                <div className="table-responsive" id="resultadoBusqueda">
                                    <table className="table table-bordered">
                                        <thead>
                                            <tr>
                                                <th scope="col">#</th>
                                                <th scope="col">Detallar</th>
                                                <th scope="col">Partida</th>
                                                <th scope="col">Descripción</th>
                                                <th scope="col">Peso Neto KG</th>
                                                <th scope="col">Valor FOB USD</th>
                                                <th scope="col">VAR % {vFiltro_AnioInicio != '' ? (vFiltro_AnioInicio + "/" + (Number(vFiltro_AnioInicio) - 1)) : ""}</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {this.state.resultado.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    <td >{resu.INDICE}</td>
                                                    <td ><Link to={{ pathname: "/detsecacuxpaispartemprdua", search: this.fnDevolverSearch(`${resu.PARTIDA}`, `${resu.MESANTERIOR}`, `${resu.MESACTUAL}`, `${resu.ANIOACTUAL}`, `${resu.DESCRIPCION}`, vFiltro_PaisCodigo, vFiltro_PaisDescripcion, vFiltro_EmpresaCodigo, vFiltro_EmpresaDescripcion) }}  >[DUA]</Link></td>
                                                    <td >{resu.PARTIDA}</td>
                                                    <td >{resu.DESCRIPCION}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.FOB, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO_VAR_FOB(resu.VALOR_FOB_VAR)}</td>
                                                </tr>
                                            )}
                                        </tbody>
                                        <tfoot>
                                            {/* {this.state.resultadototales.map(resutotal =>
                                                <tr key={resutotal.INDICE}><td colSpan="6" className="table_td_right" >
                                                    <b>TOTAL REGISTROS: {FN_FORMATEAR_NUMERO(resutotal.TOTAL_REGISTROS, 0, "N")} &nbsp;&nbsp;&nbsp;&nbsp;TOTAL PESO NETO: {FN_FORMATEAR_NUMERO(resutotal.TOTAL_PESONETO, 3, "N")} &nbsp;&nbsp;&nbsp;&nbsp;TOTAL FOB: {FN_FORMATEAR_NUMERO(resutotal.TOTAL_FOB, 2, "N")} </b>
                                                </td></tr>
                                            )} */}

                                            {this.state.resultadototales.map(resuTotal =>
                                                <tr key={resuTotal.INDICE}>
                                                    <td className="table_td_text" colSpan="4">TOTAL DE LOS {resuTotal.TOTAL_REGISTROS} REGISTROS</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTAL_PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTAL_FOB, 2, "N")}</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO_VAR_FOB(resuTotal.TOTAL_FOB_VAR)}</td>
                                                </tr>
                                            )}

                                        </tfoot>
                                    </table>
                                    {window.scrollTo({ top: 0, behavior: 'smooth' })}

                                </div>
                                <div className="">
                                    {this.state.resultadototales.map(resutotal =>
                                        <Paginacion clickHandler={this.fnConsultarFiltros} key={"1"} totalregistros={resutotal.TOTAL_REGISTROS} paginactual={document.getElementById("FIL_paginacion").value} />
                                    )}
                                </div>
                            </form>
                            <table id="tblSectorAcuPaisEmpresaPartEXCEL" hidden={true} className="table table-bordered">
                                <thead>
                                    <tr>
                                        <th scope="col">#</th>
                                        <th scope="col">Partida</th>
                                        <th scope="col">Descripción</th>
                                        <th scope="col">Peso Neto KG</th>
                                        <th scope="col">Valor FOB USD</th>
                                        <th scope="col">VAR % {vFiltro_AnioInicio != '' ? (vFiltro_AnioInicio + "/" + (Number(vFiltro_AnioInicio) - 1)) : ""}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {this.state.resultado.map(resu =>
                                        <tr key={resu.INDICE}>
                                            <td >{resu.INDICE}</td>
                                            <td >{resu.PARTIDA}</td>
                                            <td >{resu.DESCRIPCION}</td>
                                            <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.PESONETO, 2, "N")}</td>
                                            <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.FOB, 2, "N")}</td>
                                            <td className="table_td_right">{FN_FORMATEAR_NUMERO_VAR_FOB(resu.VALOR_FOB_VAR)}</td>
                                        </tr>
                                    )}
                                </tbody>
                                <tfoot>

                                    {this.state.resultadototales.map(resuTotal =>
                                        <tr key={resuTotal.INDICE}>
                                            <td className="table_td_text" colSpan="3">TOTAL DE LOS {resuTotal.TOTAL_REGISTROS} REGISTROS</td>
                                            <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTAL_PESONETO, 2, "N")}</td>
                                            <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTAL_FOB, 2, "N")}</td>
                                            <td className="table_td_right2">{FN_FORMATEAR_NUMERO_VAR_FOB(resuTotal.TOTAL_FOB_VAR)}</td>
                                        </tr>
                                    )}

                                </tfoot>
                            </table>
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

