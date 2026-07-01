import React, { Component } from 'react';
import axios from 'axios'; 
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, API_URL, FN_RECUPERA_TOKEN, CANTIDAD_REGITROS_X_PAGINA, SEPARADOR, FN_FORMATEAR_NUMERO, FN_FORMATEAR_FECHA_DESDE_NUMERO, GOOGLE_ANALYTICS_CODE } from '../../Constantes';
import { ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, ACTUALIZADO_AL_ANIO, NP1ESTILOS, FN_RECUPERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03 } from '../../Constantes';
import FiltropartidasPartida from '../Filtros/FiltroPartidasBolsaMultiplesAniosxPartida';
import Paginacion from '../Comunes/Paginacion';
import { BrowserRouter as Router, Link } from "react-router-dom";
import HeaderReportesB from '../Comunes/HeaderReportesB';
import FooterSesion from '../Comunes/FooterSesion';
import MenuLateral from '../Comunes/MenuLateral';
import $ from "jquery";
import { json2excel } from '../../utils/json2excel';
//Google Analytics
import ReactGA from 'react-ga';

//Google Analytics
var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
//ReactGA.initialize('UA-8757140-5');
// ReactGA.initialize(CodigoGoogleAnalytics);
// ReactGA.pageview(window.location.pathname);

