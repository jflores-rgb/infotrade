import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, API_URL, FN_RECUPERA_TOKEN, CANTIDAD_REGITROS_X_PAGINA, SEPARADOR, FN_FORMATEAR_NUMERO, FN_FORMATEAR_FECHA_DESDE_NUMERO, FN_FORMATEAR_NUMERO_VAR_FOB, GOOGLE_ANALYTICS_CODE } from '../../Constantes';
import { ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, ACTUALIZADO_AL_ANIO, FN_GENERA_AUDITORIA, NP1ESTILOS, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03 } from '../../Constantes';
import Filtropartidasm from '../Filtros/FiltroPartidasBolsaMultiplesAnios';
import Paginacion from '../Comunes/Paginacion';
import { BrowserRouter as Router, Link } from "react-router-dom";
import HeaderReportesB from '../Comunes/HeaderReportesB';
import FooterSesion from '../Comunes/FooterSesion';
import MenuLateral from '../Comunes/MenuLateral';
import $ from "jquery";
import { json2excel } from '../../utils/json2excel';
import Modal from "react-awesome-modal";
//Google Analytics
import ReactGA from 'react-ga';
import TituloData from '../Comunes/TituloData';
import ParamsData from '../Comunes/Params';
//Google Analytics
var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
//ReactGA.initialize('UA-8757140-5');
// ReactGA.initialize(CodigoGoogleAnalytics);
// ReactGA.pageview(window.location.pathname);

