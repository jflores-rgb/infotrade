import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { API_URL, SEPARADOR, FN_FORMATEAR_NUMERO } from '../../Constantes';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_MES_F, FN_DEVOLVER_MES_LETRAS_MAYUSCULA, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, ACTUALIZADO_AL_ANIO, NP1ESTILOS, FN_GENERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03, NADM1ESTILOS } from '../../Constantes';
import Filtro from '../Filtros/FiltroEjecutivoImpBalanza';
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

export default class EjecutivoImpBalanza extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            dAnioCol01: ""
            , dAnioCol02: ""
            , dAnioCol03: ""
            , dAnioCol04: ""
            , dAnioCol05: ""
            , dPathname: "/detImpRankingPart"
            , option: 'Partida'
            , Ocultar: ""
            , dAnioFiltro: ""
            , dMesInicioFiltro: ""
            , dMesFinFiltro: ""
            , dCodigoPaisFiltro: ""
            , dPaisFiltro: ""
            , dTipoProcesoFiltro: ""
            , resultado: []
            , msgGeneralReporte: ''
            , audit: {}
            , valoresURL: [{
                AnioInicialURL: ""
                , MesInicialURL: ""
                , MesFinURL: ""
                , CodigoPaisURL: ""
                , TipoProcesoURL: ""
            }]
        }
        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);

        var vURL = decodeURIComponent(this.props.location.search.substring(1));
        var vValores = vURL.split(SEPARADOR);

        if (vValores.length == 16) {
            this.state.valoresURL[0].AnioInicialURL = vValores[7];
            this.state.valoresURL[0].MesInicialURL = vValores[8];
            this.state.valoresURL[0].MesFinURL = vValores[9];
            this.state.valoresURL[0].TipoProcesoURL = vValores[14];
            this.state.valoresURL[0].CodigoPaisURL = vValores[15];
            this.state.valoresURL[0].IndicadorURL = "detTotal";
        }

    }

    fnConsultarFiltros = (pFlag, params) => {
        if (params != 'init')
            fnRegistrarAuditoriaConsulta(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_BUSCAR, this.state.paramsUrl);

        const url = `${API_URL}Importaciones/ExpEjecutivoBalanzaListar`;

        var vCodigoPais = "";
        var vPais = "";
        var vAnioInicial = "";
        var vMesInicial = "";
        var vMesFin = "";
        var vTipoProceso = "";
        var vExportacionExcel = "N";

        if (pFlag == "C") {
            vCodigoPais = document.getElementById("FIL_Pais").value;
            vAnioInicial = document.getElementById("FIL_anioinicio").value;
            vMesInicial = document.getElementById("FIL_mesinicio").value;
            vMesFin = document.getElementById("FIL_mesfin").value;
            var jPais = document.getElementById("FIL_Pais");
            var iPais = jPais.options[jPais.selectedIndex].text;

            if (iPais == "Todos los paises")
                vPais = "";
            else
                vPais = "(" + iPais + ")";

            if (document.getElementById("FAD_RadioEmpresa").checked == true)
                vTipoProceso = "Empresa";

            if (document.getElementById("FAD_RadioPais").checked == true)
                vTipoProceso = "Pais";

            if (document.getElementById("FAD_RadioPartida").checked == true)
                vTipoProceso = "Partida";
        }

        if (pFlag == "I") {
            vCodigoPais = "";
            vPais = "";
            vAnioInicial = "2020";
            vMesInicial = "01";
            vMesFin = "01";
            vTipoProceso = "Partida";
        }

        if (pFlag == "F") {
            vAnioInicial = this.state.valoresURL[0].AnioInicialURL;
            vMesInicial = this.state.valoresURL[0].MesInicialURL;
            vMesFin = this.state.valoresURL[0].MesFinURL;
            vCodigoPais = this.state.valoresURL[0].CodigoPaisURL;
            vTipoProceso = this.state.valoresURL[0].TipoProcesoURL;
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
                , Anio1Consulta: vAnioInicial
                , Mes1Consulta: vMesInicial
                , Mes2Consulta: vMesFin
                , ExportacionExcel: vExportacionExcel
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((data) => {
                this.setState({
                    resultado: data.data.vResultImportacion
                });

                if (this.state.resultado.length > 0) {
                    this.setState({ Ocultar: "" });
                    this.setState({ dAnioCol01: vAnioInicial - 4 });
                    this.setState({ dAnioCol02: vAnioInicial - 3 });
                    this.setState({ dAnioCol03: vAnioInicial - 2 });
                    this.setState({ dAnioCol04: vAnioInicial - 1 });
                    this.setState({ dAnioCol05: vAnioInicial });

                    this.setState({ dCodigoPaisFiltro: vCodigoPais });
                    this.setState({ dPaisFiltro: vPais });
                    this.setState({ dTipoProcesoFiltro: vTipoProceso });
                    this.setState({ dAnioFiltro: vAnioInicial });
                    this.setState({ dMesInicioFiltro: vMesInicial });
                    this.setState({ dMesFinFiltro: vMesFin });
                }
                else {
                    this.setState({ Ocultar: "true" });
                    alert(this.state.msgGeneralReporte);
                }

                let resultadoFilter = this.state.resultado.filter(x => {
                    if (x.TOTAL_FOB_1 == 0 && x.TOTAL_FOB_2 == 0 && x.TOTAL_FOB_3 == 0 && x.TOTAL_FOB_4 == 0 && x.TOTAL_FOB_5 == 0) return x;
                });

                if (resultadoFilter.length == 4) alert(this.state.msgGeneralReporte);

                spinner.setAttribute('hidden', '');
            })
            .catch(function (error) {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });
    }

    componentDidMount() {

        const Script08 = document.createElement("script");
        Script08.src = "js/utils.js";
        Script08.async = true;
        document.body.appendChild(Script08);


        document.body.className = "hold-transition sidebar-mini layout-fixed";
        var datosSession = FN_RECUPERA_TOKEN();
        this.fnObtenerParametroMsgGeneralReporte();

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
            var vCODIGO_PAGINA = "IMP_EJE_BALANZA";
            var vCODIGO_SUBPAGINA = "";

            let audit = {
                vUSUARIO: vUSUARIO,
                vCODIGO_OPCION: vCODIGO_OPCION,
                vCODIGO_PAGINA: vCODIGO_PAGINA,
                vCODIGO_SUBPAGINA: vCODIGO_SUBPAGINA,
                vURL: `${API_URL}user/RegistrarAuditoria`
            }

            //Google Analytics
            // var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
            // //ReactGA.initialize('UA-8757140-5');
            ReactGA.initialize(CodigoGoogleAnalytics);
            // ReactGA.pageview(window.location.pathname + window.location.search + vUSUARIO);

            FN_GENERA_AUDITORIA(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);

            let vIndicador = this.state.valoresURL[0].IndicadorURL;

            this.setState({
                audit
            }, async () => {
                if (vIndicador == "detTotal") {
                    this.fnConsultarFiltros("F", 'init');
                } else {
                    this.fnConsultarFiltros("I", 'init');
                }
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

    fnDevolverSearch(pCodigoPais, pPais, pTipoProceso, pAnio, pMesInicio, pMesFin) {
        var vSeparador = SEPARADOR;
        var vTrama = "";

        vTrama = vTrama +
            pCodigoPais + vSeparador +
            pPais + vSeparador +
            pTipoProceso + vSeparador +
            pAnio + vSeparador +
            pMesInicio + vSeparador +
            pMesFin;

        return encodeURIComponent(vTrama);
    }

    fnDevolverSearch02(pCodigoPais) {

        let vCodigoBloque = "";
        let vCodigoPartida = "";
        let vDescripcionPartida = "";
        let vNumeroDocumento = "";
        let vRazonSocial = "";
        let vValorFOB = "";
        let vCodigoUbigeo = "";
        // jUbigeo = document.getElementById("FIL_Ubigeo");
        //let vUbigeo = jUbigeo.options[jUbigeo.selectedIndex].text; 
        let vAnioInicial = this.state.dAnioFiltro;
        let vMesInicial = this.state.dMesInicioFiltro;
        let vMesFinal = this.state.dMesFinFiltro;
        let vCodigoGrupo = "";
        let vCodigoSector = "";
        let vCodigoSectorPP = "";
        let vContinente = "";
        let vTipoProceso = this.state.dTipoProcesoFiltro;

        let urlPag = "/ejecImpBalanza";
        var vSeparador = SEPARADOR;
        var vTrama = "";

        vTrama = vTrama +
            vCodigoBloque + vSeparador +
            vCodigoPartida + vSeparador +
            vDescripcionPartida + vSeparador +
            vNumeroDocumento + vSeparador +
            vRazonSocial + vSeparador +
            vValorFOB + vSeparador +
            vCodigoUbigeo + vSeparador +
            vAnioInicial + vSeparador +
            vMesInicial + vSeparador +
            vMesFinal + vSeparador +
            vCodigoGrupo + vSeparador +
            vCodigoSector + vSeparador +
            vCodigoSectorPP + vSeparador +
            vContinente + vSeparador +
            vTipoProceso + vSeparador +
            pCodigoPais + vSeparador +
            urlPag;

        return encodeURIComponent(vTrama);
    }

    fnCambiarOpcion = (e) => {
        this.setState({
            option: e.target.value
        })

        if (e.target.value == "Empresa") {
            document.getElementById("FAD_RadioPais").checked = false;
            document.getElementById("FAD_RadioPartida").checked = false;
            this.setState({ dPathname: "/detImpRankingEmp" });
        }

        if (e.target.value == "Pais") {
            document.getElementById("FAD_RadioEmpresa").checked = false;
            document.getElementById("FAD_RadioPartida").checked = false;
            this.setState({ dPathname: "/detImpRankingPais" });
        }

        if (e.target.value == "Partida") {
            document.getElementById("FAD_RadioPais").checked = false;
            document.getElementById("FAD_RadioEmpresa").checked = false;
            this.setState({ dPathname: "/detImpRankingPart" });
        }
        this.fnConsultarFiltros("C");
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

        var sAnioCol01 = this.state.dAnioCol01;
        var sAnioCol02 = this.state.dAnioCol02;
        var sAnioCol03 = this.state.dAnioCol03;
        var sAnioCol04 = this.state.dAnioCol04;
        var sAnioCol05 = this.state.dAnioCol05;
        var sPathname = this.state.dPathname;

        var sAnioFiltro = this.state.dAnioFiltro;
        var sMesInicioFiltro = this.state.dMesInicioFiltro;
        var sMesFinFiltro = this.state.dMesFinFiltro;
        var sCodigoPaisFiltro = this.state.dCodigoPaisFiltro;
        var sPaisFiltro = this.state.dPaisFiltro;
        var sTipoProcesoFiltro = this.state.dTipoProcesoFiltro;

        return (
            <React.Fragment>
                <HeaderReportesB></HeaderReportesB>
                <MenuLateral></MenuLateral>

                <section style={NP1ESTILOS} className="content-wrapper">
                    <div className="content-header">
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-7">
                                    <h1 style={{ fontSize: '22px' }} className="m-0 text-dark">Balanza Comercial</h1>
                                </div>
                                <div className="col-sm-5">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Importaciones - Ejecutivo</li>
                                        <li className="breadcrumb-item active">Balanza</li>
                                    </ol>
                                </div>
                            </div>
                            <div className="row mb-2">
                                <div className="col-sm-9">
                                    {/* <h1 style={{fontSize: '14px'}} className="m-0 text-dark"><strong>{MENSAJE_ACTUALIZACION_01} {MENSAJE_ACTUALIZACION_02}</strong> {MENSAJE_ACTUALIZACION_03}</h1>           */}
                                    <TituloData Importacion={true} />
                                </div>
                            </div>
                        </div>
                    </div>
                    <section className="content">
                        <div className="container-fluid">

                            <div className="row">
                                <div className="col-sm-12">
                                    <div className="form-group mt-2">
                                        <div className="form-row">
                                            <div className="custom-control custom-radio col-form-label">
                                                <input type="radio" id="FAD_RadioEmpresa" value="Empresa" checked={this.state.option == "Empresa"} onChange={this.fnCambiarOpcion} />&nbsp;&nbsp;<a style={NADM1ESTILOS} >Empresa</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                <input type="radio" id="FAD_RadioPais" value="Pais" checked={this.state.option == "Pais"} onChange={this.fnCambiarOpcion} />&nbsp;&nbsp;<a style={NADM1ESTILOS} >País</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                <input type="radio" id="FAD_RadioPartida" value="Partida" checked={this.state.option == "Partida"} onChange={this.fnCambiarOpcion} />&nbsp;&nbsp;<a style={NADM1ESTILOS} >Partida</a>
                                                <input type="hidden" defaultValue="" id="FAD_Radio" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <Filtro />
                            <form>
                                <div className="form-group text-center mt-4">
                                    <button type="button" className="btn btn-danger" id="FPB_consultar" onClick={() => this.fnConsultarFiltros("C")} ><i className="fas fa-search"></i> Consultar</button>
                                    &nbsp;&nbsp;
                                    <label
                                        id="paramsAudit"
                                        vUSUARIO={this.state.audit.vUSUARIO}
                                        vCODIGO_OPCION={this.state.audit.vCODIGO_OPCION}
                                        vCODIGO_PAGINA={this.state.audit.vCODIGO_PAGINA}
                                        vCODIGO_SUBPAGINA={this.state.audit.vCODIGO_SUBPAGINA}
                                        vEVENTO={EVENTO_EXPORTAR_A_EXCEL}
                                        vURL={this.state.audit.vURL} hidden={this.state.Ocultar}>
                                        <ReactHTMLTableToExcel className="btn btn-success" table="tblBalanzaComercial" filename="RptBalanzaComercial" sheet="Sheet" buttonText="Export excel" />
                                    </label>
                                </div>

                                <hr />

                                <div className="row">
                                    &nbsp;&nbsp;
                                    <p className="float-sm-right">&nbsp;&nbsp;&nbsp;<Link style={{ borderBottom: '1px solid currentColor', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Helvetica' }} to={{ pathname: "/expExploracionPaisInformacion", search: this.fnDevolverSearch02(`${sCodigoPaisFiltro}`) }}>Ver Informacíon de País{sPaisFiltro}</Link></p>
                                </div>

                                <hr />

                                <div className="table-responsive" id="resultadoBusqueda">
                                    <table id="tblBalanzaComercial" style={{ marginLeft: 'auto', marginRight: 'auto' }} className="table table-bordered">
                                        <thead>
                                            <tr key="">
                                                <th scope="col">&nbsp;</th>
                                                <th scope="col">{sAnioCol01}</th>
                                                <th scope="col">{sAnioCol02}</th>
                                                <th scope="col">{sAnioCol03}</th>
                                                <th scope="col">{sAnioCol04}</th>
                                                <th scope="col">{sAnioCol05}</th>
                                            </tr>
                                        </thead>

                                        <tbody>

                                            {this.state.resultado.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    <td className="table_td_text">{FN_LETRA_CAPITAL(resu.SECTOR)}</td>
                                                    <td className="table_td_right">{(resu.INDICE == 2) ? <Link to={{ pathname: sPathname, search: this.fnDevolverSearch(`${sCodigoPaisFiltro}`, `${sPaisFiltro}`, `${sTipoProcesoFiltro}`, `${sAnioCol01}`, `${sMesInicioFiltro}`, `${sMesFinFiltro}`) }}  >{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_1, 0, "N")}</Link> : FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_1, 0, "N")}</td>
                                                    <td className="table_td_right">{(resu.INDICE == 2) ? <Link to={{ pathname: sPathname, search: this.fnDevolverSearch(`${sCodigoPaisFiltro}`, `${sPaisFiltro}`, `${sTipoProcesoFiltro}`, `${sAnioCol02}`, `${sMesInicioFiltro}`, `${sMesFinFiltro}`) }}  >{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_2, 0, "N")}</Link> : FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_2, 0, "N")}</td>
                                                    <td className="table_td_right">{(resu.INDICE == 2) ? <Link to={{ pathname: sPathname, search: this.fnDevolverSearch(`${sCodigoPaisFiltro}`, `${sPaisFiltro}`, `${sTipoProcesoFiltro}`, `${sAnioCol03}`, `${sMesInicioFiltro}`, `${sMesFinFiltro}`) }}  >{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_3, 0, "N")}</Link> : FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_3, 0, "N")}</td>
                                                    <td className="table_td_right">{(resu.INDICE == 2) ? <Link to={{ pathname: sPathname, search: this.fnDevolverSearch(`${sCodigoPaisFiltro}`, `${sPaisFiltro}`, `${sTipoProcesoFiltro}`, `${sAnioCol04}`, `${sMesInicioFiltro}`, `${sMesFinFiltro}`) }}  >{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_4, 0, "N")}</Link> : FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_4, 0, "N")}</td>
                                                    <td className="table_td_right">{(resu.INDICE == 2) ? <Link to={{ pathname: sPathname, search: this.fnDevolverSearch(`${sCodigoPaisFiltro}`, `${sPaisFiltro}`, `${sTipoProcesoFiltro}`, `${sAnioCol05}`, `${sMesInicioFiltro}`, `${sMesFinFiltro}`) }}  >{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_5, 0, "N")}</Link> : FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_5, 0, "N")}</td>

                                                    {/* <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_1, 2, "N")}</td> */}
                                                    {/* <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_2, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_3, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_4, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_5, 2, "N")}</td> */}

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
