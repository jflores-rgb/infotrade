import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { API_URL, SEPARADOR, FN_FORMATEAR_NUMERO } from '../../Constantes';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_MES_F, FN_DEVOLVER_MES_LETRAS_MAYUSCULA, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, ACTUALIZADO_AL_ANIO, NP1ESTILOS, FN_GENERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03 } from '../../Constantes';
import Filtro from '../Filtros/FiltroEjecutivoCuadroPaisSector';
import HeaderReportesB from '../Comunes/HeaderReportesB';
import FooterSesion from '../Comunes/FooterSesion';
import MenuLateral from '../Comunes/MenuLateral';
import TituloData from '../Comunes/TituloData';
import ParamsData from '../Comunes/Params';
import $ from "jquery";
import { BrowserRouter as Router, Link } from "react-router-dom";
//Google Analytics
import ReactGA from 'react-ga';

//Google Analytics
var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
//ReactGA.initialize('UA-8757140-5');
// ReactGA.initialize(CodigoGoogleAnalytics);
// ReactGA.pageview(window.location.pathname);

export default class EjecutivoCuadroPaisSector extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            dAnioInicio: ""
            , dAnioFin: ""
            , dMesInicio: ""
            , dMesFin: ""
            , resultado: []
            , resultadoTotales: []
            , resultadoSector: []
        }
        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
    }

    fnConsultarFiltros = (pFlag, params) => {
        if (params != 'init')
            fnRegistrarAuditoriaConsulta(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_BUSCAR, this.state.paramsUrl);

        const url = `${API_URL}Exportaciones/ExportacionesEjecutivoSectorPorPaisListar`;

        var vCodigoPais = document.getElementById("FIL_Pais").value;
        var vAnioInicial = document.getElementById("FIL_anioinicio").value;
        var vAnioFin = document.getElementById("FIL_aniofin").value;
        var vMesInicial = document.getElementById("FIL_mesinicio").value;
        var vMesFin = document.getElementById("FIL_mesfin").value;
        var vExportacionExcel = "N";

        if (pFlag == "I") {
            vCodigoPais = "US";
            vAnioInicial = "2019";//ACTUALIZADO_AL_ANIO;
            vMesInicial = "01";//ACTUALIZADO_AL_MES;
            vAnioFin = ACTUALIZADO_AL_ANIO;//"2020";
            vMesFin = ACTUALIZADO_AL_MES_F;//"03";
        }

        if (vAnioInicial > vAnioFin || vAnioInicial == vAnioFin) {
            alert("El Año 1 no puede ser mayor o igual al Año 2");
            return;
        }

        if (vMesInicial > vMesFin) {
            alert("El Mes Inicio no puede ser mayor al Mes Fin");
            return;
        }

        if (parseFloat(vAnioInicial + vMesInicial) > parseFloat(ACTUALIZADO_AL_ANIO + ACTUALIZADO_AL_MES)) {
            this.setState({
                resultado: []
                , resultadoSector: []
                , resultadoTotales: []
            });
            alert("El periodo de análisis no puede ser mayor a " + ACTUALIZADO_AL_MES + "/" + ACTUALIZADO_AL_ANIO);
            return;
        }

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                CodigoPaisConsulta: vCodigoPais
                , Anio1Consulta: vAnioFin
                , Mes1Consulta: vMesInicial
                , Anio2Consulta: vAnioInicial
                , Mes2Consulta: vMesFin
                , ExportacionExcel: vExportacionExcel
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((data) => {
                this.setState({
                    resultado: data.data.vResultExportacion,
                    resultadoSector: data.data.vResultSector,
                    resultadoTotales: data.data.vResultTotales
                });

                this.setState({ dAnioInicio: vAnioInicial });
                this.setState({ dAnioFin: vAnioFin });
                this.setState({ dMesInicio: vMesInicial });
                this.setState({ dMesFin: vMesFin });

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
            var vCODIGO_PAGINA = "EXP_EJE_POR_PAIS_SECTOR";
            var vCODIGO_SUBPAGINA = "";

            // //Google Analytics
            // var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
            // //ReactGA.initialize('UA-8757140-5');
            ReactGA.initialize(CodigoGoogleAnalytics);
            // ReactGA.pageview(window.location.pathname + window.location.search + vUSUARIO);

            FN_GENERA_AUDITORIA(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);

            this.fnConsultarFiltros("I", 'init');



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

    render() {

        var sAnioInicio = this.state.dAnioInicio;
        var sAnioFin = this.state.dAnioFin;
        var sMesInicio = this.state.dMesInicio;
        var sMesFin = this.state.dMesFin;

        return (
            <React.Fragment>
                <HeaderReportesB></HeaderReportesB>
                <MenuLateral></MenuLateral>

                <section style={NP1ESTILOS} className="content-wrapper">
                    <div className="content-header">
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-7">
                                    <h1 style={{ fontSize: '22px' }} className="m-0 text-dark">Exportaciones del Perú por Sectores Económicos</h1>
                                </div>
                                <div className="col-sm-5">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Exportaciones - Ejecutivo</li>
                                        <li className="breadcrumb-item active">Por país sector</li>
                                    </ol>
                                </div>
                            </div>
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    <a className="m-0 text-dark"> {FN_DEVOLVER_MES_LETRAS_MAYUSCULA(sMesInicio)}  -  {FN_DEVOLVER_MES_LETRAS_MAYUSCULA(sMesFin)}  {sAnioFin} / {sAnioInicio} (Millones de dólares)</a>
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
                            <Filtro />
                            <form>
                                <div className="form-group text-center mt-4">
                                    <button type="button" className="btn btn-danger" id="FPB_consultar" onClick={() => this.fnConsultarFiltros("C")} ><i className="fas fa-search"></i> Consultar</button>
                                </div>
                                <br></br>
                                <div className="table-responsive" id="resultadoBusqueda">
                                    <table style={{ width: '900px', marginLeft: 'auto', marginRight: 'auto' }} className="table table-bordered">
                                        <thead>
                                            {this.state.resultadoTotales.map(resu =>
                                                <tr key={resu.SECTOR}>
                                                    <th scope="col">SECTOR</th>
                                                    <th scope="col">{resu.PERIODO_1}</th>
                                                    <th scope="col">{resu.PERIODO_2}</th>
                                                    <th scope="col">{resu.PERIODO_3}</th>
                                                </tr>
                                            )}
                                        </thead>
                                        <tbody>
                                            {this.state.resultado.map(res =>
                                                <tr key={res.INDICE}>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_text_2" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_text" : ""}>{(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? res.SECTOR : '\xa0\xa0\xa0\xa0\xa0\xa0' + FN_LETRA_CAPITAL(res.SECTOR)} </td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_1, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_2, 2, "N")}</td>
                                                    <td className={(res.TIPO_REGISTRO == "TS" && res.TIPO_MONTO == "T") ? "table_td_right3" : (res.TIPO_REGISTRO == "MS" && res.TIPO_MONTO == "N") ? "table_td_right2" : "table_td_right"}>{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_3, 2, "N")}</td>
                                                    {/* <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_text" : ""}>{(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? res.SECTOR : FN_LETRA_CAPITAL(res.SECTOR)} </td>
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_1, 2, "N")}</td>                                       
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_2, 2, "N")}</td>
                                         <td className={(res.TIPO_REGISTRO == "MS" || res.TIPO_REGISTRO == "TS") ? "table_td_right2" : "table_td_right"} >{FN_FORMATEAR_NUMERO(res.TOTAL_FOB_3, 2, "N")}</td>
                                         */}
                                                </tr>)}
                                            {this.state.resultadoTotales.map(resu =>
                                                <tr key={resu.SECTOR}>
                                                    <td className="table_td_text_2">{resu.SECTOR}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_1, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_2, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_3, 2, "N")}</td>
                                                </tr>)}

                                            <tr><td colSpan="14" className="table_border_bottom_red">&nbsp;</td></tr>

                                            {this.state.resultadoTotales.map(resu =>
                                                <tr key={resu.SECTOR}>
                                                    <td className="table_th_titulo">SECTOR</td>
                                                    <td className="table_th_titulo">{resu.PERIODO_1}</td>
                                                    <td className="table_th_titulo">{resu.PERIODO_2}</td>
                                                    <td className="table_th_titulo">{resu.PERIODO_3}</td>
                                                </tr>
                                            )}
                                            {this.state.resultadoSector.map(resuGS =>
                                                <tr key={resuGS.SECTOR}>
                                                    <td>{'\xa0\xa0\xa0\xa0\xa0\xa0' + FN_LETRA_CAPITAL(resuGS.SECTOR)}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_1, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_2, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuGS.TOTAL_FOB_3, 2, "N")}</td>
                                                </tr>)}
                                            {this.state.resultadoTotales.map(resu =>
                                                <tr key={resu.SECTOR}>
                                                    <td className="table_td_text_2">{resu.SECTOR}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_1, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_2, 2, "N")}</td>
                                                    <td className="table_td_right3">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_3, 2, "N")}</td>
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
