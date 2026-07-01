import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, dataURL, FN_UPDATE_OBJ_PARAM, FN_DEVOLVER_OBJ_PARAM, FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, CANTIDAD_REGITROS_X_PAGINA, API_URL, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, ACTUALIZADO_AL_ANIO, SEPARADOR, FN_FORMATEAR_NUMERO, FN_FORMATEAR_FECHA_DESDE_NUMERO, NP1ESTILOS, FN_GENERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03 } from '../../Constantes';
import Filtro from '../Filtros/FiltroExpExploracionPaisSearch';
import TabExpoPais from '../Tabs/TabExpoPais';
import TituloData from '../Comunes/TituloData';
import ParamsData from '../Comunes/Params';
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

// import Autocomplete from  'react-autocomplete';
// import { MoviesData, renderMovieTitle } from '../../dataService';

// import React from 'react';
// import ReactDOM from 'react-dom';
// import { AutoComplete } from '@progress/kendo-react-dropdowns';
// import Autocomplete from '../../Autocomplete';


export default class ExploracionPaisSearch extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            resultado: []
            , resultadototales: []
            , dTotalRegistros: 0
            , Ocultar: ""
            , val: ""
            , value: ""
            , dCodigoUbigeo: ""
            , dUbigeo: ""
            , dDatoFiltro: ""
            , dTipoDatoFiltro: ""
            , Oculto: "true"
            , ExisteValoresURL: 0
            , valoresURL: [{
                DatoFiltroURL: ""
                , TipoDatoFiltroURL: ""
            }]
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
                , filtro_ubigeo: ""
                , filtro_ubigeodescripcion: ""
                , filtro_opcion_data: ""
                , filtro_page_nivel: 0
                , filtro_page_path: ""
                , filtro_page_direccion: ""
            }
            , audit: {}
        }
        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnExportaDatos = this.fnExportaDatos.bind(this);
        this.fnDevolverSearch = this.fnDevolverSearch.bind(this);
        this.fnChangeControl = this.fnChangeControl.bind(this);
        this.fnChangeControlAutoComplete = this.fnChangeControlAutoComplete.bind(this);

    }


    fnConsultarFiltros = (pPaginacion, tipo, params) => {
        if (params != 'init')
            fnRegistrarAuditoriaConsulta(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_BUSCAR, this.state.paramsUrl);

        if (tipo == "P") {
            if (pPaginacion == document.getElementById("FPB_paginacion").value) {
                return;
            }
        }
        const url = `${API_URL}Exportaciones/ExportacionesPaisSearchListar`;

        var vDato = "";
        var vTipoDato = "";
        var vPais = "";
        var vBloque = "";
        var vContinente = "";
        var vCodigoUbigeo = "00";
        var vUbigeo = "Todos los departamentos";



        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                Dato: this.state.paramsUrl.filtro_opcion_data   //vDato
                , TipoDato: this.state.paramsUrl.filtro_opcion   //vTipoDato
                , CodigoUbigeo: this.state.paramsUrl.filtro_ubigeo   //vTipoDato
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {
                this.setState({
                    resultado: datos.data.vResult
                });

                this.setState({ dCodigoUbigeo: vCodigoUbigeo });
                this.setState({ dUbigeo: vUbigeo });
                // this.setState({ dDatoFiltro: vDato });
                // this.setState({ dTipoDatoFiltro: vTipoDato });

                if (this.state.resultado.length > 0) {
                    if (this.state.resultado[0].TOTAL_REGISTROS > 0) {
                        var sTotal = this.state.resultado[0].TOTAL_REGISTROS;
                        this.setState({ dTotalRegistros: sTotal });
                    }
                }
                else {
                    this.setState({ dTotalRegistros: 0 });
                    alert("No se encontraron registros...");
                }

                spinner.setAttribute('hidden', '');
            })
            .catch(function (error) {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });
    }


    fnDevolverSearch(pCodigoPais, pPais, pCodigoUbigeo, pUbigeo, pDatoFiltro, pTipoDatoFiltro) {
        // var vAnio = document.getElementById("FPB_anioinicio").value;
        var vPeriodo = this.state.paramsUrl.filtro_periodo;
        var vMesInicial = "";
        var vMesFin = "";
        // let urlPag = "/expExploracionPaisSearch"

        if (vPeriodo == "00") {
            vMesInicial = "01";
            vMesFin = "12";
        }
        else {
            vMesInicial = document.getElementById("FPB_periodo").value;
            vMesFin = document.getElementById("FPB_periodo").value;
        }

        // var vSeparador = SEPARADOR;
        // var vTrama = "";
        // vTrama = vTrama +
        //     pCodigoPais + vSeparador +
        //     pPais + vSeparador +
        //     pCodigoUbigeo + vSeparador +
        //     pUbigeo + vSeparador +
        //     pDatoFiltro + vSeparador +
        //     pTipoDatoFiltro + vSeparador +
        //     vAnio + vSeparador +
        //     vMesInicial + vSeparador +
        //     vMesFin + vSeparador +
        //     urlPag;

        // return encodeURIComponent(vTrama);

        var vURL = decodeURIComponent(this.props.location.search.substring(1));

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisFiltro, pCodigoPais);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisDescripcionFiltro, pPais);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesInicioFiltro, vMesInicial);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesFinFiltro, vMesFin);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iUbigeo, pCodigoUbigeo);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iUbigeoDescripcion, pUbigeo);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnio, this.state.paramsUrl.filtro_anio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iOpcionFiltro, this.state.paramsUrl.filtro_opcion);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iOpcionFiltroData, this.state.paramsUrl.filtro_opcion_data);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPeriodoMes, this.state.paramsUrl.filtro_periodo);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageOrigin, "expExploracionPaisSearch");

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageNivel, this.state.paramsUrl.filtro_page_nivel + 1);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPagePath, this.state.paramsUrl.filtro_page_path);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageDireccion, dataURL.DIRECCION_SIGUIENTE);



        return encodeURIComponent(vURL);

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
            var vUSUARIO = datosSession.username;
            var vCODIGO_OPCION = "REPORTES";
            var vCODIGO_PAGINA = "EXP_EJE_EXPLORACION_PAIS";
            var vCODIGO_SUBPAGINA = "";

            let audit = {
                vUSUARIO: vUSUARIO,
                vCODIGO_OPCION: vCODIGO_OPCION,
                vCODIGO_PAGINA: vCODIGO_PAGINA,
                vCODIGO_SUBPAGINA: vCODIGO_SUBPAGINA,
                vURL: `${API_URL}user/RegistrarAuditoria`
            }

            // //Google Analytics
            // var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
            // //ReactGA.initialize('UA-8757140-5');
            ReactGA.initialize(CodigoGoogleAnalytics);
            // ReactGA.pageview(window.location.pathname + window.location.search + vUSUARIO);

            FN_GENERA_AUDITORIA(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);

            var vURL = decodeURIComponent(this.props.location.search.substring(1));
            let dataPage = FN_DEVOLVER_OBJ_PARAM(vURL);
            debugger
            var paramsUrl = {
                filtro_anio: dataPage.pAnio == undefined ? String(ACTUALIZADO_AL_ANIO) : dataPage.pAnio
                , filtro_anioinicio: dataPage.pAnioInicioFiltro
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
                , filtro_tamanio: (dataPage.pTamanioEmpresa == "" || dataPage.pTamanioEmpresa == undefined) ? "00" : dataPage.pTamanioEmpresa
                , filtro_tamanio_descripcion: (dataPage.pTamanioEmpresaDescripcion == "" || dataPage.pTamanioEmpresaDescripcion == undefined) ? "" : dataPage.pTamanioEmpresaDescripcion
                , filtro_fiscal: (dataPage.pFiscal == "" || dataPage.pFiscal == undefined) ? "false" : dataPage.pFiscal

                , filtro_rucdescripcion: dataPage.pRucDescripcionFiltro
                , filtro_opcion: dataPage.pOpcionFiltro == undefined ? "Pais" : dataPage.pOpcionFiltro
                , filtro_opcion_data: dataPage.pOpcionFiltroData == undefined ? "" : dataPage.pOpcionFiltroData
                , filtro_periodo: dataPage.pPeriodoMes == undefined ? "00" : dataPage.pPeriodoMes
                , filtro_ubigeo: dataPage.pUbigeo == undefined ? "00" : dataPage.pUbigeo
                , filtro_ubigeodescripcion: dataPage.pUbigeoDescripcion == undefined ? "" : dataPage.pUbigeoDescripcion
                , filtro_page_origin: dataPage.pPageOrigin
                , filtro_page_nivel: 0
                , filtro_page_path: "expExploracionPaisSearch"
                , filtro_page_direccion: dataPage.pPageDireccion == undefined ? dataURL.DIRECCION_SIGUIENTE : dataPage.pPageDireccion
            }
            this.setState({
                paramsUrl, audit
            }, async () => {
                if (vURL != "")
                    this.fnConsultarFiltros("1", "I", 'init');
            });


            // if (this.state.ExisteValoresURL > 0) {
            //     this.fnConsultarFiltros("1", "I");
            // }
            setTimeout(function () {
                /* Ponga todo su código aquí, que desea ejecutar después de un tiempo de retraso. */
                /* alert("La alerta se muestra después de 5 segundos de retraso.") */
            }, 5000);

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

    onChange222 = (event) => {
        this.setState({
            value: event.target.value
        });
    }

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

    fnChangeControlAutoComplete(e) {
        let datafilter = this.state.paramsUrl;
        datafilter.filtro_opcion_data = e.DataValue;

        this.setState({
            paramsUrl: datafilter
        });
    }
    fnChangeControl(e) {
        let datafilter = this.state.paramsUrl;
        if (e.target.id == "FPB_anioinicio")
            datafilter.filtro_anio = e.target.value;
        else if (e.target.id == "FPB_periodo")
            datafilter.filtro_periodo = e.target.value;
        else if (e.target.id == "FIL_Ubigeo") {
            datafilter.filtro_ubigeo = e.target.value;
            datafilter.filtro_ubigeodescripcion = e.target.options[e.target.selectedIndex].text;
        }
        else if (e.target.id == "FEE_RadioPais" || e.target.id == "FEE_RadioBloque" || e.target.id == "FEE_RadioContinente") {
            datafilter.filtro_opcion = e.target.value;
            datafilter.filtro_opcion_data = ""
        } else if (e.target.id == "FIL_Tamanio") {
            datafilter.filtro_tamanio = e.target.value;
            datafilter.filtro_tamanio_descripcion = e.target.options[e.target.selectedIndex].text;
        } else if (e.target.id == "FIL_Fiscal") {
            if (datafilter.filtro_fiscal == 'false')
                datafilter.filtro_fiscal = 'true'
            else
                datafilter.filtro_fiscal = 'false'
        }
        this.setState({
            paramsUrl: datafilter
        });

    }
    render() {



        var sTotalRegistros = this.state.dTotalRegistros;
        var sCodigoUbigeo = this.state.dCodigoUbigeo;
        var sUbigeo = this.state.dUbigeo;
        var sDatoFiltro = this.state.dDatoFiltro;
        var sTipoDatoFiltro = this.state.dTipoDatoFiltro;

        return (

            <React.Fragment>
                <HeaderReportesB></HeaderReportesB>
                <MenuLateral></MenuLateral>
                <section style={NP1ESTILOS} className="content-wrapper">
                    <TabExpoPais history={this.props.history.push} paramsUrl={this.state.paramsUrl} />
                    <div className="content-header">
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    <h1 className="m-0 text-dark">Exploración por Países</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Exploración</li>
                                        <li className="breadcrumb-item active">Por Países</li>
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
                            <Filtro fnChangeControlAutoComplete={this.fnChangeControlAutoComplete} fnChangeControl={this.fnChangeControl} paramsUrl={this.state.paramsUrl} />
                            <br></br>

                            <form>


                                <div className="centered-form-row" >

                                    <div className="form-group text-center">
                                        <button type="button" className="btn btn-danger" id="FPB_consultar" onClick={() => this.fnConsultarFiltros(1, "C")} ><i className="fas fa-search"></i> Consultar</button>
                                    </div>

                                </div>

                                <hr />
                                <div className="row" >
                                    <div className="row col-sm-6">
                                        &nbsp; &nbsp; &nbsp; &nbsp;<h3>Resultados de la búsqueda: </h3><p className="float-sm-right">&nbsp;&nbsp;(Se encontraron {sTotalRegistros} registro/s)</p>
                                    </div>
                                    <div hidden={this.state.Oculto} className="row col-sm-6">
                                        &nbsp;&nbsp;&nbsp;&nbsp;<h3 style={{ padding: '4px', color: 'Black', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Helvetica' }}>Filtro : </h3><p className="float-sm-right">&nbsp;&nbsp;{sDatoFiltro} ( {sTipoDatoFiltro} )</p>
                                    </div>
                                </div>

                                <hr />

                                <div className="table-responsive" id="resultadoBusqueda" hidden={this.state.Ocultar}>
                                    <table className="table table-bordered">
                                        <thead>
                                            <tr key="">
                                                <th scope="col">CODIGO</th>
                                                <th scope="col">PAIS</th>
                                                <th scope="col">BLOQUE</th>
                                                <th scope="col"></th>

                                            </tr>
                                        </thead>
                                        <tbody>


                                            {this.state.resultado.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    <td className="">{resu.CODIGO_PAIS}</td>
                                                    <td className="">{resu.PAIS}</td>
                                                    <td className="">{resu.BLOQUE_PAIS}</td>

                                                    <td className="table_td_right">
                                                        <Link to={{ pathname: "/detExploracionPaisPart", search: this.fnDevolverSearch(`${resu.CODIGO_PAIS}`, `${resu.PAIS}`, `${sCodigoUbigeo}`, `${sUbigeo}`, `${sDatoFiltro}`, `${sTipoDatoFiltro}`) }}  >{resu.LinkPARTIDA}</Link> &nbsp;&nbsp;&nbsp;&nbsp;
                                                        <Link to={{ pathname: "/detExploracionPaisEmp", search: this.fnDevolverSearch(`${resu.CODIGO_PAIS}`, `${resu.PAIS}`, `${sCodigoUbigeo}`, `${sUbigeo}`, `${sDatoFiltro}`, `${sTipoDatoFiltro}`) }}  >{resu.LinkEMPRESA}</Link>  </td>
                                                    {/* <td> <Link to={{ pathname: "/detExploracionEmpPais", search: this.fnDevolverSearch(`${resu.RUC}`, `${resu.RAZONSOCIAL}`) }}  >{resu.PAIS}</Link></td>
                                                 */}

                                                </tr>
                                            )}

                                        </tbody>
                                        <tfoot>
                                            {this.state.resultadototales.map(resutotal =>
                                                <tr key={resutotal.INDICE}><td colSpan="6" key={resutotal.INDICE}>
                                                    <b>TOTAL REGISTROS : {FN_FORMATEAR_NUMERO(resutotal.TOTAL_REGISTROS, 0, "N")}  </b>
                                                </td></tr>
                                            )}

                                        </tfoot>

                                    </table>
                                    {window.scrollTo({ top: 0, behavior: 'smooth' })}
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
