export default class PartidasBolsaMultiplesAniosxPartida extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            resultado: []
            , resultadototales: []
            , Ocultar: "true"
            , dRegresar: "Volver >>>"
            , valoresURL: [{
                partidaURL: ""
                , mesinicioURL: ""
                , mesfinURL: ""
                , anioinicioURL: ""
                , aniofinURL: ""
                , producto0: ""
                , condicion1: ""
                , producto1: ""
                , condicion2: ""
                , producto2: ""
                , palabraexacta: ""
            }]
            , audit: {}
        }
        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnDevolverSearch = this.fnDevolverSearch.bind(this);

        var vURL = decodeURIComponent(this.props.location.search.substring(1));
        var vValores = vURL.split(SEPARADOR);
        if (vValores.length == 11) {
            this.state.valoresURL[0].partidaURL = vValores[0];
            this.state.valoresURL[0].anioinicioURL = vValores[1];
            this.state.valoresURL[0].aniofinURL = vValores[2];
            this.state.valoresURL[0].mesinicioURL = vValores[3];
            this.state.valoresURL[0].mesfinURL = vValores[4];
            this.state.valoresURL[0].producto0 = vValores[5];
            this.state.valoresURL[0].condicion1 = vValores[6];
            this.state.valoresURL[0].producto1 = vValores[7];
            this.state.valoresURL[0].condicion2 = vValores[8];
            this.state.valoresURL[0].producto2 = vValores[9];
            this.state.valoresURL[0].palabraexacta = vValores[10];
        }
    }

    fnConsultarFiltros = (pPaginacion, pFlag,params) => {
		 if (params != 'init')
            fnRegistrarAuditoriaConsulta(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_BUSCAR, this.state.paramsUrl);
        // pFlag "C"=consulta   "I"=inicial
        const url = `${API_URL}PartidasBolsa/PartidasBolsaMultipleAnioDuasPartida`;
        var vAnioInicial = document.getElementById("FPB_anioinicio").value;
        var vAnioFinal = document.getElementById("FPB_aniofin").value;
        var vMesInicial = document.getElementById("FPB_mesinicio").value;
        var vMesFinal = document.getElementById("FPB_mesfin").value;
        var vDescripcionProducto0 = document.getElementById("FPB_descripcionproducto0").value;
        var vCondicionProducto1 = document.getElementById("FPB_condicion1").value;
        var vDescripcionProducto1 = document.getElementById("FPB_descripcionproducto1").value;
        var vCondicionProducto2 = document.getElementById("FPB_condicion2").value;
        var vDescripcionProducto2 = document.getElementById("FPB_descripcionproducto2").value;
        var vPalabraExacta = (document.getElementById("FPB_palabraexacta").checked == true ? "S" : "N");
        var vPartida = document.getElementById("FPB_partida").value;
        document.getElementById("FPB_paginacion").value = pPaginacion;
        var vInicicePaginacion = document.getElementById("FPB_paginacion").value;

        if (pFlag == "I") {
            var vURL = decodeURIComponent(this.props.location.search.substring(1));
            var vValores = vURL.split(SEPARADOR);
            if (vValores.length == 11) {
                vAnioInicial = vValores[1];
                vAnioFinal = vValores[2];
                vMesInicial = vValores[3];
                vMesFinal = vValores[4];
                vDescripcionProducto0 = vValores[5];
                vCondicionProducto1 = vValores[6];
                vDescripcionProducto1 = vValores[7];
                vCondicionProducto2 = vValores[8];
                vDescripcionProducto2 = vValores[9];
                vPalabraExacta = vValores[10];
                vPartida = vValores[0];
            }
        }

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                AnioInicialEmbarque: vAnioInicial
                , AnioFinalEmbarque: vAnioFinal
                , MesInicialEmbarque: vMesInicial
                , MesFinalEmbarque: vMesFinal
                , DescripcionProducto1: vDescripcionProducto0
                , Condicion2: vCondicionProducto1
                , DescripcionProducto2: vDescripcionProducto1
                , Condicion3: vCondicionProducto2
                , DescripcionProducto3: vDescripcionProducto2
                , PalabraExacta: vPalabraExacta
                , Partidas: vPartida
                , CondicionPartidas: "S"
                , IndicePaginacion: vInicicePaginacion
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((data) => {
                this.setState({
                    resultado: data.data.vResult
                    , resultadototales: data.data.vResultTotales
                });

                // LRZD 19022020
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

    fnExportaDatos = () => {

        fnRegistrarAuditoriaGlobal(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_EXPORTAR_A_EXCEL);
        const url = `${API_URL}PartidasBolsa/PartidasBolsaMultipleAnioDuasPartidaExcel`;
        var vAnioInicial = document.getElementById("FPB_anioinicio").value;
        var vAnioFinal = document.getElementById("FPB_aniofin").value;
        var vMesInicial = document.getElementById("FPB_mesinicio").value;
        var vMesFinal = document.getElementById("FPB_mesfin").value;
        var vDescripcionProducto0 = document.getElementById("FPB_descripcionproducto0").value;
        var vCondicionProducto1 = document.getElementById("FPB_condicion1").value;
        var vDescripcionProducto1 = document.getElementById("FPB_descripcionproducto1").value;
        var vCondicionProducto2 = document.getElementById("FPB_condicion2").value;
        var vDescripcionProducto2 = document.getElementById("FPB_descripcionproducto2").value;
        var vPalabraExacta = (document.getElementById("FPB_palabraexacta").checked == true ? "S" : "N");
        var vPartida = document.getElementById("FPB_partida").value;

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                AnioInicialEmbarque: vAnioInicial
                , AnioFinalEmbarque: vAnioFinal
                , MesInicialEmbarque: vMesInicial
                , MesFinalEmbarque: vMesFinal
                , DescripcionProducto1: vDescripcionProducto0
                , Condicion2: vCondicionProducto1
                , DescripcionProducto2: vDescripcionProducto1
                , Condicion3: vCondicionProducto2
                , DescripcionProducto3: vDescripcionProducto2
                , PalabraExacta: vPalabraExacta
                , Partidas: vPartida
                , CondicionPartidas: "S"
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {
                let data = datos.data.vResult;
                try {
                    json2excel({
                        data,
                        name: 'ReportePartidasBolsaMAPartida',
                        formatDate: 'dd/mm/yyyy'
                    });
                } catch (e) {
                    alert('export error: ' + e);
                    console.error('export error: ');
                }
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

        var datosAuditoria = FN_RECUPERA_AUDITORIA();
        datosAuditoria.CODIGO_SUBPAGINA = "PART_BOL_MULTIPLES_ANIOS_PART";
        let audit = {
            vUSUARIO: datosAuditoria.USUARIO,
            vCODIGO_OPCION: datosAuditoria.CODIGO_OPCION,
            vCODIGO_PAGINA: datosAuditoria.CODIGO_PAGINA,
            vCODIGO_SUBPAGINA: datosAuditoria.CODIGO_SUBPAGINA,
            vURL: `${API_URL}user/RegistrarAuditoria`
        }
        //Google Analytics
        // ReactGA.initialize('IF-INF000-01');
        // ReactGA.pageview(window.location.pathname + window.location.search + datosAuditoria.USUARIO);

        if (datosSession == null) {
            const spinner = document.getElementById("spinner");
            spinner.removeAttribute('hidden');
            $("#div_mensaje_spinner").html("Sesión expirada, por favor vuelva a ingresar sus credenciales");
            setTimeout(function () {
                window.location.href = '/login';
            }, 2000);
        } else {
            this.setState({
                audit
            }, async () => {
                this.fnConsultarFiltros("1", "I",'init');
            });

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
        return (
            <React.Fragment>
                <HeaderReportesB></HeaderReportesB>
                <MenuLateral></MenuLateral>
                <section style={NP1ESTILOS} className="content-wrapper">
                    <div className="content-header">
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    <h1 style={{ fontSize: '22px' }} className="m-0 text-dark">Partidas Bolsa Múltiples años por Partidas</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Partidas Bolsa</li>
                                        <li className="breadcrumb-item active">Múltiples años por Partidas</li>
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
                            <FiltropartidasPartida ValoresURL={this.state.valoresURL[0]} />
                            <form>
                                <div className="form-group text-center mt-4">
                                    <button type="button" className="btn btn-danger" id="FPB_consultar" onClick={() => this.fnConsultarFiltros(1, "C")} ><i className="fas fa-search"></i> Consultar</button>
                                    &nbsp;<button type="button" hidden={this.state.Ocultar} className="btn btn-success" onClick={this.fnExportaDatos}><i className="fas fa-download"></i> Exportar a Excel</button>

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
                                                    <b>RUC:</b> <Link to={{ pathname: "/partidabolsamxempresa", search: this.fnDevolverSearch(`${resu.EMPRESARUC}`, ``, `${resu.FECHAEMBARQUE}`) }}  >{resu.EMPRESARUC}</Link> | <b>Empresa:</b> {resu.EMPRESARAZONSOCIAL}&nbsp;&nbsp;&nbsp;<b>Fecha embarque: </b>{FN_FORMATEAR_FECHA_DESDE_NUMERO(resu.FECHAEMBARQUE)}<br />
                                                    <b>Código País: </b>{resu.PAISDESTINOCODIGO}&nbsp;&nbsp;&nbsp;<b>Partida:</b> {resu.PARTIDA}&nbsp;&nbsp;&nbsp;
                                                    <b>Descripcion comercial: </b>{resu.DESCRIPCIONCOMERCIAL}&nbsp;&nbsp;&nbsp;<br />
                                                    <b>FOB: </b>USD. {FN_FORMATEAR_NUMERO(resu.FOB, 2, "N")}, <b>PESO Neto:</b> {FN_FORMATEAR_NUMERO(resu.PESONETO, 3, "N")} , <b>PESO Bruto:</b> {FN_FORMATEAR_NUMERO(resu.PESOBRUTO, 3, "N")} <br />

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

