import React, { Component } from 'react';
import axios from 'axios'; 
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, FN_RECUPERA_TOKEN, CANTIDAD_REGITROS_X_PAGINA, API_URL, GOOGLE_ANALYTICS_CODE, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, ACTUALIZADO_AL_ANIO, SEPARADOR, FN_FORMATEAR_NUMERO, FN_FORMATEAR_FECHA_DESDE_NUMERO, FN_GENERA_AUDITORIA, NP1ESTILOS, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03 } from '../../Constantes';
import Filtropartidas from '../Filtros/FiltroPartidasBolsa1Anio';
import Paginacion from '../Comunes/Paginacion';
import HeaderReportesB from '../Comunes/HeaderReportesB';
import FooterSesion from '../Comunes/FooterSesion';
import MenuLateral from '../Comunes/MenuLateral';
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

export default class PartidasBolsa1Anio extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            resultado: []
            , resultadototales: []
            , Ocultar: "true"
            , dRegresar: "Volver >>>"
            , dAnioInicialFiltro: ""
            , dMesInicialFiltro: ""
            , dMesFinalFiltro: ""
            , dDescripcionProducto0Filtro: ""
            , dCondicionProducto1Filtro: ""
            , dDescripcionProducto1Filtro: ""
            , dCondicionProducto2Filtro: ""
            , dDescripcionProducto2Filtro: ""
            , dCondicionProducto3Filtro: ""
            , dDescripcionProducto3Filtro: ""
            , dPalabraExactaFiltro: ""
            , dPartidasFiltro: ""
            , dCondicionPartidasFiltro: ""
            , dInicicePaginacionFiltro: ""
            , valoresURL: [{
                AnioInicialFiltroURL: ""
                , MesInicialFiltroURL: ""
                , MesFinalFiltroURL: ""
                , DescripcionProducto0FiltroURL: ""
                , CondicionProducto1FiltroURL: ""
                , DescripcionProducto1FiltroURL: ""
                , CondicionProducto2FiltroURL: ""
                , DescripcionProducto2FiltroURL: ""
                , CondicionProducto3FiltroURL: ""
                , DescripcionProducto3FiltroURL: ""
                , PalabraExactaFiltroURL: ""
                , PartidasFiltroURL: ""
                , CondicionPartidasFiltroURL: ""
                , InicicePaginacionFiltroURL: ""
            }]
            , audit: {}
        }

        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnExportaDatos = this.fnExportaDatos.bind(this);
        this.fnDevolverSearch = this.fnDevolverSearch.bind(this);

        var vURL = decodeURIComponent(this.props.location.search.substring(1));
        var vValores = vURL.split(SEPARADOR);
        if (vValores.length == 14) {
            this.state.valoresURL[0].AnioInicialFiltroURL = vValores[0];
            this.state.valoresURL[0].MesInicialFiltroURL = vValores[1];
            this.state.valoresURL[0].MesFinalFiltroURL = vValores[2];
            this.state.valoresURL[0].DescripcionProducto0FiltroURL = vValores[3];
            this.state.valoresURL[0].CondicionProducto1FiltroURL = vValores[4];
            this.state.valoresURL[0].DescripcionProducto1FiltroURL = vValores[5];
            this.state.valoresURL[0].CondicionProducto2FiltroURL = vValores[6];
            this.state.valoresURL[0].DescripcionProducto2FiltroURL = vValores[7];
            this.state.valoresURL[0].CondicionProducto3FiltroURL = vValores[8];
            this.state.valoresURL[0].DescripcionProducto3FiltroURL = vValores[9];
            this.state.valoresURL[0].PalabraExactaFiltroURL = vValores[10];
            this.state.valoresURL[0].PartidasFiltroURL = vValores[11];
            this.state.valoresURL[0].CondicionPartidasFiltroURL = vValores[12];
            this.state.valoresURL[0].InicicePaginacionFiltroURL = vValores[13];
        }
    }

    fnConsultarFiltros = (pPaginacion, tipo,params) => {
		 if (params != 'init')
            fnRegistrarAuditoriaConsulta(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_BUSCAR, this.state.paramsUrl);
        if (tipo == "P") {
            if (pPaginacion == document.getElementById("FPB_paginacion").value) {
                return;
            }
        }

        const url = `${API_URL}PartidasBolsa/PartidasBolsa1Anio`;
        var vAnioInicial = document.getElementById("FPB_anioinicio").value;
        var vMesInicial = document.getElementById("FPB_mesinicio").value;
        var vMesFinal = document.getElementById("FPB_mesfin").value;
        var vDescripcionProducto0 = document.getElementById("FPB_descripcionproducto0").value;
        var vCondicionProducto1 = document.getElementById("FPB_condicion1").value;
        var vDescripcionProducto1 = document.getElementById("FPB_descripcionproducto1").value;
        var vCondicionProducto2 = document.getElementById("FPB_condicion2").value;
        var vDescripcionProducto2 = document.getElementById("FPB_descripcionproducto2").value;
        var vCondicionProducto3 = document.getElementById("FPB_condicion3").value;
        var vDescripcionProducto3 = document.getElementById("FPB_descripcionproducto3").value;
        var vPalabraExacta = (document.getElementById("FPB_palabraexacta").checked == true ? "S" : "N");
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
                AnioEmbarque: vAnioInicial
                , MesInicialEmbarque: vMesInicial
                , MesFinalEmbarque: vMesFinal
                , DescripcionProducto1: vDescripcionProducto0
                , Condicion2: vCondicionProducto1
                , DescripcionProducto2: vDescripcionProducto1
                , Condicion3: vCondicionProducto2
                , DescripcionProducto3: vDescripcionProducto2
                , Condicion4: vCondicionProducto3
                , DescripcionProducto4: vDescripcionProducto3
                , PalabraExacta: vPalabraExacta
                , Partidas: vPartidas
                , CondicionPartidas: vCondicionPartidas
                , IndicePaginacion: vInicicePaginacion
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {
                this.setState({
                    resultado: datos.data.vResult
                    , resultadototales: datos.data.vResultTotales
                });

                this.setState({ dAnioInicialFiltro: vAnioInicial });
                this.setState({ dMesInicialFiltro: vMesInicial });
                this.setState({ dMesFinalFiltro: vMesFinal });
                this.setState({ dDescripcionProducto0Filtro: vDescripcionProducto0 });
                this.setState({ dCondicionProducto1Filtro: vCondicionProducto1 });
                this.setState({ dDescripcionProducto1Filtro: vDescripcionProducto1 });
                this.setState({ dCondicionProducto2Filtro: vCondicionProducto2 });
                this.setState({ dDescripcionProducto2Filtro: vDescripcionProducto2 });
                this.setState({ dCondicionProducto3Filtro: vCondicionProducto3 });
                this.setState({ dDescripcionProducto3Filtro: vDescripcionProducto3 });
                this.setState({ dPalabraExactaFiltro: vPalabraExacta });
                this.setState({ dPartidasFiltro: vPartidas });
                this.setState({ dCondicionPartidasFiltro: vCondicionPartidas });
                this.setState({ dInicicePaginacionFiltro: vInicicePaginacion });

                if (this.state.resultadototales[0].TOTAL_REGISTROS > 0)
                    this.setState({ Ocultar: "" });
                else
                    this.setState({ Ocultar: "true" });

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

    componentDidMount() {

        document.body.className = "hold-transition sidebar-mini layout-fixed";
        var datosSession = FN_RECUPERA_TOKEN();

        var vUSUARIO = datosSession.username;
        var vCODIGO_OPCION = "REPORTES";
        var vCODIGO_PAGINA = "PART_BOL_1_ANIO";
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

        this.setState({
            audit
        }, async () => {

        });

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

    fnExportaDatos = () => {

        fnRegistrarAuditoriaGlobal(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_EXPORTAR_A_EXCEL);
        const url = `${API_URL}PartidasBolsa/PartidasBolsa1AnioExcel`;
        var vAnioInicial = document.getElementById("FPB_anioinicio").value;
        var vMesInicial = document.getElementById("FPB_mesinicio").value;
        var vMesFinal = document.getElementById("FPB_mesfin").value;
        var vDescripcionProducto0 = document.getElementById("FPB_descripcionproducto0").value;
        var vCondicionProducto1 = document.getElementById("FPB_condicion1").value;
        var vDescripcionProducto1 = document.getElementById("FPB_descripcionproducto1").value;
        var vCondicionProducto2 = document.getElementById("FPB_condicion2").value;
        var vDescripcionProducto2 = document.getElementById("FPB_descripcionproducto2").value;
        var vCondicionProducto3 = document.getElementById("FPB_condicion3").value;
        var vDescripcionProducto3 = document.getElementById("FPB_descripcionproducto3").value;
        var vPalabraExacta = (document.getElementById("FPB_palabraexacta").checked == true ? "S" : "N");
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
                AnioEmbarque: vAnioInicial
                , MesInicialEmbarque: vMesInicial
                , MesFinalEmbarque: vMesFinal
                , DescripcionProducto1: vDescripcionProducto0
                , Condicion2: vCondicionProducto1
                , DescripcionProducto2: vDescripcionProducto1
                , Condicion3: vCondicionProducto2
                , DescripcionProducto3: vDescripcionProducto2
                , Condicion4: vCondicionProducto3
                , DescripcionProducto4: vDescripcionProducto3
                , PalabraExacta: vPalabraExacta
                , Partidas: vPartidas
                , CondicionPartidas: vCondicionPartidas
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {

                let data = datos.data.vResult;

                try {
                    json2excel({
                        data,
                        name: 'Reporte Partidas Bolsa',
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

    render() {

        var sAnioInicialFiltro = this.state.dAnioInicialFiltro;
        var sMesInicialFiltro = this.state.dMesInicialFiltro;
        var sMesFinalFiltro = this.state.dMesFinalFiltro;
        var sDescripcionProducto0Filtro = this.state.dDescripcionProducto0Filtro;
        var sCondicionProducto1Filtro = this.state.dCondicionProducto1Filtro;
        var sDescripcionProducto1Filtro = this.state.dDescripcionProducto1Filtro;
        var sCondicionProducto2Filtro = this.state.dCondicionProducto2Filtro;
        var sDescripcionProducto2Filtro = this.state.dDescripcionProducto2Filtro;
        var sCondicionProducto3Filtro = this.state.dCondicionProducto3Filtro;
        var sDescripcionProducto3Filtro = this.state.dDescripcionProducto3Filtro;
        var sPalabraExactaFiltro = this.state.dPalabraExactaFiltro;
        var sPartidasFiltro = this.state.dPartidasFiltro;
        var sCondicionPartidasFiltro = this.state.dCondicionPartidasFiltro;
        var sInicicePaginacionFiltro = this.state.dInicicePaginacionFiltro;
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
                                    <h1 className="m-0 text-dark">Partidas Bolsa 1 año</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Partidas Bolsa</li>
                                        <li className="breadcrumb-item active">1 año</li>
                                    </ol>
                                </div>
                            </div>
                            <div className="row mb-2">
                                <div className="col-sm-9">
                                    <h1 style={{ fontSize: '14px' }} className="m-0 text-dark"><strong>{MENSAJE_ACTUALIZACION_01} {MENSAJE_ACTUALIZACION_02}</strong> {MENSAJE_ACTUALIZACION_03}</h1>
                                </div>
                            </div>
                        </div>
                    </div>
                    <section className="content">
                        <div className="container-fluid">
                            <Filtropartidas />
                            <form>
                                <div className="form-group text-center mt-4">
                                    <button type="button" className="btn btn-danger" id="FPB_consultar" onClick={() => this.fnConsultarFiltros(1, "C")} ><i className="fas fa-search"></i> Consultar</button>
                                    &nbsp;<button type="button" hidden={this.state.Ocultar} className="btn btn-success" onClick={this.fnExportaDatos}><i className="fas fa-download"></i> Exportar a Excel</button>
                                    {/* LRZD 13022020*/}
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

                                        </thead>
                                        <tbody>
                                            {this.state.resultado.map(resu =>
                                                <tr key={resu.INDICE}><td key={resu.INDICE}>
                                                    <b>#{resu.INDICE}</b>&nbsp;&nbsp;&nbsp;
                                                    <Link to={{ pathname: "/partidabolsaxempresa", search: this.fnDevolverSearch(`${resu.EMPRESARUC}`, ``, `${resu.FECHAEMBARQUE}`) }}  >RUC {resu.EMPRESARUC}</Link> | Empresa: {resu.EMPRESARAZONSOCIAL} <br />
                                                    <b>cPaís:</b>{resu.PAISDESTINOCODIGO} <b>País:</b>{resu.PAISDESTINO} <b>Part.:</b> <Link to={{ pathname: "/partidabolsaxpartida", search: this.fnDevolverSearch(``, `${resu.PARTIDA}`, `${resu.FECHAEMBARQUE}`) }}  >{resu.PARTIDA}</Link>
                                                    &nbsp;<b>Fecha emb.:</b> {FN_FORMATEAR_FECHA_DESDE_NUMERO(resu.FECHAEMBARQUE)}<br />
                                                    <b>FOB: </b>USD. {FN_FORMATEAR_NUMERO(resu.FOB, 2, "N")}, <b>PESO Neto:</b> {FN_FORMATEAR_NUMERO(resu.PESONETO, 3, "N")} , <b>PESO Bruto:</b> {FN_FORMATEAR_NUMERO(resu.PESOBRUTO, 3, "N")} <br />
                                                    <b>Desc. comercial: </b>{resu.DESCRIPCIONCOMERCIAL}<strong>, Vía transporte</strong>: {resu.VIATRANSPORTEDESCRIPCION}<br />
                                                    <strong>INF. DE PUERTO: C&oacute;digo:</strong> {resu.PUERTODESTINOCODIGO} <strong>Puerto:</strong> {resu.PUERTODESTINO} <strong>Cod.País:</strong> {resu.PUERTOPAISCODIGO} <strong>País:</strong> {resu.PUERTOPAIS}
                                                    <br /><br />
                                                </td></tr>

                                            )}
                                        </tbody>
                                        <tfoot>
                                            {this.state.resultadototales.map(resutotal =>
                                                <tr key={resutotal.INDICE}><th key={resutotal.INDICE}>
                                                    TOTAL REGISTROS: {FN_FORMATEAR_NUMERO(resutotal.TOTAL_REGISTROS, 0, "N")} &nbsp;&nbsp;&nbsp;&nbsp;TOTAL FOB: {FN_FORMATEAR_NUMERO(resutotal.TOTAL_FOB, 2, "N")} &nbsp;&nbsp;&nbsp;&nbsp;TOTAL PESO NETO: {FN_FORMATEAR_NUMERO(resutotal.TOTAL_PESONETO, 3, "N")}
                                                </th></tr>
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

