import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { API_URL, CANTIDAD_REGITROS_X_PAGINA, SEPARADOR, FN_FORMATEAR_NUMERO, FN_DEVOLVER_MES_LETRAS } from '../../Constantes';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, FN_DEVOLVER_PATH_PARAM, dataURL, FN_UPDATE_OBJ_PARAM, FN_DEVOLVER_OBJ_PARAM, ACTUALIZADO_AL_DIA, GOOGLE_ANALYTICS_CODE, FN_RECUPERA_TOKEN, ACTUALIZADO_AL_MES, FN_LETRA_CAPITAL, ACTUALIZADO_AL_ANIO, NP1ESTILOS, FN_RECUPERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03, FN_FORMATEAR_NUMERO_VAR_FOB } from '../../Constantes';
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
import ReactHTMLTableToExcel from 'react-html-table-to-excel';
import { BrowserRouter as Router, Link } from "react-router-dom";
//Google Analytics
import ReactGA from 'react-ga';

//Google Analytics
var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
//ReactGA.initialize('UA-8757140-5');
// ReactGA.initialize(CodigoGoogleAnalytics);
// ReactGA.pageview(window.location.pathname);

export default class DetalleSectorAcumuladoXEmpresaPartida extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            resultado: []
            , resultadototales: []
            , dAnioInicioFiltro: ""
            , dMesInicioFiltro: ""
            , dAnioFinFiltro: ""
            , dMesFinFiltro: ""
            , dProcesoFiltro: ""
            , dEmpresaCodigo: ""
            , dEmpresaDescripcion: ""
            , dRegresar: "Volver >>>"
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
            , filtro_sectorcompleto: ""
            , filtro_sectordescripcion: ""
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
        } else {
            var datosAuditoria = FN_RECUPERA_AUDITORIA();
            datosAuditoria.CODIGO_SUBPAGINA = "EXP_EJE_CUADRO_ACUMULADO_EMP";



            // //Google Analytics
            // var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
            // //ReactGA.initialize('UA-8757140-5');
            ReactGA.initialize(CodigoGoogleAnalytics);
            // ReactGA.pageview(window.location.pathname + window.location.search + datosAuditoria.USUARIO);

            var vURL = decodeURIComponent(this.props.location.search.substring(1));
            let dataPage = FN_DEVOLVER_OBJ_PARAM(vURL);
            debugger

            let audit = {
                vUSUARIO: datosAuditoria.USUARIO,
                vCODIGO_OPCION: datosAuditoria.CODIGO_OPCION,
                vCODIGO_PAGINA: datosAuditoria.CODIGO_PAGINA,
                vCODIGO_SUBPAGINA: datosAuditoria.CODIGO_SUBPAGINA,
                vURL: `${API_URL}user/RegistrarAuditoria`
            }

            var paramsUrl = {
                filtro_anioinicio: dataPage.pAnioInicioFiltro
                , filtro_anio: dataPage.pAnio
                , filtro_mesinicio: dataPage.pMesInicioFiltro
                , filtro_mesfin: dataPage.pMesFinFiltro
                , filtro_sectorcompleto: dataPage.pSectorDescripcion
                , filtro_sector: dataPage.pSector
                , filtro_region: dataPage.pRegionFiltro
                , filtro_pais: dataPage.pPaisFiltro
                , filtro_partida: dataPage.pPartidaFiltro
                , filtro_partidadescripcion: dataPage.pPartidaDescripcionFiltro
                , filtro_ruc: dataPage.pRucFiltro
                , filtro_rucdescripcion: dataPage.pRucDescripcionFiltro
                , filtro_region_descripcion: dataPage.pRegionDescripcionFiltro
                , filtro_pais_descripcion: dataPage.pPaisDescripcionFiltro
                , filtro_page_nivel: dataPage.pPageNivel
                , filtro_page_path: FN_DEVOLVER_PATH_PARAM(dataPage.pPagePath, "detsecacuxempresapartida", dataPage.pPageNivel, dataPage.pPageDireccion)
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
        var vSectorCompleto = document.getElementById("FIL_sectorcompleto").value;
        var vSectorDescripcionCompleto = document.getElementById("FIL_sectorcompleto").value;
        let comboSector = document.getElementById("FIL_sectorcompleto");
        let vSectorDescripcion = "";
        document.getElementById("FIL_paginacion").value = pPaginacion;
        var vIndicePaginacion = document.getElementById("FIL_paginacion").value;

        var vEmpresaCodigo = this.state.valoresURL[0].empresacodigoURL;
        var vEmpresaDescripcion = this.state.valoresURL[0].empresadescripcionURL;

        // if (pFlag == "I") {
        //     var vURL = decodeURIComponent(this.props.location.search.substring(1));
        //     var vValores = vURL.split(SEPARADOR);

        //     if (vValores.length == 7) {
        //         // vPaisCodigo = vValores[0];
        //         vMesInicial = vValores[1];
        //         vMesFinal = vValores[2];
        //         vAnioInicial = vValores[3];
        //         // vPaisDescripcion = vValores[4];
        //         vSectorCompleto = vValores[5];
        //         vSectorDescripcionCompleto = vValores[6];
        //         vSectorDescripcion = vValores[6];
        //     }
        // } else {
        //     vSectorDescripcion = comboSector.options[comboSector.selectedIndex].text;
        // }

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                "TIPOCONSULTA": "EjecutivoCuadroMensualAcumuladoEmpresaPartida"
                , "Anio1Consulta": this.state.paramsUrl.filtro_anio   //vAnioInicial
                , "Mes1Consulta": this.state.paramsUrl.filtro_mesinicio //vMesInicial
                , "Mes2Consulta": this.state.paramsUrl.filtro_mesfin  //vMesFinal
                , "TipoSector": this.state.paramsUrl.filtro_sector          //vSectorCompleto
                , "EmpresaDocumento": this.state.paramsUrl.filtro_ruc          //vEmpresaCodigo
                , "IndicePaginacion": vIndicePaginacion
                , "ubigeoConsulta": this.state.paramsUrl.filtro_region == "" ? "00" : this.state.paramsUrl.filtro_region
                , "PaisConsulta": this.state.paramsUrl.filtro_pais == "" ? "00" : this.state.paramsUrl.filtro_pais

            }
            , { headers: { 'Accept': 'application/json' } })
            .then((data) => {
                this.setState({
                    resultado: data.data.vResult
                    , resultadototales: data.data.vResultTotales
                    // , filtro_anioinicio: vAnioInicial
                    // , filtro_mesinicio: vMesInicial
                    // , filtro_mesfin: vMesFinal
                    // , filtro_sectorcompleto: vSectorCompleto
                    // , filtro_sectordescripcion: vSectorDescripcion
                });

                // this.setState({ dEmpresaCodigo: vEmpresaCodigo });
                // this.setState({ dEmpresaDescripcion: vEmpresaDescripcion });

                spinner.setAttribute('hidden', '');
            })
            .catch(function (error) {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });
    }

    fnExportaDatos = () => {

    }

    fnDevolverSearch(pPartida, pMesInicio, pMesFin, pAnio, pPartidaDescripcion, pSectorCodigo, pSectorDescripcion, pNumeroDocumento, pRazonSocial) {
        // var vSeparador = SEPARADOR;
        // var vTrama = "";
        // vTrama = vTrama +
        //     pPartida + vSeparador +
        //     pMesInicio + vSeparador +
        //     pMesFin + vSeparador +
        //     pAnio + vSeparador +
        //     pPartidaDescripcion + vSeparador +
        //     pSectorCodigo + vSeparador +
        //     pSectorDescripcion + vSeparador +
        //     pNumeroDocumento + vSeparador +
        //     pRazonSocial;

        // return encodeURIComponent(vTrama);

        var vURL = decodeURIComponent(this.props.location.search.substring(1));
        // vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucFiltro, pNumeroDocumento);
        // vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucDescripcionFiltro, pRazonSocial);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaFiltro, pPartida);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaDescripcionFiltro, pPartidaDescripcion);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnioInicioFiltro, this.state.paramsUrl.filtro_anioinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesInicioFiltro, this.state.paramsUrl.filtro_mesinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesFinFiltro, this.state.paramsUrl.filtro_mesfin);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iSector, this.state.paramsUrl.filtro_sector);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iSectorDescripcion, this.state.paramsUrl.filtro_sectorcompleto);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnio, this.state.paramsUrl.filtro_anio);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPagePath, this.state.paramsUrl.filtro_page_path);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageNivel, parseInt(this.state.paramsUrl.filtro_page_nivel, 0) + 1);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageDireccion, dataURL.DIRECCION_SIGUIENTE);

        return encodeURIComponent(vURL);

    }



    fnDevolverSearch02(pSector, pMes, pAnio, pSectorDescripcion, pProcesoFiltro, pAnioInicioFiltro, pMesInicioFiltro, pAnioFinFiltro, pMesFinFiltro) {
        // var vSeparador = SEPARADOR;
        // var vTrama = "";
        // vTrama = vTrama +
        //     pSector + vSeparador +
        //     pMes + vSeparador +
        //     pAnio + vSeparador +
        //     pSectorDescripcion + vSeparador +
        //     pProcesoFiltro + vSeparador +
        //     pAnioInicioFiltro + vSeparador +
        //     pMesInicioFiltro + vSeparador +
        //     pAnioFinFiltro + vSeparador +
        //     pMesFinFiltro;

        // return encodeURIComponent(vTrama);
        var vURL = decodeURIComponent(this.props.location.search.substring(1));
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnioInicioFiltro, this.state.paramsUrl.filtro_anioinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesInicioFiltro, this.state.paramsUrl.filtro_mesinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesFinFiltro, this.state.paramsUrl.filtro_mesfin);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iSector, this.state.paramsUrl.filtro_sector);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnio, this.state.paramsUrl.filtro_anio);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageDireccion, dataURL.DIRECCION_VOLVER);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageNivel, parseInt(this.state.paramsUrl.filtro_page_nivel, 0) - 1);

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
        else if (e.target.id == "FIL_sectorcompleto") {
            datafilter.filtro_sector = e.target.value;
            datafilter.filtro_sectorcompleto = e.target.options[e.target.selectedIndex].text;
        }

        this.setState({
            paramsUrl: datafilter
        });
    }
    render() {
        var vFiltro_AnioInicio = this.state.paramsUrl.filtro_anio;
        var vFiltro_MesInicio = FN_DEVOLVER_MES_LETRAS(this.state.filtro_mesinicio);
        var vFiltro_MesFin = FN_DEVOLVER_MES_LETRAS(this.state.filtro_mesfin);
        var vFiltro_Sector = this.state.filtro_sectorcompleto;
        var vFiltro_SectorDesc = this.state.filtro_sectordescripcion;
        var sProcesoFiltro = this.state.dProcesoFiltro;
        var sEmpresaCodigo = this.state.dEmpresaCodigo;
        var sEmpresaDescripcion = this.state.dEmpresaDescripcion;
        var sAnioInicioFiltro = this.state.dAnioInicioFiltro;
        var sMesInicioFiltro = this.state.filtro_mesinicio;
        var sAnioFinFiltro = this.state.dAnioFinFiltro;
        var sMesFinFiltro = this.state.filtro_mesfin;

        let vMesInicioUrl = this.state.valoresURL[0].mesinicioURL;
        let vMesFinUrl = this.state.valoresURL[0].mesfinURL;
        let vAnioUrl = this.state.valoresURL[0].anioinicioURL;
        let vSectorUrl = this.state.valoresURL[0].sectorcodigoURL;
        let vSectorDescUrl = this.state.valoresURL[0].sectordescripcionURL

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
                                    {/* <h1 className="m-0 text-dark">Exportaciones - Países por sector económico</h1> */}
                                    <h1 className="m-0 text-dark">Países por sector económico</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Exportaciones</li>
                                        <li className="breadcrumb-item active">Empresas por sectores</li>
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
                            <Filtro fnChangeControl={this.fnChangeControl} paramsUrl={this.state.paramsUrl} ValoresURL={this.state.valoresURL[0]} />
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
                                        <ReactHTMLTableToExcel className="btn btn-success" table="tblSectorAcuEmpresaEXCEL" filename="RptSectorAcumuladoEmpresa" sheet="Sheet" buttonText="Exportar a Excel" />
                                    </label>
                                    {/* &nbsp;<button type="button" className="btn btn-success" onClick={this.fnExportaDatos}><i className="fas fa-download"></i> Exportar a Excel</button> */}

                                </div>
                                <hr />
                                <div className="row">
                                    <div className="row col-sm-9">
                                        &nbsp;&nbsp;&nbsp;&nbsp;
                                        <h3>Resultados de la búsqueda: </h3><p className="float-sm-right">&nbsp;&nbsp;(se muestra en paginación de {CANTIDAD_REGITROS_X_PAGINA} registros)</p>
                                    </div>
                                    {/* <div className="col-sm-6">
                                        <p className="float-sm-right"><strong>Actualizado al: {ACTUALIZADO_AL_DIA} de {FN_LETRA_CAPITAL(FN_DEVOLVER_MES_LETRAS(ACTUALIZADO_AL_MES))} {ACTUALIZADO_AL_ANIO}</strong> (No Incluye Mes en Análisis Preliminar)</p>
                                    </div> */}
                                    <div className="row col-sm-3">
                                        &nbsp;&nbsp;&nbsp;&nbsp;
                                        {/* <p className="float-sm-right">&nbsp;&nbsp;&nbsp;<Link style={{ textDecoration: 'underline', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Helvetica' }} to={{ pathname: "/detsecacuxempresa", search: this.fnDevolverSearch02(`${sProcesoFiltro}`, `${sAnioInicioFiltro}`, `${sMesInicioFiltro}`, `${sAnioFinFiltro}`, `${sMesFinFiltro}`) }}>{sRegresar}</Link></p> */}
                                        <p className="float-sm-right">&nbsp;&nbsp;&nbsp;<Link to={{ pathname: "/detsecacuxempresa", search: this.fnDevolverSearch02(`${vSectorUrl}`, `${vMesInicioUrl}-${vMesFinUrl}`, `${vAnioUrl}`, `${vSectorDescUrl}`, `${sProcesoFiltro}`, `${sAnioInicioFiltro}`, `${sMesInicioFiltro}`, `${sAnioFinFiltro}`, `${sMesFinFiltro}`) }}  >{sRegresar}</Link></p>
                                    </div>
                                    <div id="div_puntonavegacion" className="estilo_navegacion">
                                        &nbsp;&nbsp;&nbsp;&nbsp;
                                        {/* <b>FILTROS</b>&nbsp;&nbsp;&nbsp; Año: {vFiltro_AnioInicio} | Mes Inicio: {vFiltro_MesInicio} | Mes Fin: {vFiltro_MesFin} | Sector: {vFiltro_SectorDesc} */}
                                        <LabelFiltro paramsUrl={this.state.paramsUrl} />
                                    </div>
                                </div>

                                <hr />
                                <div className="table-responsive" id="resultadoBusqueda">
                                    <table className="table table-bordered">
                                        <thead>
                                            <tr>
                                                <th scope="col">#</th>
                                                {/* <th scope="col">Detallar</th> */}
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
                                                    {/* <td >
                                                        <Link to={{ pathname: "/detsecacuxempresapartidapais", search: this.fnDevolverSearch(`${resu.PARTIDA}`, `${resu.MESANTERIOR}`, `${resu.MESACTUAL}`, `${resu.ANIOACTUAL}`, `${resu.PARTIDADESCRICION}`, `${this.state.valoresURL[0].sectorcodigoURL}`, `${vFiltro_Sector}`, `${sEmpresaCodigo}`, `${sEmpresaDescripcion}`) }}  >[País]</Link>
                                                    </td> */}
                                                    <td >{resu.PARTIDA}</td>
                                                    <td >{resu.PARTIDADESCRICION}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.FOB, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO_VAR_FOB(resu.TOTAL_FOB_VAR)}</td>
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
                                                    <td className="table_td_text" colSpan="3">TOTAL DE LOS {resuTotal.TOTAL_REGISTROS} REGISTROS</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTAL_PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTAL_FOB, 2, "N")}</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO_VAR_FOB(resuTotal.TOTAL_FOB_VAR)}</td>
                                                </tr>
                                            )}

                                        </tfoot>
                                    </table>

                                    <br></br>
                                    <br></br>

                                    <table id="tblSectorAcuEmpresaEXCEL" hidden={true} className="table table-bordered">
                                        <thead>
                                            <tr>
                                                <th scope="col">#</th>
                                                <th scope="col">Código País</th>
                                                <th scope="col">País</th>
                                                <th scope="col">Peso Neto KG</th>
                                                <th scope="col">Valor FOB USD</th>
                                                <th scope="col">VAR % {vFiltro_AnioInicio != '' ? (vFiltro_AnioInicio + "/" + (Number(vFiltro_AnioInicio) - 1)) : ""}</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {this.state.resultado.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    <td >{resu.INDICE}</td>
                                                    <td >{resu.PAISCODIGO}</td>
                                                    <td >{resu.PAISNOMBRE}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.FOB, 2, "N")}</td>
                                                    <td className="table_td_right">{resu.TOTAL_FOB_VAR}</td>
                                                </tr>
                                            )}
                                        </tbody>
                                        <tfoot>
                                            {this.state.resultadototales.map(resuTotal =>
                                                <tr key={resuTotal.INDICE}>
                                                    <td className="table_td_text" colSpan="3">TOTAL DE LOS {resuTotal.TOTAL_REGISTROS} REGISTROS</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTAL_PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTAL_FOB, 2, "N")}</td>
                                                    <td className="table_td_right2">{resuTotal.TOTAL_FOB_VAR}</td>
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

