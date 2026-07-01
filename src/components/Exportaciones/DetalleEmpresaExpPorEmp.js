import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_ANIO, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, CANTIDAD_REGITROS_X_PAGINA, API_URL, SEPARADOR, FN_FORMATEAR_NUMERO, NP1ESTILOS, FN_RECUPERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03, FN_FORMATEAR_NUMERO_VAR_FOB } from '../../Constantes';
import FiltroExportacionDetEmpExpPorEmp from '../Filtros/FiltroExportacionDetEmpExpPorEmp';
import Paginacion from '../Comunes/Paginacion';
import HeaderReportesB from '../Comunes/HeaderReportesB';
import FooterSesion from '../Comunes/FooterSesion';
import MenuLateral from '../Comunes/MenuLateral';
import { BrowserRouter as Router, Link } from "react-router-dom";
import TituloData from '../Comunes/TituloData';
import ParamsData from '../Comunes/Params';
import $ from "jquery";
import { json2excel } from '../../utils/json2excel';
//Google Analytics
// import ReactGA from 'react-ga';

//Google Analytics
// var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
// //ReactGA.initialize('UA-8757140-5');
// ReactGA.initialize(CodigoGoogleAnalytics);
// ReactGA.pageview(window.location.pathname);

//VISTA NO SE USA
export default class DetalleEmpresaExpPorEmp extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            resultado: []
            , resultadototales: []
            , resultadoDir: []
            , resultadoPais: []
            , resultadoPaisTotal: []
            , resultadoPartidas: []
            , resultadoPartidasTotal: []
            , Ocultar: "true"
            , dRegresar: "Volver >>>"
            , dRazonSocial: ""
            , dRuc: ""
            , dTelefono: ""
            , dEmail: ""
            , dWebsite: ""
            , dRazonSocialFiltro: ""
            , dPalabraExactaFiltro: ""
            , valoresURL: [{
                RucURL: ""
                , RazonSocialURL: ""
                , RazonSocialFiltroURL: ""
                , PalabraExactaFiltroURL: ""
                , AnioURL: ""
                , MesInicialURL: ""
                , MesFinURL: ""
            }]
            , dAnio: ''
            , audit: {}
        }
        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnExportaDatos = this.fnExportaDatos.bind(this);
        this.fnDevolverSearch = this.fnDevolverSearch.bind(this);

        var vURL = decodeURIComponent(this.props.location.search.substring(1));
        var vValores = vURL.split(SEPARADOR);
        if (vValores.length == 7) {
            this.state.valoresURL[0].RucURL = vValores[0];
            this.state.valoresURL[0].RazonSocialURL = vValores[1];
            this.state.valoresURL[0].RazonSocialFiltroURL = vValores[2];
            this.state.valoresURL[0].PalabraExactaFiltroURL = vValores[3];
            this.state.valoresURL[0].AnioURL = vValores[4];
            this.state.valoresURL[0].MesInicialURL = vValores[5];
            this.state.valoresURL[0].MesFinURL = vValores[6];
        }
    }

    fnConsultarFiltros = (pPaginacion, tipo, params) => {
        if (params != 'init')
            fnRegistrarAuditoriaConsulta(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_BUSCAR, this.state.paramsUrl);

        const url = `${API_URL}Exportaciones/ExportacionesDatosEmpresaLeer`;
        var vNumeroDocumento = this.state.valoresURL[0].RucURL;
        var vAnioInicial = this.state.valoresURL[0].AnioURL;
        var vMesInicial = this.state.valoresURL[0].MesInicialURL;
        var vMesFinal = this.state.valoresURL[0].MesFinURL;

        var vRazonSocialFiltro = this.state.valoresURL[0].RazonSocialFiltroURL;
        var vPalabraExactaFiltro = this.state.valoresURL[0].PalabraExactaFiltroURL;

        if (tipo == "C") {
            vAnioInicial = document.getElementById("FPB_anioinicio").value;
            vMesInicial = document.getElementById("FPB_mesinicio").value;
            vMesFinal = document.getElementById("FPB_mesfin").value;
        }

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                NumeroDocumento: vNumeroDocumento,
                Anio1Consulta: vAnioInicial,
                Mes1Consulta: vMesInicial,
                Mes2Consulta: vMesFinal
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {
                this.setState({
                    resultado: datos.data.vResult
                    , resultadoDir: datos.data.vResultDir
                    , resultadoPais: datos.data.vResultPais
                    , resultadoPaisTotal: datos.data.vResultPaisTotales
                    , resultadoPartidas: datos.data.vResultPartidas
                    , resultadoPartidasTotal: datos.data.vResultPartidasTotales
                });

                this.setState({ dRazonSocial: this.state.resultado[0].RAZONSOCIAL });
                this.setState({ dRuc: this.state.resultado[0].RUC });
                this.setState({ dTelefono: this.state.resultado[0].TELEFONO });
                this.setState({ dEmail: this.state.resultado[0].EMAIL });
                this.setState({ dWebsite: this.state.resultado[0].WEBSITE });
                this.setState({ dRazonSocialFiltro: vRazonSocialFiltro });
                this.setState({ dPalabraExactaFiltro: vPalabraExactaFiltro });
                this.setState({ dAnio: vAnioInicial });

                //    if(this.state.resultadototales[0].TOTAL_REGISTROS > 0)
                //         this.setState({Ocultar: ""});
                //    else
                //         this.setState({Ocultar: "true"});

                spinner.setAttribute('hidden', '');
            })
            .catch(function (error) {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });
    }


    fnDevolverSearch(pFiltroRazonSocial, pFiltroPalabraExacta) {
        var vSeparador = SEPARADOR;
        var vTrama = "";

        vTrama = vTrama +
            pFiltroRazonSocial + vSeparador +
            pFiltroPalabraExacta;

        return encodeURIComponent(vTrama);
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
        }
        else {
            var datosAuditoria = FN_RECUPERA_AUDITORIA();
            datosAuditoria.CODIGO_SUBPAGINA = "EXP_EJE_EXPLORACION_EMPRESA_CONSOLIDADO";

            let audit = {
                vUSUARIO: datosAuditoria.USUARIO,
                vCODIGO_OPCION: datosAuditoria.CODIGO_OPCION,
                vCODIGO_PAGINA: datosAuditoria.CODIGO_PAGINA,
                vCODIGO_SUBPAGINA: datosAuditoria.CODIGO_SUBPAGINA,
                vURL: `${API_URL}user/RegistrarAuditoria`
            }

            // //Google Analytics
            // var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
            // //ReactGA.initialize('UA-8757140-5');
            // ReactGA.initialize(CodigoGoogleAnalytics);
            // ReactGA.pageview(window.location.pathname + window.location.search + datosAuditoria.USUARIO);
            this.setState({
                audit
            }, async () => {
                this.fnConsultarFiltros("1", "I", 'init');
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

    fnExportaDatos = () => {
        fnRegistrarAuditoriaGlobal(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_EXPORTAR_A_EXCEL);

        const url = `${API_URL}Exportaciones/ExportacionesDatosEmpresaLeerExcel`;

        var vNumeroDocumento = this.state.valoresURL[0].RucURL; //"20340584237";
        var vAnioInicial = document.getElementById("FPB_anioinicio").value; //"2019";
        var vMesInicial = document.getElementById("FPB_mesinicio").value; //"01";
        var vMesFinal = document.getElementById("FPB_mesfin").value; //"12";

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                NumeroDocumento: vNumeroDocumento,
                Anio1Consulta: vAnioInicial,
                Mes1Consulta: vMesInicial,
                Mes2Consulta: vMesFinal
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {

                let data = datos.data.vResult;

                try {
                    json2excel({
                        data,
                        name: 'RepEmpCons',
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

        var sRazonSocial = this.state.dRazonSocial;
        var sRuc = this.state.dRuc;
        var sTelefono = this.state.dTelefono;
        var sEmail = this.state.dEmail;
        var sWebsite = this.state.dWebsite;
        var sRazonSocialFiltro = this.state.dRazonSocialFiltro;
        var sPalabraExactaFiltro = this.state.dPalabraExactaFiltro;
        var sRegresar = this.state.dRegresar;
        let sAnio = this.state.dAnio;

        return (

            <React.Fragment>
                <HeaderReportesB></HeaderReportesB>
                <MenuLateral></MenuLateral>
                <section style={NP1ESTILOS} className="content-wrapper">
                    <div className="content-header">
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    {/* <h1 className="m-0 text-dark">Detalle de Exportacion por:</h1> */}
                                    <h1 className="m-0 text-dark">Exploración por Empresas</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Estadísticas de Exportación</li>
                                        <li className="breadcrumb-item active">Exploración por empresa</li>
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
                            <FiltroExportacionDetEmpExpPorEmp ValoresURL={this.state.valoresURL[0]} />

                            <form>

                                <div className="form-group text-center mt-4">
                                    <button type="button" className="btn btn-danger" id="FPB_consultar" onClick={() => this.fnConsultarFiltros(1, "C")} ><i className="fas fa-search"></i> Consultar</button>
                                    &nbsp;<button type="button" className="btn btn-success" onClick={this.fnExportaDatos}><i className="fas fa-download"></i> Exportar a Excel</button>
                                </div>
                                <hr />
                                <div className="row">
                                    <div className="row col-sm-9">
                                        &nbsp;&nbsp;
                                        <p className="float-sm-right">&nbsp;&nbsp;&nbsp;<Link style={{ textDecoration: 'underline', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Helvetica' }} to={{ pathname: "/expExploracionPorEmpresas", search: this.fnDevolverSearch(`${sRazonSocialFiltro}`, `${sPalabraExactaFiltro}`) }}>{sRegresar}</Link></p>
                                    </div>
                                </div>
                                <div className='table-responsive'>
                                    <table className='table table-bordered'>
                                        <tbody>
                                            <tr>
                                                <td className='col-2 btn-danger'>RUC</td>
                                                <td className='col-4'>{sRuc}</td>
                                                <td className='col-2  btn-danger'>RÁZON SOCIAL</td>
                                                <td colspan="3" className='col-4'>{sRazonSocial}</td>
                                            </tr>
                                            <tr>
                                                <td className='col-2 btn-danger'>DOMICILIO</td>
                                                <td colspan="5" className='col-10'>--</td>
                                            </tr>
                                            <tr>
                                                <td className='col-2 btn-danger'>WEB</td>
                                                <td className='col-4'>{sWebsite}</td>
                                                <td className='col-2 btn-danger'>EMAIL</td>
                                                <td colspan="3" className='col-4'>{sEmail}</td>
                                            </tr>
                                            <tr>
                                                <td className='col-2 btn-danger'>TELÉFONO</td>
                                                <td className='col-4'>{sTelefono}</td>
                                                <td className='col-2 btn-danger'>RANKING NACIONAL</td>
                                                <td className='col-1'>-- </td>
                                                <td className='col-2 btn-danger'>RANKING REGIONAL</td>
                                                <td className='col-1'>-- </td>
                                            </tr>
                                            <tr>
                                                <td className='col-2 btn-danger'>TAMAÑO EMPRESA</td>
                                                <td className='col-4'>--</td>
                                                <td className='col-2 btn-danger'>SECTOR</td>
                                                <td colspan="3" className='col-4'>--</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>

                                <hr />

                                {/* <div className="table-responsive" id="resultadoBusqueda">
                                    <table className="table table-bordered">
                                        <thead>
                                        <tr key="Orden1">
                                                    <th scope="col">Dirección</th>
                                                    <th scope="col">Teléfono</th>
                                                    <th scope="col">Fax</th>
                                        </tr>

                                        </thead>
                                        <tbody>
                                           
                                        {this.state.resultadoDir.map(resuDir =>
                                                <tr key={resuDir.INDICE}>
                                                    <td className="">{resuDir.DIRECCION}</td>
                                                    <td className="">{resuDir.TELEFONO}</td>
                                                    <td className="">{resuDir.FAX}</td>
                                                </tr>
                                            )}
                                            
                                        </tbody>
                                        <tfoot>
                                            {this.state.resultadototales.map(resutotal =>
                                                <tr key={resutotal.INDICE}><th>
                                                    TOTAL REGISTROS: {FN_FORMATEAR_NUMERO(resutotal.TOTAL_REGISTROS, 0, "N")} &nbsp;&nbsp;&nbsp;&nbsp;TOTAL FOB: {FN_FORMATEAR_NUMERO(resutotal.TOTAL_FOB, 2, "N")} &nbsp;&nbsp;&nbsp;&nbsp;TOTAL PESO NETO: {FN_FORMATEAR_NUMERO(resutotal.TOTAL_PESONETO, 3, "N")}
                                                </th></tr>
                                            )}

                                        </tfoot>
                                    </table>
                                </div> */}
                                <h4>Exportaciones</h4>
                                <div className="table-responsive" id="resultadoBusqueda2">
                                    <table className="table table-bordered">
                                        <thead>
                                            <tr key="Orden2">
                                                <th scope="col">#</th>
                                                <th scope="col">Detallar</th>
                                                <th scope="col">Cod. País</th>
                                                <th scope="col">Nombre del País</th>
                                                <th scope="col">Peso Neto Kg.</th>
                                                <th scope="col">Valor FOB USD</th>
                                                <th scope="col">VAR % {sAnio != '' ? (sAnio + "/" + (Number(sAnio) - 1)) : ""}</th>
                                            </tr>

                                        </thead>
                                        <tbody>

                                            {this.state.resultadoPais.map(resuPais =>
                                                <tr key={resuPais.INDICE}>
                                                    <td className="">{resuPais.INDICE}</td>
                                                    <th className="">
                                                        <React.Fragment>
                                                            <Link to={{ pathname: "#", /*search: this.fnDevolverSearch(`${resu.TIPOREGISTRO}${resu.SECTORCODIGO}`, `${resu.MESACTUAL}`, `${resu.ANIOACTUAL}`, `${resu.SECTOR}`, `${sProcesoFiltro}`, `${sAnioInicioFiltro}`, `${sMesInicioFiltro}`, `${sAnioFinFiltro}`, `${sMesFinFiltro}`) */ }}>[Part]</Link>
                                                        </React.Fragment>
                                                    </th>
                                                    <td className="">{resuPais.CODIGO_PAIS}</td>
                                                    <td className="">{resuPais.DESCRIPCION}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuPais.PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuPais.FOB, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO_VAR_FOB(resuPais.VALOR_FOB_VAR)}</td>
                                                </tr>
                                            )}
                                        </tbody>
                                        <tfoot>
                                            {this.state.resultadoPaisTotal.map(resuPaisTotal =>
                                                <tr key={resuPaisTotal.INDICE}>
                                                    <td className="table_td_text" colSpan="4">TOTAL</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuPaisTotal.TOTAL_PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuPaisTotal.TOTAL_FOB, 2, "N")}</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO_VAR_FOB(resuPaisTotal.TOTAL_FOB_VAR)}</td>
                                                </tr>
                                            )}
                                        </tfoot>
                                    </table>
                                </div>

                                <div className="table-responsive" id="resultadoBusqueda3">
                                    <table className="table table-bordered">
                                        <thead>
                                            <tr key="Orden3">
                                                <th scope="col">#</th>
                                                <th scope="col">Detallar</th>
                                                <th scope="col">Partida</th>
                                                <th scope="col">Descripción</th>
                                                <th scope="col">Peso Neto Kg.</th>
                                                <th scope="col">Valor FOB USD</th>
                                                <th scope="col">VAR % {sAnio != '' ? (sAnio + "/" + (Number(sAnio) - 1)) : ""}</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {this.state.resultadoPartidas.map(resuPart =>
                                                <tr key={resuPart.INDICE}>
                                                    <td className="">{resuPart.INDICE}</td>
                                                    <th className="">
                                                        <React.Fragment>
                                                            <Link to={{ pathname: "#", /*search: this.fnDevolverSearch(`${resu.TIPOREGISTRO}${resu.SECTORCODIGO}`, `${resu.MESACTUAL}`, `${resu.ANIOACTUAL}`, `${resu.SECTOR}`, `${sProcesoFiltro}`, `${sAnioInicioFiltro}`, `${sMesInicioFiltro}`, `${sAnioFinFiltro}`, `${sMesFinFiltro}`) */ }}>[País]</Link>
                                                        </React.Fragment>
                                                    </th>
                                                    <td className="">{resuPart.PARTIDA}</td>
                                                    <td className="">{resuPart.DESCRIPCION}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuPart.PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuPart.FOB, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO_VAR_FOB(resuPart.VALOR_FOB_VAR)}</td>
                                                </tr>
                                            )}
                                        </tbody>
                                        <tfoot>
                                            {this.state.resultadoPartidasTotal.map(resuPartTotal =>
                                                <tr key={resuPartTotal.INDICE}>
                                                    <td className="table_td_text" colSpan="4">TOTAL</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuPartTotal.TOTAL_PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuPartTotal.TOTAL_FOB, 2, "N")}</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO_VAR_FOB(resuPartTotal.TOTAL_FOB_VAR)}</td>
                                                </tr>
                                            )}
                                        </tfoot>
                                    </table>
                                </div>
                                <hr />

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

