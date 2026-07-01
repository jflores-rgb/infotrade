import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, FN_DEVOLVER_PATH_URL, dataURL, FN_UPDATE_OBJ_PARAM, FN_DEVOLVER_OBJ_PARAM, FN_DEVOLVER_PATH_PARAM, FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, API_URL, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, FN_LETRA_CAPITAL, NBTN1ESTILOS, SEPARADOR, FN_FORMATEAR_NUMERO, NP1ESTILOS, FN_GENERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03 } from '../../Constantes';
import HeaderReportesB from '../Comunes/HeaderReportesB';
import TituloData from '../Comunes/TituloData';
import ParamsData from '../Comunes/Params';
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

export default class ExploracionPaisInformacion extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            resultado: []
            , resultados: []
            , Paises: []
            , dCodigoPaisFiltro: ""
            , dRutaPaisMapa: ""
            , dTotalRegistros: 0
            , Ocultar: "true"
            , Oculto: "true"
            , dRegresar: "Volver >>>"
            , dCodigoPais: ""
            , ExisteValoresURL: 0
            , valoresURL: [{
                CodigoBloqueURL: "",
                CodigoPartidaURL: "",
                DescripcionPartidaURL: "",
                NumeroDocumentoURL: "",
                RazonSocialURL: "",
                ValorFOBURL: "",
                CodigoUbigeoURL: "",
                AnioInicialURL: "",
                MesInicialURL: "",
                MesFinalURL: "",
                CodigoGrupoURL: "",
                CodigoSectorURL: "",
                CodigoSectorPPURL: "",
                CodigoSectorPPURL: "",
                ContinenteURL: "",
                TipoProcesoURL: "",
                CodigoPaisURL: ""
                , urlPag: ""
            }]
            , paramsUrl: {
                filtro_pais: ""
                , filtro_anioinicio: ""
                , filtro_mesinicio: ""
                , filtro_aniofin: ""
                , filtro_mesfin: ""
                , filtro_sector: ""
                , filtro_sectorcompleto: ""
                , filtro_sector_promperu: ""
                , filtro_sector_promperu_completo: ""
                , filtro_grupo: ""
                , filtro_grupo_descripcion: ""
                , filtro_partida: ""
                , filtro_partidadescripcion: ""
                , filtro_ruc: ""
                , filtro_rucdescripcion: ""
                , filtro_bloque: ""
                , filtro_bloque_descripcion: ""
                , filtro_fob: 0
                , filtro_opcion: ""
                , filtro_opcion_data: ""
                , filtro_page_nivel: 0
                , filtro_page_path: ""
                , filtro_page_direccion: ""
                , filtro_ubigeo: ""
                , filtro_ubigeodescripcion: ""
            },
        }

        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnDevolverSearch = this.fnDevolverSearch.bind(this);

        // var vURL = decodeURIComponent(this.props.location.search.substring(1));
        // var vValores = vURL.split(SEPARADOR);

        // if (vValores.length == 17) {
        //     this.state.valoresURL[0].CodigoBloqueURL = vValores[0];  
        //     this.state.valoresURL[0].CodigoPartidaURL = vValores[1];  
        //     this.state.valoresURL[0].DescripcionPartidaURL = vValores[2];
        //     this.state.valoresURL[0].NumeroDocumentoURL = vValores[3];
        //     this.state.valoresURL[0].RazonSocialURL = vValores[4];
        //     this.state.valoresURL[0].ValorFOBURL = vValores[5];
        //     this.state.valoresURL[0].CodigoUbigeoURL = vValores[6];
        //     this.state.valoresURL[0].AnioInicialURL = vValores[7];
        //     this.state.valoresURL[0].MesInicialURL = vValores[8];   
        //     this.state.valoresURL[0].MesFinalURL = vValores[9];
        //     this.state.valoresURL[0].CodigoGrupoURL = vValores[10];
        //     this.state.valoresURL[0].CodigoSectorURL = vValores[11];
        //     this.state.valoresURL[0].CodigoSectorPPURL = vValores[12];
        //     this.state.valoresURL[0].ContinenteURL = vValores[13];
        //     this.state.valoresURL[0].TipoProcesoURL = vValores[14];
        //     this.state.valoresURL[0].CodigoPaisURL = vValores[15];
        //     this.state.valoresURL[0].urlPag = vValores[16];


        //     this.state.ExisteValoresURL = 1;    
        //     this.state.Oculto = "";  

        // }
    }

    fnConsultarFiltros = (tipo, params) => {
        if (params != 'init')
            fnRegistrarAuditoriaConsulta(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_BUSCAR, this.state.paramsUrl);

        const url = `${API_URL}Exportaciones/ExportacionesPaisInformacionListar`;
        var vCodigoPais = this.state.paramsUrl.filtro_pais;

        if (tipo == "C") {
            // vCodigoPais = document.getElementById("FIL_Pais").value;
            this.setState({ Oculto: "true" });
        }
        if (tipo == "I") {
            // vCodigoPais = this.state.valoresURL[0].CodigoPaisURL;
            if (vCodigoPais == "00" || vCodigoPais == "")
                return;
        }

        if (vCodigoPais.trim() == "00") {
            alert("Debe seleccionar un país...");
            return;
        }

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                CodigoPaisConsulta: vCodigoPais
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {
                this.setState({
                    resultado: datos.data.vResult
                    , resultados: datos.data.vResultados
                });

                this.setState({ dCodigoPais: vCodigoPais });
                this.setState({ dCodigoPaisFiltro: vCodigoPais });

                if (this.state.resultado.length > 0) {
                    this.setState({ Ocultar: "" });
                    var vPaisMapa = "resources/img/mapas/";
                    var vMapa = this.state.resultados[0].PAIS_MAPA;
                    var vRutaMapa = vPaisMapa + vMapa;
                    this.setState({ dRutaPaisMapa: vRutaMapa });
                    // alert(vRutaMapa);
                }
                else {
                    alert("No se encontraron registros...");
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
            var vCODIGO_PAGINA = "EXP_EXP_PAIS_INFORMACION";
            var vCODIGO_SUBPAGINA = "";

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
                filtro_anio: dataPage.pAnio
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
                , filtro_partida: dataPage.pPartidaFiltro
                , filtro_partidadescripcion: dataPage.pPartidaDescripcionFiltro
                , filtro_ruc: dataPage.pRucFiltro
                , filtro_rucdescripcion: dataPage.pRucDescripcionFiltro

                , filtro_bloque: dataPage.pBloque
                , filtro_bloque_descripcion: dataPage.pBloqueDescripcion
                , filtro_fob: dataPage.pFob
                , filtro_continente: dataPage.pContinente == undefined ? "00" : dataPage.pContinente
                , filtro_continente_descripcion: dataPage.pContinenteDescripcion == undefined ? "" : dataPage.pContinenteDescripcion

                , filtro_ubigeo: (dataPage.pUbigeo == "" || dataPage.pUbigeo == undefined) ? "" : dataPage.pUbigeo
                , filtro_ubigeodescripcion: dataPage.pUbigeoDescripcion
                , filtro_fiscal: (dataPage.pFiscal == "" || dataPage.pFiscal == undefined) ? "false" : dataPage.pFiscal

                , filtro_opcion: dataPage.pOpcionFiltroData
                , filtro_opcion_data: dataPage.pOpcionFiltroData
                , filtro_page_nivel: dataPage.pPageNivel
                , filtro_page_path: FN_DEVOLVER_PATH_PARAM(dataPage.pPagePath, "expExploracionPaisInformacion", dataPage.pPageNivel, dataPage.pPageDireccion)
                , filtro_page_direccion: dataPage.pPageDireccion
                , filtro_pais: dataPage.pPaisFiltro
                , filtro_pais_descripcion: dataPage.pPaisDescripcionFiltro
                , flag_partida: (dataPage.pFlagPartida == undefined) ? false : dataPage.pFlagPartida
                , flag_empresa: (dataPage.pFlagEmpresa == undefined) ? false : dataPage.pFlagEmpresa
                , filtro_departamento_fiscal: (dataPage.pDepartamentoFiscal == undefined) ? false : dataPage.pDepartamentoFiscal
                , filtro_departamento_fiscal_descripcion: (dataPage.pDepartamentoFiscalDescripcion == undefined) ? false : dataPage.pDepartamentoFiscalDescripcion
            }
            this.setState({
                paramsUrl
            }, async () => {
                if (vURL)
                    this.fnConsultarFiltros("I", 'init');
            });
            // this.fnConsultarFiltros("I");

            setTimeout(function () {
                /* Ponga todo su código aquí, que desea ejecutar después de un tiempo de retraso. */
                /* alert("La alerta se muestra después de 5 segundos de retraso.") */
            }, 5000);

            this.fnRegistrarAuditoria(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);
        }
        this.fnPaisListar();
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

    fnDevolverSearch(pCodigoPais) {
        var vURL = decodeURIComponent(this.props.location.search.substring(1));
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisFiltro, "");
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisDescripcionFiltro, "");


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnio, this.state.paramsUrl.filtro_anio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnioInicioFiltro, this.state.paramsUrl.filtro_anioinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesInicioFiltro, this.state.paramsUrl.filtro_mesinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnioFinFiltro, this.state.paramsUrl.filtro_aniofin);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesFinFiltro, this.state.paramsUrl.filtro_mesfin);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iSector, this.state.paramsUrl.filtro_sector);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iSectorDescripcion, this.state.paramsUrl.filtro_sectorcompleto);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iSectorPromperu, this.state.paramsUrl.filtro_sector_promperu);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iSectorPromperuDescripcion, this.state.paramsUrl.filtro_sector_promperu_completo);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iGrupo, this.state.paramsUrl.filtro_grupo);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iGrupoDescripcion, this.state.paramsUrl.filtro_grupo_descripcion);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaFiltro, this.state.paramsUrl.filtro_partida);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaDescripcionFiltro, this.state.paramsUrl.filtro_partidadescripcion);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucFiltro, this.state.paramsUrl.filtro_ruc);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucDescripcionFiltro, this.state.paramsUrl.filtro_rucdescripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iBloque, this.state.paramsUrl.filtro_bloque);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iBloqueDescripcion, this.state.paramsUrl.filtro_bloque_descripcion);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFob, this.state.paramsUrl.filtro_fob);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iUbigeo, this.state.paramsUrl.filtro_ubigeo);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iUbigeoDescripcion, this.state.paramsUrl.filtro_ubigeodescripcion);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisFiltro, this.state.paramsUrl.filtro_pais);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisDescripcionFiltro, this.state.paramsUrl.filtro_pais_descripcion);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFiscal, this.state.paramsUrl.filtro_fiscal);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iOpcionFiltro, this.state.paramsUrl.filtro_opcion);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iOpcionFiltroData, this.state.paramsUrl.pOpcionFiltroData);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPagePath, this.state.paramsUrl.filtro_page_path);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageDireccion, dataURL.DIRECCION_VOLVER);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageNivel, parseInt(this.state.paramsUrl.filtro_page_nivel, 0) - 1);

        if (!this.state.paramsUrl.flag_empresa || this.state.paramsUrl.flag_empresa == "false") {
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucFiltro, "");
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucDescripcionFiltro, "");
        } else {
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucFiltro, this.state.paramsUrl.filtro_ruc);
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucDescripcionFiltro, this.state.paramsUrl.filtro_rucdescripcion);
        }

        if (!this.state.paramsUrl.flag_partida || this.state.paramsUrl.flag_partida == "false") {
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaFiltro, "");
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaDescripcionFiltro, "");
        } else {
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaFiltro, this.state.paramsUrl.filtro_partida);
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaDescripcionFiltro, this.state.paramsUrl.filtro_partidadescripcion);
        }

        return encodeURIComponent(vURL);

        // let vCodigoBloque = this.state.valoresURL[0].CodigoBloqueURL;
        // let vCodigoPartida = this.state.valoresURL[0].CodigoPartidaURL;
        // let vDescripcionPartida = this.state.valoresURL[0].DescripcionPartidaURL;
        // let vNumeroDocumento = this.state.valoresURL[0].NumeroDocumentoURL;
        // let vRazonSocial = this.state.valoresURL[0].RazonSocialURL;
        // let vValorFOB = this.state.valoresURL[0].ValorFOBURL;
        // let vCodigoUbigeo = this.state.valoresURL[0].CodigoUbigeoURL;
        // let vAnioInicial = this.state.valoresURL[0].AnioInicialURL;
        // let vMesInicial = this.state.valoresURL[0].MesInicialURL;
        // let vMesFinal = this.state.valoresURL[0].MesFinalURL;
        // let vCodigoGrupo = this.state.valoresURL[0].CodigoGrupoURL;
        // let vCodigoSector = this.state.valoresURL[0].CodigoSectorURL;
        // let vCodigoSectorPP = this.state.valoresURL[0].CodigoSectorPPURL;
        // let vContinente = this.state.valoresURL[0].ContinenteURL;
        // let vTipoProceso = this.state.valoresURL[0].TipoProcesoURL;
        // let vCodigoPais = this.state.valoresURL[0].CodigoPaisURL;

        // var vSeparador = SEPARADOR;
        // var vTrama = "";

        // vTrama = vTrama +
        //     vCodigoBloque + vSeparador +
        //     vCodigoPartida + vSeparador +
        //     vDescripcionPartida + vSeparador +
        //     vNumeroDocumento + vSeparador +
        //     vRazonSocial + vSeparador +
        //     vValorFOB + vSeparador +
        //     vCodigoUbigeo + vSeparador +
        //     vAnioInicial + vSeparador +
        //     vMesInicial + vSeparador +
        //     vMesFinal + vSeparador +
        //     vCodigoGrupo + vSeparador +
        //     vCodigoSector + vSeparador +
        //     vCodigoSectorPP + vSeparador +
        //     vContinente + vSeparador +
        //     vTipoProceso + vSeparador +
        //     vCodigoPais;

        // return encodeURIComponent(vTrama);
    }

    fnPaisListar = () => {
        var url = `${API_URL}Comunes?TIPOCONSULTA=EjecutarPais`;
        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    Paises: data.vResult
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });
    }

    fnChangePais(e) {
        this.setState({
            dCodigoPaisFiltro: e.target.value
        });
    }

    render() {

        var sCodigoPais = this.state.dCodigoPais;
        var sRegresar = this.state.dRegresar;
        var sRutaPaisMapa = this.state.dRutaPaisMapa;

        let urlPagRegresar = this.state.valoresURL[0].urlPag;
        let URL_OLD = FN_DEVOLVER_PATH_URL(this.state.paramsUrl.filtro_page_path, parseInt(this.state.paramsUrl.filtro_page_nivel, 0) - 1)

        return (

            <React.Fragment>
                <HeaderReportesB></HeaderReportesB>
                <MenuLateral></MenuLateral>

                <section style={NP1ESTILOS} className="content-wrapper">
                    <div className="content-header">
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    <h1 className="m-0 text-dark">Información General del País</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Estadísticas de Exportación</li>
                                        <li className="breadcrumb-item active">Exploración por país</li>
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

                            <form>
                                <div className="centered-form-row" >
                                    <div className="row">
                                        <div className="col-sm-12">
                                            <div className="form-group mt-2">
                                                <div className="form-row">

                                                    <div>
                                                        <label className="col-sm-15 col-form-label"><span className="label-red">PAIS :</span></label>
                                                    </div>
                                                    <div>
                                                        <ParamsData Params={this.state.paramsUrl} />
                                                    </div>
                                                    <div className="col-sm-4">
                                                        <select name="FIL_Pais" id="FIL_Pais" value={this.state.dCodigoPaisFiltro} onChange={this.fnChangePais.bind(this)} className="custom-select" >
                                                            <option value="00" defaultValue>Todos los paises</option>
                                                            {this.state.Paises.map(paises => <option key={paises.VALOR} value={paises.VALOR} >{paises.TEXTO}</option>)}
                                                        </select>
                                                    </div>

                                                    <div>
                                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                        <button style={NBTN1ESTILOS} type="button" id="FIL_Consultar" onClick={() => this.fnConsultarFiltros("C")} >CONSULTAR</button>
                                                    </div>

                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <hr />

                                <div className="row">
                                    <div className="row col-sm-3">
                                        &nbsp;&nbsp;
                                        <p className="float-sm-right">&nbsp;&nbsp;&nbsp;<Link style={{ textDecoration: 'underline', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Helvetica' }} to={{ pathname: `/${URL_OLD}`, search: this.fnDevolverSearch(`${sCodigoPais}`) }}>{sRegresar}</Link></p>
                                    </div>
                                </div>

                                <hr />

                                <div className="table-responsive" id="resultadoBusqueda" hidden={this.state.Ocultar}>
                                    <table className="table table-bordered">
                                        <thead>
                                            <tr key="">
                                                <th scope="col">DATO</th>
                                                <th scope="col">INFORMACIÓN</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {this.state.resultado.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    <td style={{ width: '150px' }} className="table_td_text">{resu.PAIS_DATO}</td>
                                                    <td className="">{resu.PAIS_DATO_DESCRIPCION}</td>
                                                </tr>
                                            )}
                                        </tbody>

                                        <tfoot>
                                        </tfoot>

                                    </table>

                                </div>
                            </form>
                        </div>

                        <div className="" id="divMapaPais" hidden={this.state.Ocultar} >
                            <div className="">
                                <img src={sRutaPaisMapa} style={{ width: '1000px', height: '600px' }} className="img-fluid" />
                            </div>
                        </div>

                        <br></br>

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
















