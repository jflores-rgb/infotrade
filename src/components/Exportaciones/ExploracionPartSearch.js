import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, dataURL, FN_UPDATE_OBJ_PARAM, FN_DEVOLVER_OBJ_PARAM, FN_DEVOLVER_PATH_PARAM, FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, CANTIDAD_REGITROS_X_PAGINA, API_URL, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, ACTUALIZADO_AL_ANIO, SEPARADOR, FN_FORMATEAR_NUMERO, FN_FORMATEAR_FECHA_DESDE_NUMERO, NP1ESTILOS, FN_GENERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03 } from '../../Constantes';
import Filtro from '../Filtros/FiltroExpExploracionPartSearch';
import TabExpoPartida from '../Tabs/TabExpoPartida';
import HeaderReportesB from '../Comunes/HeaderReportesB';
import FooterSesion from '../Comunes/FooterSesion';
import MenuLateral from '../Comunes/MenuLateral';
import { BrowserRouter as Router, Link } from "react-router-dom";
import $ from "jquery";
import { json2excel } from '../../utils/json2excel';

//import Modal from 'react-modal';
import Modal from 'react-awesome-modal';
//Google Analytics
import ReactGA from 'react-ga';
import TituloData from '../Comunes/TituloData';
import ParamsData from '../Comunes/Params';
//Google Analytics
var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
//ReactGA.initialize('UA-8757140-5');
// ReactGA.initialize(CodigoGoogleAnalytics);
// ReactGA.pageview(window.location.pathname);

