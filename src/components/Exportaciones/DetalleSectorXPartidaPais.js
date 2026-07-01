import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, API_URL, CANTIDAD_REGITROS_X_PAGINA, SEPARADOR, FN_FORMATEAR_NUMERO } from '../../Constantes';
import { ACTUALIZADO_AL_DIA, GOOGLE_ANALYTICS_CODE, FN_RECUPERA_TOKEN, ACTUALIZADO_AL_MES, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, ACTUALIZADO_AL_ANIO, NP1ESTILOS, FN_RECUPERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03 } from '../../Constantes';
import Filtro from '../Filtros/FiltroPeriodoSimple';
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

export default class DetalleSectorXPartidaPais extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            resultado: []
            , resultadototales: []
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
            , filtro_anioinicio: ""
            , filtro_mesinicio: ""
            , filtro_partida: ""
            , filtro_partidadescripcion: ""
            , dRegresar: "Volver >>>"
            , audit: {}
        }
        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnDevolverSearch = this.fnDevolverSearch.bind(this);

        var vURL = decodeURIComponent(this.props.location.search.substring(1));
        var vValores = vURL.split(SEPARADOR);

        if (vValores.length == 4) {
            this.state.valoresURL[0].mesinicioURL = vValores[1];
            this.state.valoresURL[0].anioinicioURL = vValores[2];
            this.state.valoresURL[0].partidaURL = vValores[0];
            this.state.valoresURL[0].partidadescripcionURL = vValores[3];
            this.state.valoresURL[0].paiscodigoURL = "";
            this.state.valoresURL[0].paisdescripcionURL = "";
        }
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
            datosAuditoria.CODIGO_SUBPAGINA = "EXP_EJE_CUADRO_MENSUAL_SECTOR_PART_PAIS";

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

            this.setState({
                audit
            }, async () => {
                this.fnConsultarFiltros("1", "I",'init');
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

    fnConsultarFiltros = (pPaginacion, pFlag, params) => {
        if (params != 'init')
            fnRegistrarAuditoriaConsulta(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_BUSCAR, this.state.paramsUrl);
        // pFlag "C"=consulta   "I"=inicial
        const url = `${API_URL}Exportaciones`;
        var vAnioInicial = document.getElementById("FIL_anioinicio").value;
        var vMesInicial = document.getElementById("FIL_mesinicio").value;
        var vPartida = document.getElementById("FIL_partida").value;
        document.getElementById("FIL_paginacion").value = pPaginacion;
        var vIndicePaginacion = document.getElementById("FIL_paginacion").value;
        var vPartidaDescripcion = document.getElementById("FIL_partidadescripcion").value;

        if (pFlag == "I") {
            var vURL = decodeURIComponent(this.props.location.search.substring(1));
            var vValores = vURL.split(SEPARADOR);
            if (vValores.length == 4) {
                vAnioInicial = vValores[2];
                vMesInicial = vValores[1];
                vPartida = vValores[0];
                vPartidaDescripcion = vValores[3];
            }
        }

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                "TIPOCONSULTA": "EjecutivoCuadroMensualSectorPartida"
                , "Anio1Consulta": vAnioInicial
                , "Mes1Consulta": vMesInicial
                , "Partida": vPartida
                , "IndicePaginacion": vIndicePaginacion

            }
            , { headers: { 'Accept': 'application/json' } })
            .then((data) => {
                this.setState({
                    resultado: data.data.vResult
                    , resultadototales: data.data.vResultTotales
                    , filtro_anioinicio: vAnioInicial
                    , filtro_mesinicio: vMesInicial
                    , filtro_partida: vPartida
                    , filtro_partidadescripcion: vPartidaDescripcion
                });
                spinner.setAttribute('hidden', '');
            })
            .catch(function (error) {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });
    }

    fnDevolverSearch02(sDatoFiltro, sTipoDatoFiltro) {
        var vSeparador = SEPARADOR;
        var vTrama = "";
        vTrama = vTrama +
            sDatoFiltro + vSeparador +
            sTipoDatoFiltro;

        return encodeURIComponent(vTrama);
    }

    fnExportaDatos = () => {
        // pFlag "C"=consulta   "I"=inicial
        fnRegistrarAuditoriaGlobal(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_EXPORTAR_A_EXCEL);
        const url = `${API_URL}Exportaciones/EjecutivoCuadroMensualSectorPartidaExcel`;
        var vAnioInicial = document.getElementById("FIL_anioinicio").value;
        var vMesInicial = document.getElementById("FIL_mesinicio").value;
        var vPartida = document.getElementById("FIL_partida").value;

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                "Anio1Consulta": vAnioInicial
                , "Mes1Consulta": vMesInicial
                , "Partida": vPartida
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {

                let data = datos.data.vResult;
                try {
                    json2excel({
                        data,
                        name: 'Reporte Expo Países x Partida',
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

    fnDevolverSearch(pPartida, pMes, pAnio, pPartidaDescripcion, pPaisCodigo, pPaisDescripcion) {
        var vSeparador = SEPARADOR;
        var vTrama = "";
        vTrama = vTrama +
            pPartida + vSeparador +
            pMes + vSeparador +
            pAnio + vSeparador +
            pPartidaDescripcion + vSeparador +
            pPaisCodigo + vSeparador +
            pPaisDescripcion;

        return encodeURIComponent(vTrama);
    }

    render() {
        var vFiltro_AnioInicio = this.state.filtro_anioinicio;
        var vFiltro_MesInicio = FN_DEVOLVER_MES_LETRAS(this.state.filtro_mesinicio);
        var vFiltro_Partida = this.state.filtro_partida;
        var vFiltro_PartidaDescripcion = this.state.filtro_partidadescripcion;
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
                                    <h1 className="m-0 text-dark">Países por partida</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Exportaciones</li>
                                        <li className="breadcrumb-item active">Países por partida</li>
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
                            <Filtro ValoresURL={this.state.valoresURL[0]} />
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
                                        <ReactHTMLTableToExcel className="btn btn-success" table="tblSectorPartidaPais" filename="Reporte Expo Países x Partida" sheet="Sheet" buttonText="Exportar a Excel" />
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

                                    <div id="div_puntonavegacion" >
                                        <b>FILTROS</b>&nbsp;&nbsp;&nbsp; Año: {vFiltro_AnioInicio} | Mes: {vFiltro_MesInicio} | Partida: {vFiltro_Partida}-{vFiltro_PartidaDescripcion}
                                    </div>
                                </div>

                                <hr />
                                <div className="table-responsive" id="resultadoBusqueda">
                                    <table className="table table-bordered">
                                        <thead>
                                            <tr>
                                                <th scope="col">#</th>
                                                <th scope="col">Detallar</th>
                                                <th scope="col">Código País</th>
                                                <th scope="col">País</th>
                                                <th scope="col">Peso Neto KG</th>
                                                <th scope="col">Valor FOB USD</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {this.state.resultado.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    <td>{resu.INDICE}</td>
                                                    <td ><Link to={{ pathname: "/detsectorxpartpaisempr", search: this.fnDevolverSearch(`${resu.PARTIDA}`, `${resu.MESACTUAL}`, `${resu.ANIOACTUAL}`, `${resu.PARTIDADESCRIPCION}`, `${resu.PAISCODIGO}`, `${resu.PAISNOMBRE}`) }}  >[Empr]</Link></td>
                                                    <td >{resu.PAISCODIGO}</td>
                                                    <td >{resu.PAISNOMBRE}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.FOB, 2, "N")}</td>
                                                </tr>
                                            )}
                                        </tbody>
                                        <tfoot>
                                            {/* {this.state.resultadototales.map(resutotal =>
                                                <tr key={resutotal.INDICE}><td colSpan="6" className="table_td_right" key={resutotal.INDICE}>
                                                    <b>TOTAL REGISTROS: {FN_FORMATEAR_NUMERO(resutotal.TOTAL_REGISTROS, 0, "N")} &nbsp;&nbsp;&nbsp;&nbsp;TOTAL PESO NETO: {FN_FORMATEAR_NUMERO(resutotal.TOTAL_PESONETO, 3, "N")} &nbsp;&nbsp;&nbsp;&nbsp;TOTAL FOB: {FN_FORMATEAR_NUMERO(resutotal.TOTAL_FOB, 2, "N")} </b>
                                                </td></tr>
                                            )} */}

                                            {this.state.resultadototales.map(resuTotal =>
                                                <tr key={resuTotal.INDICE}>
                                                    <td className="table_td_text" colSpan="4">TOTAL DE LOS {resuTotal.TOTAL_REGISTROS} REGISTROS</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTAL_PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTAL_FOB, 2, "N")}</td>
                                                </tr>
                                            )}

                                        </tfoot>
                                    </table>

                                    <br></br>
                                    <br></br>

                                    <table id="tblSectorPartidaPais" hidden={true} className="table table-bordered">
                                        <thead>
                                            <tr>
                                                <th scope="col">#</th>
                                                <th scope="col">Código País</th>
                                                <th scope="col">País</th>
                                                <th scope="col">Peso Neto KG</th>
                                                <th scope="col">Valor FOB USD</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {this.state.resultado.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    <td>{resu.INDICE}</td>
                                                    <td >{resu.PAISCODIGO}</td>
                                                    <td >{resu.PAISNOMBRE}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.FOB, 2, "N")}</td>
                                                </tr>
                                            )}
                                        </tbody>
                                        <tfoot>
                                            {this.state.resultadototales.map(resuTotal =>
                                                <tr key={resuTotal.INDICE}>
                                                    <td className="table_td_text" colSpan="3">TOTAL DE LOS {resuTotal.TOTAL_REGISTROS} REGISTROS</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTAL_PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTAL_FOB, 2, "N")}</td>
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