export default class PartidasBolsaMultiplesAnios extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            resultado: []
            , resultadototales: []
            , Ocultar: true
            , dRegresar: "Volver >>>"
            , mensajeError: null
            , audit: {}
        }
        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnDevolverSearch = this.fnDevolverSearch.bind(this);
        this.fnLimpiarResultados = this.fnLimpiarResultados.bind(this);
    }

    fnLimpiarResultados() {
        this.setState({
            resultado: []
            , resultadototales: []
            , Ocultar: true
        })
    }

    componentDidMount() {

        document.body.className = "hold-transition sidebar-mini layout-fixed";
        var datosSession = FN_RECUPERA_TOKEN();

        var vUSUARIO = datosSession.username;
        var vCODIGO_OPCION = "REPORTES";
        var vCODIGO_PAGINA = "PART_BOL_MULTIPLES_ANIOS";
        var vCODIGO_SUBPAGINA = "";

        let audit = {
            vUSUARIO: vUSUARIO,
            vCODIGO_OPCION: vCODIGO_OPCION,
            vCODIGO_PAGINA: vCODIGO_PAGINA,
            vCODIGO_SUBPAGINA: vCODIGO_SUBPAGINA,
            vURL: `${API_URL}user/RegistrarAuditoria`
        }

        //Google Analytics
        // ReactGA.initialize('IF-INF000-01');
        // ReactGA.pageview(window.location.pathname + window.location.search + vUSUARIO);

        FN_GENERA_AUDITORIA(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);

        if (datosSession == null) {
            const spinner = document.getElementById("spinner");
            spinner.removeAttribute('hidden');
            $("#div_mensaje_spinner").html("Sesión expirada, por favor vuelva a ingresar sus credenciales");
            setTimeout(function () {
                window.location.href = '/login';
            }, 2000);
        }
        else {
            this.setState({
                audit
            }, async () => {
            });

            fnRegistrarAuditoriaGlobal(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);
        }
        $(".btnSeleccionarBusqueda").on("click", () => this.fnLimpiarResultados());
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

    fnValidarFiltros() {
        let vEsValido = false;

        let vAnioInicial = parseInt(document.getElementById("FPB_anioinicio").value);
        let vAnioFinal = parseInt(document.getElementById("FPB_aniofin").value);
        let vMesInicial = parseInt(document.getElementById("FPB_mesinicio").value);
        let vMesFinal = parseInt(document.getElementById("FPB_mesfin").value);

        let vMesesInicial = (vAnioInicial * 12) + vMesInicial;
        let vMesesFinal = (vAnioFinal * 12) + vMesFinal;

        let vMesesDiferencia = vMesesFinal - vMesesInicial;

        vEsValido = vMesesDiferencia >= 0 && vMesesDiferencia < 12

        if (!vEsValido) {
            this.setState({
                mensajeError: "<li>Sólo puede consultar un rango máximo de 12 meses</li>"
            })
        }

        return vEsValido;
    }

    fnCloseModalValidacion() {
        this.setState({
            mensajeError: null
        })
    }

    fnConsultarFiltros = (pPaginacion, params) => {
        if (params != 'init')
            fnRegistrarAuditoriaConsulta(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_BUSCAR, this.state.paramsUrl);


        let vFiltrosValidos = this.fnValidarFiltros();
        if (!vFiltrosValidos) return;

        const url = `${API_URL}PartidasBolsa/PartidasBolsaMultipleAnio`;
        var vAnioInicial = document.getElementById("FPB_anioinicio").value;
        var vAnioFinal = document.getElementById("FPB_aniofin").value;
        var vMesInicial = document.getElementById("FPB_mesinicio").value;
        var vMesFinal = document.getElementById("FPB_mesfin").value;
        var vMercado = document.getElementById("FPB_mercado").value;
        var vUbigeo = document.getElementById("FPB_ubigeo").value;
        vUbigeo = vUbigeo == "00" ? vUbigeo : vUbigeo + "____";
        var vDescripcionProducto0 = document.getElementById("FPB_descripcionproducto0").value;
        var vCondicionProducto1 = document.getElementById("FPB_condicion1").value;
        var vDescripcionProducto1 = document.getElementById("FPB_descripcionproducto1").value;
        var vCondicionProducto2 = document.getElementById("FPB_condicion2").value;
        var vDescripcionProducto2 = document.getElementById("FPB_descripcionproducto2").value;
        var vCondicionProducto3 = document.getElementById("FPB_condicion3").value;
        var vDescripcionProducto3 = document.getElementById("FPB_descripcionproducto3").value;
        var vPalabraExacta = (document.getElementById("FPB_palabraexacta").checked == true ? "S" : "N");
        var vDescripcionProductoExcluir0 = document.getElementById("FPB_edescripcionproducto0").value;
        var vCondicionProductoExcluir1 = document.getElementById("FPB_econdicion1").value;
        var vDescripcionProductoExcluir1 = document.getElementById("FPB_edescripcionproducto1").value;
        var vCondicionProductoExcluir2 = document.getElementById("FPB_econdicion2").value;
        var vDescripcionProductoExcluir2 = document.getElementById("FPB_edescripcionproducto2").value;
        var vPalabraExactaExcluir = (document.getElementById("FPB_epalabraexacta").checked == true ? "S" : "N");
        var vPartidas = document.getElementById("FPB_partidas").value;
        var vCondicionPartidas = "";
        if (document.getElementsByName("FPB_partidasincluir")[0].checked == true) {
            vCondicionPartidas = "S";
        } else {
            vCondicionPartidas = "N";
        }
        document.getElementById("FPB_paginacion").value = pPaginacion;
        var vInicicePaginacion = document.getElementById("FPB_paginacion").value;

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                AnioInicialEmbarque: vAnioInicial
                , AnioFinalEmbarque: vAnioFinal
                , MesInicialEmbarque: vMesInicial
                , MesFinalEmbarque: vMesFinal
                , Mercado: vMercado
                , Ubigeo: vUbigeo
                , DescripcionProducto1: vDescripcionProducto0
                , Condicion2: vCondicionProducto1
                , DescripcionProducto2: vDescripcionProducto1
                , Condicion3: vCondicionProducto2
                , DescripcionProducto3: vDescripcionProducto2
                , Condicion4: vCondicionProducto3
                , DescripcionProducto4: vDescripcionProducto3
                , PalabraExacta: vPalabraExacta
                , DescripcionProductoExcluir1: vDescripcionProductoExcluir0
                , CondicionExcluir2: vCondicionProductoExcluir1
                , DescripcionProductoExcluir2: vDescripcionProductoExcluir1
                , CondicionExcluir3: vCondicionProductoExcluir2
                , DescripcionProductoExcluir3: vDescripcionProductoExcluir2
                , PalabraExactaExcluir: vPalabraExactaExcluir
                , Partidas: vPartidas
                , CondicionPartidas: vCondicionPartidas
                , IndicePaginacion: vInicicePaginacion
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((data) => {
                this.setState({
                    resultado: data.data.vResult
                    , resultadototales: data.data.vResultTotales
                });

                if (this.state.resultadototales[0].TOTAL_REGISTROS > 0)
                    this.setState({ Ocultar: false });
                else
                    this.setState({ Ocultar: true });

                spinner.setAttribute('hidden', '');

            })
            .catch(function (error) {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });
    }

    fnExportaDatos = () => {
        fnRegistrarAuditoriaGlobal(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_EXPORTAR_A_EXCEL);

        const url = `${API_URL}PartidasBolsa/PartidasBolsaMultipleAnioExcel`;
        var vAnioInicial = document.getElementById("FPB_anioinicio").value;
        var vAnioFinal = document.getElementById("FPB_aniofin").value;
        var vMesInicial = document.getElementById("FPB_mesinicio").value;
        var vMesFinal = document.getElementById("FPB_mesfin").value;
        var vMercado = document.getElementById("FPB_mercado").value;
        var vUbigeo = document.getElementById("FPB_ubigeo").value;
        vUbigeo = vUbigeo == "00" ? vUbigeo : vUbigeo + "____";
        var vDescripcionProducto0 = document.getElementById("FPB_descripcionproducto0").value;
        var vCondicionProducto1 = document.getElementById("FPB_condicion1").value;
        var vDescripcionProducto1 = document.getElementById("FPB_descripcionproducto1").value;
        var vCondicionProducto2 = document.getElementById("FPB_condicion2").value;
        var vDescripcionProducto2 = document.getElementById("FPB_descripcionproducto2").value;
        var vCondicionProducto3 = document.getElementById("FPB_condicion3").value;
        var vDescripcionProducto3 = document.getElementById("FPB_descripcionproducto3").value;
        var vPalabraExacta = (document.getElementById("FPB_palabraexacta").checked == true ? "S" : "N");
        var vDescripcionProductoExcluir0 = document.getElementById("FPB_edescripcionproducto0").value;
        var vCondicionProductoExcluir1 = document.getElementById("FPB_econdicion1").value;
        var vDescripcionProductoExcluir1 = document.getElementById("FPB_edescripcionproducto1").value;
        var vCondicionProductoExcluir2 = document.getElementById("FPB_econdicion2").value;
        var vDescripcionProductoExcluir2 = document.getElementById("FPB_edescripcionproducto2").value;
        var vPalabraExactaExcluir = (document.getElementById("FPB_epalabraexacta").checked == true ? "S" : "N");
        var vPartidas = document.getElementById("FPB_partidas").value;
        var vCondicionPartidas = "";
        if (document.getElementsByName("FPB_partidasincluir")[0].checked == true) {
            vCondicionPartidas = "S";
        } else {
            vCondicionPartidas = "N";
        }

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                AnioInicialEmbarque: vAnioInicial
                , AnioFinalEmbarque: vAnioFinal
                , MesInicialEmbarque: vMesInicial
                , MesFinalEmbarque: vMesFinal
                , Mercado: vMercado
                , Ubigeo: vUbigeo
                , DescripcionProducto1: vDescripcionProducto0
                , Condicion2: vCondicionProducto1
                , DescripcionProducto2: vDescripcionProducto1
                , Condicion3: vCondicionProducto2
                , DescripcionProducto3: vDescripcionProducto2
                , Condicion4: vCondicionProducto3
                , DescripcionProducto4: vDescripcionProducto3
                , PalabraExacta: vPalabraExacta
                , DescripcionProductoExcluir1: vDescripcionProductoExcluir0
                , CondicionExcluir2: vCondicionProductoExcluir1
                , DescripcionProductoExcluir2: vDescripcionProductoExcluir1
                , CondicionExcluir3: vCondicionProductoExcluir2
                , DescripcionProductoExcluir3: vDescripcionProductoExcluir2
                , PalabraExactaExcluir: vPalabraExactaExcluir
                , Partidas: vPartidas
                , CondicionPartidas: vCondicionPartidas
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {
                let data = datos.data.vResult;
                try {
                    json2excel({
                        data,
                        name: 'ReportePartidasBolsaMúltiple',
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

    fnDevolverSearch(pEmpresaRUC, pPartida, pFechaEmbarque) {
        var vSeparador = SEPARADOR;
        var vDescripcionProducto0 = document.getElementById("FPB_descripcionproducto0").value;
        var vCondicionProducto1 = document.getElementById("FPB_condicion1").value;
        var vDescripcionProducto1 = document.getElementById("FPB_descripcionproducto1").value;
        var vCondicionProducto2 = document.getElementById("FPB_condicion2").value;
        var vDescripcionProducto2 = document.getElementById("FPB_descripcionproducto2").value;
        var vPalabraExacta = (document.getElementById("FPB_palabraexacta").checked == true ? "S" : "N");
        var vAnioInicial = document.getElementById("FPB_anioinicio").value;
        var vAnioFinal = document.getElementById("FPB_aniofin").value;
        var vMesInicial = document.getElementById("FPB_mesinicio").value;
        var vMesFinal = document.getElementById("FPB_mesfin").value;
        var vTrama = "";
        if (pEmpresaRUC != "") {
            vTrama = pEmpresaRUC + vSeparador;
        } else if (pPartida != "") {
            vTrama = pPartida + vSeparador;
        }
        vTrama = vTrama +
            vAnioInicial + vSeparador +
            vAnioFinal + vSeparador +
            vMesInicial + vSeparador +
            vMesFinal + vSeparador +
            vDescripcionProducto0 + vSeparador +
            vCondicionProducto1 + vSeparador +
            vDescripcionProducto1 + vSeparador +
            vCondicionProducto2 + vSeparador +
            vDescripcionProducto2 + vSeparador +
            vPalabraExacta;

        return encodeURIComponent(vTrama);
    }

    render() {
        var sRegresar = this.state.dRegresar;
        const { mensajeError } = this.state;
        return (
            <React.Fragment>
                <HeaderReportesB></HeaderReportesB>
                <MenuLateral></MenuLateral>
                <Modal visible={mensajeError != null} align="center" effect="fadeInUp" onClickAway={() => this.fnCloseModalValidacion()}>
                    <div className="container">
                        <br></br>
                        <h2 align="center" style={{ color: 'red', fontWeight: 'bold', fontSize: '15px' }}>Mensaje de Validación</h2>
                        <br></br>
                        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
                            <p>Debe revisar la(s) siguiente(s) observacion(es)</p>
                            <ol dangerouslySetInnerHTML={{ __html: mensajeError }}></ol>
                        </div>
                        <br />
                        <div className="form-row" style={{ padding: '10', justifyContent: "center" }} >
                            <button style={{ borderRadius: '100px', fontWeight: 'bold', color: 'white', borderColor: 'red', width: '150px', backgroundColor: 'red' }} type="button" onClick={() => this.fnCloseModalValidacion()} >Cerrar</button>
                        </div>
                        <br />
                    </div>
                </Modal>
                <section style={NP1ESTILOS} className="content-wrapper">
                    <div className="content-header">
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    <h1 className="m-0 text-dark">Partidas Bolsa Múltiples años</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Partidas Bolsa</li>
                                        <li className="breadcrumb-item active">Múltiples años</li>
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
                            <Filtropartidasm fnLimpiarResultados={this.fnLimpiarResultados} />
                            <form>
                                <div className="form-group text-center mt-4">
                                    <button type="button" className="btn btn-danger" id="FPB_consultar" onClick={() => this.fnConsultarFiltros(1, "C")} ><i className="fas fa-search"></i> Consultar</button>
                                    &nbsp;<button type="button" hidden={this.state.Ocultar} className="btn btn-success" onClick={this.fnExportaDatos}><i className="fas fa-download"></i> Exportar a Excel</button>
                                    {/* LRZD 19022020 */}
                                </div>
                                <hr />
                                <div className="row">
                                    <div className="row col-sm-9">
                                        <h3>Resultados de la búsqueda: </h3><p className="float-sm-right">&nbsp;&nbsp;(se muestra en paginación de {CANTIDAD_REGITROS_X_PAGINA} registros)</p>
                                    </div>
                                    {/* <div className="col-sm-6">
                                        <p className="float-sm-right"><strong>Actualizado al: {ACTUALIZADO_AL_DIA} de {FN_LETRA_CAPITAL(FN_DEVOLVER_MES_LETRAS(ACTUALIZADO_AL_MES))} {ACTUALIZADO_AL_ANIO}</strong> (No Incluye Mes en Análisis Preliminar)</p>
                                    </div> */}
                                </div>

                                <hr />
                                <div className="table-responsive" id="resultadoBusqueda">
                                    <table className="table table-bordered">
                                        <thead>
                                            <tr>
                                                <th>RUC</th>
                                                <th>Empresa</th>
                                                <th>País</th>
                                                <th>Departamento</th>
                                                <th>Desc. Comercial</th>
                                                <th>Peso Neto</th>
                                                <th>FOB USD</th>
                                                <th>Variación</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {this.state.resultado.map(resu =>
                                                // <tr key={resu.INDICE}>
                                                //     <td key={resu.INDICE}>
                                                //         <b>#{resu.INDICE}</b>&nbsp;&nbsp;&nbsp;
                                                //         <Link to={{ pathname: "/partidabolsamxempresa", search: this.fnDevolverSearch(`${resu.EMPRESARUC}`, ``, `${resu.FECHAEMBARQUE}`) }}  >RUC {resu.EMPRESARUC}</Link> | Empresa: {resu.EMPRESARAZONSOCIAL} <br />
                                                //         <b>País: </b>{resu.PAISDESTINO} <b>Part.:</b> <Link to={{ pathname: "/partidabolsamxpartida", search: this.fnDevolverSearch(``, `${resu.PARTIDA}`, `${resu.FECHAEMBARQUE}`) }}  >{resu.PARTIDA}</Link> <b>Fecha emb.: </b>{FN_FORMATEAR_FECHA_DESDE_NUMERO(resu.FECHAEMBARQUE)}<br />
                                                //         <b>FOB: </b>USD. {FN_FORMATEAR_NUMERO(resu.FOB, 2, "N")}, <b>PESO Neto:</b> {FN_FORMATEAR_NUMERO(resu.PESONETO, 3, "N")} , <b>PESO Bruto:</b> {FN_FORMATEAR_NUMERO(resu.PESOBRUTO, 3, "N")} <br />
                                                //         <b>Desc. comercial: </b>{resu.DESCRIPCIONCOMERCIAL}<strong>, Vía transporte</strong>: {resu.VIATRANSPORTEDESCRIPCION}<br />
                                                //         <strong>Info. Puertos: Código:</strong> {resu.PUERTODESTINOCODIGO} <strong>Puerto:</strong> {resu.PUERTODESTINO} <strong>Cod.País:</strong> {resu.PUERTOPAISCODIGO} <strong>País:</strong> {resu.PUERTOPAIS}
                                                //         <br /><br />
                                                //     </td>
                                                // </tr>
                                                <tr key={resu.INDICE}>
                                                    <td>{resu.EMPRESARUC}</td>
                                                    <td>{resu.EMPRESARAZONSOCIAL}</td>
                                                    <td>{resu.PAISDESTINO}</td>
                                                    <td>{resu.DEPARTAMENTO}</td>
                                                    <td>{resu.DESCRIPCIONCOMERCIAL}</td>
                                                    <td className="text-right">{FN_FORMATEAR_NUMERO(resu.PESONETO, 3, "N")}</td>
                                                    <td className="text-right">{FN_FORMATEAR_NUMERO(resu.FOB, 2, "N")}</td>
                                                    <td>{FN_FORMATEAR_NUMERO_VAR_FOB(resu.FOB_VAR)}</td>
                                                    {/* <b>#{resu.INDICE}</b>
                                                    <Link to={{ pathname: "/partidabolsamxempresa", search: this.fnDevolverSearch(`${resu.EMPRESARUC}`, ``, `${resu.FECHAEMBARQUE}`) }}  >RUC {resu.EMPRESARUC}</Link> | Empresa: {resu.EMPRESARAZONSOCIAL} <br />
                                                    <b>País: </b>{resu.PAISDESTINO} <b>Part.:</b> <Link to={{ pathname: "/partidabolsamxpartida", search: this.fnDevolverSearch(``, `${resu.PARTIDA}`, `${resu.FECHAEMBARQUE}`) }}  >{resu.PARTIDA}</Link> <b>Fecha emb.: </b>{FN_FORMATEAR_FECHA_DESDE_NUMERO(resu.FECHAEMBARQUE)}<br />
                                                    <b>FOB: </b>USD. {FN_FORMATEAR_NUMERO(resu.FOB, 2, "N")}, <b>PESO Neto:</b> {FN_FORMATEAR_NUMERO(resu.PESONETO, 3, "N")} , <b>PESO Bruto:</b> {FN_FORMATEAR_NUMERO(resu.PESOBRUTO, 3, "N")} <br />
                                                    <b>Desc. comercial: </b>{resu.DESCRIPCIONCOMERCIAL}<strong>, Vía transporte</strong>: {resu.VIATRANSPORTEDESCRIPCION}<br />
                                                    <strong>Info. Puertos: Código:</strong> {resu.PUERTODESTINOCODIGO} <strong>Puerto:</strong> {resu.PUERTODESTINO} <strong>Cod.País:</strong> {resu.PUERTOPAISCODIGO} <strong>País:</strong> {resu.PUERTOPAIS} */}
                                                </tr>
                                            )}
                                        </tbody>

                                        <tfoot>
                                            {this.state.resultadototales.map(resutotal =>
                                                <tr key={resutotal.INDICE}>
                                                    <th key={resutotal.INDICE} colSpan={8}>
                                                        TOTAL REGISTROS: {FN_FORMATEAR_NUMERO(resutotal.TOTAL_REGISTROS, 0, "N")} &nbsp;&nbsp;&nbsp;&nbsp;TOTAL FOB: {FN_FORMATEAR_NUMERO(resutotal.TOTAL_FOB, 2, "N")} &nbsp;&nbsp;&nbsp;&nbsp;TOTAL PESO NETO: {FN_FORMATEAR_NUMERO(resutotal.TOTAL_PESONETO, 3, "N")}
                                                    </th>
                                                </tr>
                                            )}

                                        </tfoot>
                                    </table>


                                </div>
                                <div className="">

                                    {this.state.resultadototales.map(resutotal =>
                                        <Paginacion clickHandler={this.fnConsultarFiltros} key={"1"} totalregistros={resutotal.TOTAL_REGISTROS} paginactual={document.getElementById("FPB_paginacion").value} />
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