export default class ExploracionPartSearch extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            visible: false
            , dPartida: ""
            , dPartidaDescripcion: ""
            , dCodigoUbigeo: ""
            , dUbigeo: ""
            , dDatoFiltro: ""
            , dTipoDatoFiltro: ""
            , Oculto: "true"
            , dTotalRegistros: 0
            , Comenatario: ""
            , Correlacion: []
            , resultado: []
            , resultadototales: []
            , Ocultar: ""
            , OcultarTexto: true
            , OcultarTabla: true
            , val: ""
            , value: ""
            , ExisteValoresURL: 0
            , valoresURL: [{
                DatoFiltroURL: ""
                , TipoDatoFiltroURL: ""
            }]
            , paramsUrl: {}
        }
        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnDevolverSearch = this.fnDevolverSearch.bind(this);
        this.fnChangeControl = this.fnChangeControl.bind(this);
        this.fnChangeControlInput = this.fnChangeControlInput.bind(this);

        // var vURL = this.props.url;
        // var vValores = vURL.split(SEPARADOR);
        // if (vValores.length == 2) {
        //     this.state.valoresURL[0].DatoFiltroURL = vValores[0];
        //     this.state.valoresURL[0].TipoDatoFiltroURL = vValores[1];
        //     this.state.ExisteValoresURL = 1;
        //     this.state.Oculto = "";
        // }
    }


    fnConsultarFiltros = (pPaginacion, tipo, params) => {
        if (params != 'init')
            fnRegistrarAuditoriaConsulta(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_BUSCAR, this.state.paramsUrl);

        if (tipo == "P") {
            if (pPaginacion == document.getElementById("FPB_paginacion").value) {
                return;
            }
        }
        const url = `${API_URL}Exportaciones/ExportacionesPartidaSearchListar`;



        var vPartida = "";
        var vTipoDato = this.state.paramsUrl.filtro_opcion; // this.state.valoresURL[0].TipoDatoFiltroURL;
        var vCodigoUbigeo = "00";
        var vUbigeo = "Todos los departamentos";

        if (tipo == "C") {
            vPartida = this.state.paramsUrl.filtro_opcion_data; // document.getElementById("FEE_partida").value;

            if (vPartida.trim() == "") {
                alert("Debe ingresar una Partida ");
                return;
            }

            // if (document.getElementById("FEE_RadioPartida").checked == true)
            //     vTipoDato = "Partida";
            // if (document.getElementById("FEE_RadioHSCode").checked == true)
            //     vTipoDato = "HSCode";

            this.setState({ Oculto: "true" });
        }
        else {
            vPartida = this.state.paramsUrl.filtro_opcion_data; // this.state.valoresURL[0].DatoFiltroURL;


            if (vPartida == "")
                vPartida = "Todas las partidas";
        }

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                Partida: vPartida
                , TipoDato: vTipoDato
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {
                this.setState({
                    resultado: datos.data.vResult
                });

                this.setState({ dCodigoUbigeo: vCodigoUbigeo });
                this.setState({ dUbigeo: vUbigeo });
                this.setState({ dDatoFiltro: vPartida });
                this.setState({ dTipoDatoFiltro: vTipoDato });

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


    fnDevolverSearch(pPartida, pPartidaDescripcion, pCodigoUbigeo, pUbigeo, pDatoFiltro, pTipoDatoFiltro) {
        var vPeriodo = this.state.paramsUrl.filtro_periodo;


        var vURL = decodeURIComponent(this.props.location.search.substring(1));
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaFiltro, pPartida);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaDescripcionFiltro, pPartidaDescripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iOpcionFiltro, this.state.paramsUrl.filtro_opcion);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iOpcionFiltroData, this.state.paramsUrl.filtro_opcion_data);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iUbigeo, this.state.paramsUrl.filtro_ubigeo);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iUbigeoDescripcion, this.state.paramsUrl.filtro_ubigeodescripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnio, this.state.paramsUrl.filtro_anio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesInicioFiltro, this.state.paramsUrl.filtro_mesinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesFinFiltro, this.state.paramsUrl.filtro_mesfin);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageNivel, parseInt(this.state.paramsUrl.filtro_page_nivel, 0) + 1);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPagePath, this.state.paramsUrl.filtro_page_path);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageDireccion, dataURL.DIRECCION_SIGUIENTE);

        if (vPeriodo == "00" || vPeriodo == "") {
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesInicioFiltro, "01");
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesFinFiltro, "12");
        }
        else {
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesInicioFiltro, "01");
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesFinFiltro, this.state.paramsUrl.filtro_periodo);
        }

        return encodeURIComponent(vURL);


        // var vAnio = document.getElementById("FPB_anioinicio").value;
        // var vPeriodo = document.getElementById("FPB_periodo").value;
        // var vMesInicial = "";
        // var vMesFin = "";
        // if (vPeriodo == "00") {
        //     vMesInicial = "01";
        //     vMesFin = "12";
        // }
        // else {
        //     vMesInicial = document.getElementById("FPB_periodo").value;
        //     vMesFin = document.getElementById("FPB_periodo").value;
        // }
        // var vSeparador = SEPARADOR;
        // var vTrama = "";
        // vTrama = vTrama +
        //     pPartida + vSeparador +
        //     pPartidaDescripcion + vSeparador +
        //     pCodigoUbigeo + vSeparador +
        //     pUbigeo + vSeparador +
        //     pDatoFiltro + vSeparador +
        //     pTipoDatoFiltro + vSeparador +
        //     vAnio + vSeparador +
        //     vMesInicial + vSeparador +
        //     vMesFin;
        // return encodeURIComponent(vTrama);
    }

    componentDidMount() {

        document.body.className = "hold-transition sidebar-mini layout-fixed";
        var datosSession = FN_RECUPERA_TOKEN();

        if (datosSession == null) {
            alert("Sesión expirada, por favor vuelva a ingresar sus credenciales");
            window.location.href = '/login';

        }
        else {
            var vUSUARIO = datosSession.username;
            var vCODIGO_OPCION = "REPORTES";
            var vCODIGO_PAGINA = "EXP_EJE_EXPLORACION_PARTIDA";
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
                filtro_anio: (dataPage.pAnio == "" || dataPage.pAnio == undefined) ? ACTUALIZADO_AL_ANIO : dataPage.pAnio
                , filtro_periodo: (dataPage.pPeriodoMes == "" || dataPage.pPeriodoMes == undefined) ? "00" : dataPage.pPeriodoMes
                , filtro_anioinicio: dataPage.pAnioInicioFiltro
                , filtro_mesinicio: dataPage.pMesInicioFiltro
                , filtro_aniofin: dataPage.pAnioFinFiltro
                , filtro_mesfin: dataPage.pMesFinFiltro
                , filtro_sector: dataPage.pSector
                , filtro_sectorcompleto: dataPage.pSectorDescripcion

                , filtro_sector_promperu: dataPage.pSectorPromperu
                , filtro_sector_promperu_completo: dataPage.pSectorPromperuDescripcion
                , filtro_grupo: dataPage.pGrupo
                , filtro_grupo_descripcion: dataPage.pGrupoDescripcion
                , filtro_partida: (dataPage.pPartidaFiltro == "" || dataPage.pPartidaFiltro == undefined) ? "" : dataPage.pPartidaFiltro
                , filtro_partidadescripcion: (dataPage.pPartidaDescripcionFiltro == "" || dataPage.pPartidaDescripcionFiltro == undefined) ? "" : dataPage.pPartidaDescripcionFiltro
                , filtro_ruc: (dataPage.pRucFiltro == "" || dataPage.pRucFiltro == undefined) ? "" : dataPage.pRucFiltro
                , filtro_rucdescripcion: (dataPage.pRucDescripcionFiltro == "" || dataPage.pRucDescripcionFiltro == undefined) ? "" : dataPage.pRucDescripcionFiltro

                , filtro_bloque: dataPage.pBloque
                , filtro_bloque_descripcion: dataPage.pBloqueDescripcion
                , filtro_fob: dataPage.pFob
                , filtro_tamanio: (dataPage.pTamanioEmpresa == "" || dataPage.pTamanioEmpresa == undefined) ? "00" : dataPage.pTamanioEmpresa
                , filtro_tamanio_descripcion: (dataPage.pTamanioEmpresaDescripcion == "" || dataPage.pTamanioEmpresaDescripcion == undefined) ? "" : dataPage.pTamanioEmpresaDescripcion
                , filtro_fiscal: (dataPage.pFiscal == "" || dataPage.pFiscal == undefined) ? "false" : dataPage.pFiscal
                , filtro_ubigeo: dataPage.pUbigeo == undefined ? "00" : dataPage.pUbigeo
                , filtro_ubigeodescripcion: dataPage.pUbigeoDescripcion == undefined ? "" : dataPage.pUbigeoDescripcion
                , filtro_opcion: dataPage.pOpcionFiltro == undefined ? "Partida" : dataPage.pOpcionFiltro
                , filtro_opcion_data: dataPage.pOpcionFiltroData == undefined ? "" : dataPage.pOpcionFiltroData
                , filtro_page_nivel: dataPage.pPageNivel == undefined ? 0 : dataPage.pPageNivel
                , filtro_page_path: dataPage.pPagePath == undefined ? "expExploracionPartSearch" : FN_DEVOLVER_PATH_PARAM(dataPage.pPagePath, "expExploracionPartSearch", dataPage.pPageNivel, dataPage.pPageDireccion)
                , filtro_page_direccion: dataPage.pPageDireccion
                , flag_partida: (dataPage.pFlagPartida == undefined) ? false : dataPage.pFlagPartida
                , flag_empresa: (dataPage.pFlagEmpresa == undefined) ? false : dataPage.pFlagEmpresa
            }
            this.setState({
                paramsUrl, audit
            }, async () => {
                if (vURL)
                    this.fnConsultarFiltros("1", "I", 'init');
            });

            // if (this.state.ExisteValoresURL > 0) {
            //     this.fnConsultarFiltros("1", "I");
            // }
            setTimeout(function () {
                /* Ponga todo su código aquí, que desea ejecutar después de un tiempo de retraso. */
                /* alert("La alerta se muestra después de 5 segundos de retraso.") */
            }, 5000);

            this.fnRegistrarAuditoria(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);
        }
    }

    fnRegistrarAuditoria(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA) {
        const url = `${API_URL}user/RegistrarAuditoria`;

        axios.post(url,
            {
                "UsuarioAuditoria": vUSUARIO
                , "CodigoOpcionAuditoria": vCODIGO_OPCION
                , "CodigoPaginaAuditoria": vCODIGO_PAGINA
                , "CodigoSubPaginaAuditoria": vCODIGO_SUBPAGINA
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((data) => {

                if (data.data.CODIGO_ERROR == "0") {
                    // alert("Auditoria correcta...");
                }
            })
            .catch(function (error) {
                console.log(error);
                alert('Error de comunicación');
            });
    }

    fnOpenModal(e, ed) {
        this.setState({
            visible: true
            , dPartida: e
            , dPartidaDescripcion: ed
            , OcultarTabla: true
            , OcultarTexto: true
        });

        this.state.Correlacion = [];

        const url = `${API_URL}Exportaciones/ExportacionesExploracionPartidaCorrelacionListar`;
        var vPartida = e;
        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');
        axios.post(url,
            {
                Partida: vPartida
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {
                this.setState({
                    Correlacion: datos.data.vResult
                });

                this.state.Comenatrio = this.state.Correlacion[0].COMENTARIO;

                if (this.state.Comenatrio == "")
                    this.setState({ OcultarTabla: false });
                else
                    this.setState({ OcultarTexto: false });

                spinner.setAttribute('hidden', '');
            })
            .catch(function (error) {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });
    }


    fncloseModal() {
        this.setState({
            visible: false
        });
    }

    fnChangeControl(e) {
        let datafilter = this.state.paramsUrl;
        if (e.target.id == "FPB_anioinicio")
            datafilter.filtro_anio = e.target.value;
        else if (e.target.id == "FPB_periodo")
            datafilter.filtro_periodo = e.target.value;
        else if (e.target.id == "FIL_mesfin")
            datafilter.filtro_mesfin = e.target.value;
        else if (e.target.id == "FEE_partida") {
            datafilter.filtro_opcion_data = e.target.value;
        }
        else if (e.target.id == "FIL_sector") {
            datafilter.filtro_sector = e.target.value;
            datafilter.filtro_sectorcompleto = e.target.options[e.target.selectedIndex].text;
        }
        else if (e.target.id == "FIL_sectorPP") {
            datafilter.filtro_sector_promperu = e.target.value;
            datafilter.filtro_sector_promperu_completo = e.target.options[e.target.selectedIndex].text;
        }
        else if (e.target.id == "FIL_Bloque") {
            datafilter.filtro_bloque = e.target.value;
            datafilter.filtro_bloque_descripcion = e.target.options[e.target.selectedIndex].text;
        }
        else if (e.target.id == "FIL_Ubigeo") {
            datafilter.filtro_ubigeo = e.target.value;
            datafilter.filtro_ubigeodescripcion = e.target.options[e.target.selectedIndex].text;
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
    fnChangeControlInput(value) {
        let datafilter = this.state.paramsUrl;
        datafilter.filtro_opcion = value;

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

                <section>
                    {/* <h1>React-Modal Examples</h1>
                <input type="button" value="Open" onClick={() => this.fnOpenModal()} /> */}
                    <Modal visible={this.state.visible} width="500" height="300" align="center" effect="fadeInUp" onClickAway={() => this.fncloseModal()}>
                        <div >
                            <br></br>
                            <h3 align="center" style={{ align: 'center', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Verdana' }}>Correlación de la Partida : {this.state.dPartida}</h3>
                            <h3 align="center" style={{ align: 'center', fontSize: '16px', fontFamily: 'Verdana' }}>{this.state.dPartidaDescripcion}</h3>
                            <br></br>
                            <br></br>
                            <h3 align="center" hidden={this.state.OcultarTexto} style={{ fontSize: '12px', fontFamily: 'Verdana' }}>No sexiste información de la Partida</h3>
                            <div id="resres" >
                                <table className="table table-bordered" hidden={this.state.OcultarTabla}>
                                    <thead>
                                        <tr key="">
                                            <th scope="col">PARTIDA</th>
                                            <th scope="col">FECHA</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {this.state.Correlacion.map(resu =>
                                            <tr key={resu.INDICE}>
                                                <td className="">{resu.PARTIDA}</td>
                                                <td className="">{resu.FECHA}</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                            <div style={{ position: 'absolute', top: '270px', left: '220px' }}  >
                                <a href="javascript:void(0);" onClick={() => this.fncloseModal()}> <h3 style={{ color: 'red', fontWeight: 'bold', fontSize: '12px', fontFamily: 'Verdana' }}>CERRAR</h3></a>
                            </div>
                        </div>
                    </Modal>
                </section>


                <section style={NP1ESTILOS} className="content-wrapper">
                    <TabExpoPartida history={this.props.history.push} paramsUrl={this.state.paramsUrl} />
                    <div className="content-header">
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    <h1 className="m-0 text-dark">Exploración por Partidas</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Exploracion</li>
                                        <li className="breadcrumb-item active">Por Partidas</li>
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
                            <Filtro fnChangeControl={this.fnChangeControl} fnChangeControlInput={this.fnChangeControlInput} paramsUrl={this.state.paramsUrl} />
                            <br></br>

                            <form>

                                <div className="centered-form-row" >
                                    {/* <div className="col-sm-2">
                                    <button type="button" className="btn btn-danger" id="FEE_consultar" onClick={() => this.fnConsultarFiltros(1, "C")} ><i className="fas fa-search"></i> Consultar</button>
                                </div> */}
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
                                                {/* <th scope="col">#</th> */}
                                                <th scope="col">CODIGO</th>
                                                <th scope="col">PARTIDA</th>
                                                <th scope="col">FECHA INICIO</th>
                                                <th scope="col">FECHA FIN</th>
                                                <th scope="col"></th>

                                            </tr>
                                        </thead>
                                        <tbody>

                                            {this.state.resultado.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    {/* <td className="">{resu.INDICE}</td> */}
                                                    <td><Link to={{ pathname: "/detExploracionPartEmp", search: this.fnDevolverSearch(`${resu.PARTIDA}`, `${resu.DESCRIPCION}`, `${sCodigoUbigeo}`, `${sUbigeo}`, `${sDatoFiltro}`, `${sTipoDatoFiltro}`) }} >{resu.PARTIDA}</Link></td>
                                                    <td className="">{resu.DESCRIPCION}</td>
                                                    <td className="">{resu.FECHA_INICIO}</td>
                                                    <td className="">{resu.FECHA_FIN}</td>

                                                    <td className="table_td_right"> <Link onClick={() => this.fnOpenModal(`${resu.PARTIDA}`, `${resu.DESCRIPCION}`)}  >{resu.LinkCORRELACION}</Link> &nbsp;&nbsp;&nbsp;&nbsp;
                                                        <Link to={{ pathname: "/detExploracionPartPais", search: this.fnDevolverSearch(`${resu.PARTIDA}`, `${resu.DESCRIPCION}`, `${sCodigoUbigeo}`, `${sUbigeo}`, `${sDatoFiltro}`, `${sTipoDatoFiltro}`) }} >{resu.LinkPAIS}</Link> &nbsp;&nbsp;&nbsp;&nbsp;
                                                        <Link to={{ pathname: "/detExploracionPartEmp", search: this.fnDevolverSearch(`${resu.PARTIDA}`, `${resu.DESCRIPCION}`, `${sCodigoUbigeo}`, `${sUbigeo}`, `${sDatoFiltro}`, `${sTipoDatoFiltro}`) }} >{resu.LinkEMPRESA}</Link>
                                                    </td>
                                                </tr>
                                            )}

                                        </tbody>
                                        {/* <tfoot>
                                            {this.state.resultadototales.map(resutotal =>
                                                <tr key={resutotal.INDICE}><td colSpan="6" key={resutotal.INDICE}>
                                                    <b>TOTAL REGISTROS : {FN_FORMATEAR_NUMERO(resutotal.TOTAL_REGISTROS, 0, "N")}  </b>
                                                </td></tr>
                                            )}

                                        </tfoot> */}

                                    </table>
                                    {/* {window.scrollTo({ top: 0, behavior: 'smooth' })} */}
                                </div>

                                {/* <div className="">
                                    {this.state.resultadototales.map(resutotal =>
                                        <Paginacion clickHandler={this.fnConsultarFiltros} key={"1"} totalregistros={resutotal.TOTAL_REGISTROS} paginactual={document.getElementById("FPB_paginacion").value} />
                                    )}
                                </div> */}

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
















