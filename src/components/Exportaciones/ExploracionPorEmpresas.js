import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, FN_DEVOLVER_PATH_URL, dataURL, FN_UPDATE_OBJ_PARAM, FN_DEVOLVER_OBJ_PARAM, FN_DEVOLVER_PATH_PARAM, FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, CANTIDAD_REGITROS_X_PAGINA, API_URL, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, ACTUALIZADO_AL_ANIO, SEPARADOR, FN_FORMATEAR_NUMERO, FN_FORMATEAR_FECHA_DESDE_NUMERO, NP1ESTILOS, FN_GENERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03, FN_FORMATEAR_NUMERO_VAR_FOB, FN_FORMATEAR_NUMERO_VAR_FOB_EXCEL, FICHAEMPESTILO } from '../../Constantes';
import Filtro from '../Filtros/FiltroExportacionEmpExpPorEmp';
import TabExpoEmpresa from '../Tabs/TabExpoEmpresa';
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
import ReactHTMLTableToExcel from 'react-html-table-to-excel';

//Google Analytics
var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
//ReactGA.initialize('UA-8757140-5');
// ReactGA.initialize(CodigoGoogleAnalytics);
// ReactGA.pageview(window.location.pathname);

export default class ExploracionPorEmpresas extends React.Component {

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
            , resultadoImpPais: []
            , resultadoImpPaisTotal: []
            , resultadoImpPartidas: []
            , resultadoImpPartidaTotal: []
            , dRazonSocial: "--"
            , dRuc: "--"
            , dTelefono: "--"
            , dEmail: "--"
            , dWebsite: "--"
            , dDomicilio: "--"
            , dRankingNacional: "--"
            , dRankingNacionalAnt: "--"
            , dRankingRegional: "--"
            , dRankingRegionalAnt: "--"
            , dTamañoEmpresa: "--"
            , dSectorEmpresa: "--"
            //
            , dTotalRegistros: 0
            , Ocultar: "true"
            , Oculto: "true"
            //, dRazonSocial: ""
            , dPalabraExacta: ""
            , ExisteValoresURL: 0
            , valoresURL: [{
                RazonSocialURL: ""
                , PalabraExactaURL: ""
                , RucURL: ""
                , AnioURL: ""
                , MesInicialURL: ""
                , MesFinURL: ""
            }]
            , dNroRuc: ""
            , dAnioFiltro: ""
            , dMesFiltro: ""
            , MostrarBtnExportar: false
            , audit: {}
            , paramsUrl: {
                filtro_pais: ""
                , filtro_anioinicio: ""
                , filtro_anio: ""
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
                , flag_partida: false
                , flag_empresa: false
            },
        }

        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnExportaDatos = this.fnExportaDatos.bind(this);
        //this.fnDevolverSearch = this.fnDevolverSearch.bind(this);
        this.fnDevolverSearchPartida = this.fnDevolverSearchPartida.bind(this);
        this.fnDevolverSearchPais = this.fnDevolverSearchPais.bind(this);
        this.fnChangeControl = this.fnChangeControl.bind(this);
        this.fnChangeControlInput = this.fnChangeControlInput.bind(this);


    }

    fnConsultarFiltros1 = (pPaginacion, tipo) => {

        if (tipo == "P") {
            if (pPaginacion == document.getElementById("FPB_paginacion").value) {
                return;
            }
        }

        const url = `${API_URL}Exportaciones/ExploracionPorEmpresas`;

        let vNroRuc = "";
        //var vRazonSocial = "";//document.getElementById("FEE_descripcionEmpresa").value;
        //var vPalabraExacta = "";//(document.getElementById("FEE_palabraExacta").checked == true ? "S" : "N");

        if (tipo == "C") {
            //vRazonSocial = document.getElementById("FEE_descripcionEmpresa").value;
            //vRazonSocial = '10405';
            //vPalabraExacta = (document.getElementById("FEE_palabraExacta").checked == true ? "S" : "N");
            //vPalabraExacta = 'N';
            vNroRuc = document.getElementById("FIL_nroDocumentoEmpresa").value;
            this.setState({ Oculto: "true" });
        }
        else {
            //vRazonSocial = this.state.valoresURL[0].RazonSocialURL;
            //vPalabraExacta = this.state.valoresURL[0].PalabraExactaURL;
        }

        // if (vRazonSocial.trim() == ""){
        //     alert("Debe ingresar una Empresa...");
        //     return;
        // }
        if (vNroRuc.trim() == "") {
            alert("Debe ingresar una Empresa...");
            return;
        }

        document.getElementById("FPB_paginacion").value = pPaginacion;
        var vInicicePaginacion = document.getElementById("FPB_paginacion").value;

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                NroRuc: vNroRuc
                , IndicePaginacion: vInicicePaginacion

            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {
                this.setState({
                    resultado: datos.data.vResult
                    , resultadototales: datos.data.vResultTotales
                });

                //this.setState({dRazonSocial: vRazonSocial});
                //this.setState({dPalabraExacta: vPalabraExacta});
                this.setState({ dNroRuc: vNroRuc });

                if (this.state.resultado.length > 0) {
                    if (this.state.resultado[0].TOTAL_REGISTROS > 0) {
                        var sTotal = this.state.resultado[0].TOTAL_REGISTROS;
                        this.setState({ Ocultar: "" });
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

    fnConsultarFiltros = (pPaginacion, tipo, params) => {
        if (params != 'init')
            fnRegistrarAuditoriaConsulta(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_BUSCAR, this.state.paramsUrl);

        const url = `${API_URL}Exportaciones/ExportacionesDatosEmpresaLeer`;
        let vNumeroDocumento = this.state.paramsUrl.filtro_ruc;
        let vAnioInicial = this.state.paramsUrl.filtro_anio;
        let vMesInicial = '00';
        let vMesFinal = '12';
        if (this.state.paramsUrl.filtro_periodo != '00') {
            vMesInicial = this.state.paramsUrl.filtro_periodo
            vMesFinal = this.state.paramsUrl.filtro_periodo
        }


        //var vRazonSocialFiltro = this.state.valoresURL[0].RazonSocialFiltroURL;
        //var vPalabraExactaFiltro = this.state.valoresURL[0].PalabraExactaFiltroURL;

        if (tipo == "C") {
            vNumeroDocumento = document.getElementById("FIL_nroDocumentoEmpresa").value;
            // vAnioInicial = document.getElementById("FPB_anioinicio").value;
            // vMesInicial = document.getElementById("FPB_periodo").value;
            // vMesFinal = "00";//document.getElementById("FPB_periodo").value;
        }

        if (vNumeroDocumento.trim() == "") {
            alert("Debe ingresar una Empresa...");
            return;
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
                    , resultadoImpPais: datos.data.vResultImpPais
                    , resultadoImpPaisTotal: datos.data.vResultImpPaisTotales
                    , resultadoImpPartidas: datos.data.vResultImpPartidas
                    , resultadoImpPartidaTotal: datos.data.vResultImpPartidasTotales
                });

                this.setState({ dRazonSocial: this.state.resultado[0].RAZONSOCIAL });
                this.setState({ dRuc: this.state.resultado[0].RUC });
                this.setState({ dTelefono: this.state.resultado[0].TELEFONO });
                this.setState({ dEmail: this.state.resultado[0].EMAIL });
                this.setState({ dWebsite: this.state.resultado[0].WEBSITE });
                this.setState({ dDomicilio: this.state.resultado[0].DIRECCION });
                this.setState({ dRankingNacional: this.state.resultado[0].RANKING_NACIONAL });
                this.setState({ dRankingNacionalAnt: this.state.resultado[0].RANKING_NACIONAL_ANT });
                this.setState({ dRankingRegional: this.state.resultado[0].RANKING_REGIONAL });
                this.setState({ dRankingRegionalAnt: this.state.resultado[0].RANKING_REGIONAL_ANT });
                this.setState({ dTamañoEmpresa: this.state.resultado[0].TAMANIO_EMP });
                this.setState({ dSectorEmpresa: this.state.resultado[0].SECTOR });
                this.setState({ dAnioFiltro: vAnioInicial });
                this.setState({ dMesFiltro: vMesInicial });
                this.setState({ MostrarBtnExportar: true });

                //this.setState({dRazonSocialFiltro: vRazonSocialFiltro});
                //this.setState({dPalabraExactaFiltro: vPalabraExactaFiltro});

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

    fnDevolverSearch1(pRuc, pRazonSocial, pFiltroRazonSocial, pFiltroPalabraExacta) {
        var vAnio = document.getElementById("FPB_anioinicio").value;
        var vPeriodo = document.getElementById("FPB_periodo").value;
        var vMesInicial = "";
        var vMesFin = "";
        if (vPeriodo == "00") {
            vMesInicial = "01";
            vMesFin = "12";
        }
        else {
            vMesInicial = document.getElementById("FPB_periodo").value;
            vMesFin = document.getElementById("FPB_periodo").value;
        }

        var vSeparador = SEPARADOR;
        var vTrama = "";
        vTrama = vTrama +
            pRuc + vSeparador +
            pRazonSocial + vSeparador +
            pFiltroRazonSocial + vSeparador +
            pFiltroPalabraExacta + vSeparador +
            vAnio + vSeparador +
            vMesInicial + vSeparador +
            vMesFin;

        return encodeURIComponent(vTrama);
    }

    fnDevolverSearchPartida(pPartida, pPartidaDescripcion, pRuc, pRazonSocialFiltro, pPalabraExactaFiltro) {

        var vURL = decodeURIComponent(this.props.location.search.substring(1));

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaFiltro, pPartida);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaDescripcionFiltro, pPartidaDescripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnio, this.state.paramsUrl.filtro_anio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPeriodoMes, this.state.paramsUrl.filtro_periodo);
        if (this.state.paramsUrl.filtro_periodo == '00') {
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesInicioFiltro, "01");
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesFinFiltro, "12");
        } else {
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesInicioFiltro, this.state.paramsUrl.filtro_periodo);
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesFinFiltro, this.state.paramsUrl.filtro_periodo);
        }
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucFiltro, this.state.paramsUrl.filtro_ruc);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucDescripcionFiltro, this.state.paramsUrl.filtro_rucdescripcion);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageNivel, parseInt(this.state.paramsUrl.filtro_page_nivel, 0) + 1);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPagePath, this.state.paramsUrl.filtro_page_path);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageDireccion, dataURL.DIRECCION_SIGUIENTE);
        return encodeURIComponent(vURL);

    }

    fnDevolverSearchPais(pCodigoPais, pRuc, pPais, pRazonSocialFiltro, pPalabraExactaFiltro) {

        var vURL = decodeURIComponent(this.props.location.search.substring(1));

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisFiltro, pCodigoPais);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisDescripcionFiltro, pPais);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnio, this.state.paramsUrl.filtro_anio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPeriodoMes, this.state.paramsUrl.filtro_periodo);
        if (this.state.paramsUrl.filtro_periodo == '00') {
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesInicioFiltro, "01");
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesFinFiltro, "12");
        } else {
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesInicioFiltro, this.state.paramsUrl.filtro_periodo);
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesFinFiltro, this.state.paramsUrl.filtro_periodo);
        }
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucFiltro, this.state.paramsUrl.filtro_ruc);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucDescripcionFiltro, this.state.paramsUrl.filtro_rucdescripcion);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageNivel, parseInt(this.state.paramsUrl.filtro_page_nivel, 0) + 1);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPagePath, this.state.paramsUrl.filtro_page_path);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageDireccion, dataURL.DIRECCION_SIGUIENTE);
        return encodeURIComponent(vURL);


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
        }
        else {
            var vUSUARIO = datosSession.username;
            var vCODIGO_OPCION = "REPORTES";
            var vCODIGO_PAGINA = "EXP_EJE_EXPLORACION_EMPRESA";
            var vCODIGO_SUBPAGINA = "";

            // //Google Analytics
            // var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
            // //ReactGA.initialize('UA-8757140-5');
            ReactGA.initialize(CodigoGoogleAnalytics);
            // ReactGA.pageview(window.location.pathname + window.location.search + vUSUARIO);

            let audit = {
                vUSUARIO,
                vCODIGO_OPCION,
                vCODIGO_PAGINA,
                vCODIGO_SUBPAGINA,
                vURL: `${API_URL}user/RegistrarAuditoria`
            }


            FN_GENERA_AUDITORIA(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);

            var vURL = decodeURIComponent(this.props.location.search.substring(1));
            let dataPage = FN_DEVOLVER_OBJ_PARAM(vURL);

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
                , filtro_partida: dataPage.pPartidaFiltro
                , filtro_partidadescripcion: dataPage.pPartidaDescripcionFiltro
                , filtro_ruc: (dataPage.pRucFiltro == "" || dataPage.pRucFiltro == undefined) ? "" : dataPage.pRucFiltro
                , filtro_rucdescripcion: (dataPage.pRucDescripcionFiltro == "" || dataPage.pRucDescripcionFiltro == undefined) ? "" : dataPage.pRucDescripcionFiltro

                , filtro_bloque: dataPage.pBloque
                , filtro_bloque_descripcion: dataPage.pBloqueDescripcion
                , filtro_fob: dataPage.pFob

                , filtro_ubigeo: dataPage.pUbigeo
                , filtro_ubigeodescripcion: dataPage.pUbigeoDescripcion
                , filtro_opcion: dataPage.pOpcionFiltroData
                , filtro_opcion_data: dataPage.pOpcionFiltroData
                , filtro_page_nivel: dataPage.pPageNivel == undefined ? 0 : dataPage.pPageNivel
                , filtro_page_path: dataPage.pPagePath == undefined ? "expExploracionPorEmpresas" : FN_DEVOLVER_PATH_PARAM(dataPage.pPagePath, "expExploracionPorEmpresas", dataPage.pPageNivel, dataPage.pPageDireccion)
                , filtro_page_direccion: dataPage.pPageDireccion
                , flag_partida: (dataPage.pFlagPartida == undefined) ? false : dataPage.pFlagPartida
                , flag_empresa: (dataPage.pFlagEmpresa == undefined) ? false : dataPage.pFlagEmpresa
            }
            this.setState({
                paramsUrl,
                audit
            }, async () => {
                if (vURL)
                    this.fnConsultarFiltros("1", "I", 'init');
            });



            fnRegistrarAuditoriaGlobal(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);
        }
    }

    // fnRegistrarAuditoria(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA, vEVENTO) {
    //     const url = `${API_URL}user/RegistrarAuditoria`;

    //     axios.post(url,
    //         {
    //             "UsuarioAuditoria": vUSUARIO
    //             , "CodigoOpcionAuditoria": vCODIGO_OPCION
    //             , "CodigoPaginaAuditoria": vCODIGO_PAGINA
    //             , "CodigoSubPaginaAuditoria": vCODIGO_SUBPAGINA
    //             , "Evento": vEVENTO == undefined ? "" : vEVENTO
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

    // fnExportaDatos = () => {

    //     const url = `${API_URL}PartidasBolsa/PartidasBolsa1AnioExcel`;
    //     var vAnioInicial = document.getElementById("FPB_anioinicio").value;
    //     var vMesInicial = document.getElementById("FPB_mesinicio").value;
    //     var vMesFinal = document.getElementById("FPB_mesfin").value;
    //     var vDescripcionProducto0 = document.getElementById("FPB_descripcionproducto0").value;
    //     var vCondicionProducto1 = document.getElementById("FPB_condicion1").value;
    //     var vDescripcionProducto1 = document.getElementById("FPB_descripcionproducto1").value;
    //     var vCondicionProducto2 = document.getElementById("FPB_condicion2").value;
    //     var vDescripcionProducto2 = document.getElementById("FPB_descripcionproducto2").value;
    //     var vCondicionProducto3 = document.getElementById("FPB_condicion3").value;
    //     var vDescripcionProducto3 = document.getElementById("FPB_descripcionproducto3").value;
    //     var vPalabraExacta = (document.getElementById("FPB_palabraexacta").checked == true ? "S" : "N");
    //     var vPartidas = document.getElementById("FPB_partidas").value;
    //     var vCondicionPartidas = "";
    //     if (document.getElementsByName("FPB_partidasincluir")[0].checked == true) {
    //         vCondicionPartidas = "S";
    //     } else {
    //         vCondicionPartidas = "N";
    //     }
    //     const spinner = document.getElementById("spinner");
    //     spinner.removeAttribute('hidden');

    //     axios.post(url,
    //         {
    //             AnioEmbarque: vAnioInicial
    //             , MesInicialEmbarque: vMesInicial
    //             , MesFinalEmbarque: vMesFinal
    //             , DescripcionProducto1: vDescripcionProducto0
    //             , Condicion2: vCondicionProducto1
    //             , DescripcionProducto2: vDescripcionProducto1
    //             , Condicion3: vCondicionProducto2
    //             , DescripcionProducto3: vDescripcionProducto2
    //             , Condicion4: vCondicionProducto3
    //             , DescripcionProducto4: vDescripcionProducto3
    //             , PalabraExacta: vPalabraExacta
    //             , Partidas: vPartidas
    //             , CondicionPartidas: vCondicionPartidas
    //         }
    //         , { headers: { 'Accept': 'application/json' } })
    //         .then((datos) => {

    //             let data = datos.data.vResult;

    //             try {
    //                 json2excel({
    //                     data,
    //                     name: 'Reporte Partidas Bolsa',
    //                     formatDate: 'dd/mm/yyyy'
    //                 });
    //             } catch (e) {
    //                 alert('export error: ' + e);
    //                 console.error('export error: ' + e);
    //             }

    //             spinner.setAttribute('hidden', '');

    //         })
    //         .catch(function (error) {
    //             spinner.setAttribute('hidden', '');
    //             alert('Error de comunicación: ' + error);
    //         });
    // }

    fnExportaDatos = () => {

        fnRegistrarAuditoriaGlobal(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_EXPORTAR_A_EXCEL);
        const url = `${API_URL}Exportaciones/ExportacionesEvolucionXEmpresaExcel`;

        var vNumeroDocumento = document.getElementById("FIL_nroDocumentoEmpresa").value; //"20340584237";
        var vAnioInicial = document.getElementById("FPB_anioinicio").value; //"2019";
        var vMesInicial = document.getElementById("FPB_periodo").value; //"01";
        //var vMesFinal = document.getElementById("FPB_mesfin").value; //"12";

        if (vNumeroDocumento.trim() == "") {
            alert("Debe ingresar una Empresa...");
            return;
        }

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                NumeroDocumento: vNumeroDocumento,
                Anio1Consulta: vAnioInicial,
                Mes1Consulta: vMesInicial
                //Mes2Consulta: vMesFinal
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {

                let dataExpPais = datos.data.vResultExpPais;
                let dataExpPart = datos.data.vResultExpPartida;

                let data = dataExpPais.concat(dataExpPart);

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

    fnChangeControl(e) {
        let datafilter = this.state.paramsUrl;
        if (e.target.id == "FPB_anioinicio")
            datafilter.filtro_anio = e.target.value;
        else if (e.target.id == "FPB_periodo")
            datafilter.filtro_periodo = e.target.value;
        else if (e.target.id == "FIL_mesfin")
            datafilter.filtro_mesfin = e.target.value;
        else if (e.target.id == "FIL_grupo") {
            datafilter.filtro_grupo = e.target.value;
            datafilter.filtro_grupo_descripcion = e.target.options[e.target.selectedIndex].text;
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
        }

        this.setState({
            paramsUrl: datafilter
        });

    }

    fnChangeControlInput(input, value, text) {

        let datafilter = this.state.paramsUrl;
        if (input == "HDF_RadioCodigoPartida") {
            datafilter.filtro_partida = value;
            datafilter.filtro_partidadescripcion = text;
        }
        else if (input == "HDF_RadioNroDocEmpresa") {
            datafilter.filtro_ruc = value;
            datafilter.filtro_rucdescripcion = text;
        }
        this.setState({
            paramsUrl: datafilter
        });
    }
    render() {

        let sTotalRegistros = this.state.dTotalRegistros;
        //var sRazonSocial = this.state.dRazonSocial;
        let sPalabraExacta = this.state.dPalabraExacta;
        //
        let sRazonSocial = this.state.dRazonSocial;
        let sRuc = this.state.dRuc;
        let sTelefono = this.state.dTelefono;
        let sEmail = this.state.dEmail;
        let sWebsite = this.state.dWebsite;
        let sDomicilio = this.state.dDomicilio;
        let sRankingNacional = this.state.dRankingNacional;
        let sRankingNacionalAnt = this.state.dRankingNacionalAnt;
        let sRankingRegional = this.state.dRankingRegional;
        let sRankingRegionalAnt = this.state.dRankingRegionalAnt;
        let sTamañoEmpresa = this.state.dTamañoEmpresa;
        let sSectorEmpresa = this.state.dSectorEmpresa;

        let sAnioFiltro = this.state.dAnioFiltro;
        let sMesFiltro = this.state.dMesFiltro;

        let URL_OLD = FN_DEVOLVER_PATH_URL(this.state.paramsUrl.filtro_page_path, parseInt(this.state.paramsUrl.filtro_page_nivel, 0) - 1)
        return (

            <React.Fragment>
                <HeaderReportesB></HeaderReportesB>
                <MenuLateral></MenuLateral>

                <section style={NP1ESTILOS} className="content-wrapper">

                    <TabExpoEmpresa history={this.props.history.push} paramsUrl={this.state.paramsUrl} />

                    <div className="content-header">
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    <h1 className="m-0 text-dark">Exploración por Empresas</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Exploracion</li>
                                        <li className="breadcrumb-item active">Por Empresas</li>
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
                            {/* <ParamsData Params={this.state.paramsUrl} /> */}
                            <Filtro fnChangeControl={this.fnChangeControl} fnChangeControlInput={this.fnChangeControlInput} paramsUrl={this.state.paramsUrl} ValoresURL={this.state.valoresURL[0]} />

                            <br></br>

                            <form>

                                <div className="form-group text-center mt-4">
                                    <button type="button" className="btn btn-danger" id="FPB_consultar" onClick={() => this.fnConsultarFiltros(1, "C")} ><i className="fas fa-search"></i> Consultar</button>
                                    {/* &nbsp;<button type="button" className="btn btn-success" onClick={this.fnExportaDatos}><i className="fas fa-download"></i> Exportar a Excel</button> */}
                                    &nbsp;&nbsp;


                                    <label
                                        id="paramsAudit"
                                        vUSUARIO={this.state.audit.vUSUARIO}
                                        vCODIGO_OPCION={this.state.audit.vCODIGO_OPCION}
                                        vCODIGO_PAGINA={this.state.audit.vCODIGO_PAGINA}
                                        vCODIGO_SUBPAGINA={this.state.audit.vCODIGO_SUBPAGINA}
                                        vEVENTO={EVENTO_EXPORTAR_A_EXCEL}
                                        vURL={this.state.audit.vURL}
                                        hidden={!this.state.MostrarBtnExportar}>
                                        <ReactHTMLTableToExcel className="btn btn-success" table="tblGeneralEXCEL" filename="RptCuadroAcumulado" sheet="Sheet" buttonText="Exportar a Excel" />
                                    </label>

                                </div>

                                <hr />


                                <div className="row">

                                    <div className="row col-sm-9">
                                        &nbsp;&nbsp;
                                        {/* <p className="float-sm-right">&nbsp;&nbsp;&nbsp;<Link style={{ textDecoration: 'underline', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Helvetica' }} to={{ pathname: "/expExploracionPorEmpresas", search: this.fnDevolverSearch(`${sRazonSocialFiltro}`, `${sPalabraExactaFiltro}`) }}>{sRegresar}</Link></p> */}
                                    </div>
                                </div>

                                <div className='table-responsive'>
                                    <table className='table table-bordered'>
                                        <tbody>
                                            <tr>
                                                <td className='col-2' style={FICHAEMPESTILO}>RUC</td>
                                                <td className='col-4'>{sRuc}</td>
                                                <td className='col-2' style={FICHAEMPESTILO}>RÁZON SOCIAL</td>
                                                <td colSpan={3} className='col-4'>{sRazonSocial}</td>
                                            </tr>
                                            <tr>
                                                <td className='col-2' style={FICHAEMPESTILO}>DOMICILIO</td>
                                                <td colSpan={5} className='col-10'>{sDomicilio}</td>
                                            </tr>
                                            <tr>
                                                <td className='col-2' style={FICHAEMPESTILO}>WEB</td>
                                                <td className='col-4'>{sWebsite}</td>
                                                <td className='col-2' style={FICHAEMPESTILO}>EMAIL</td>
                                                <td colSpan={3} className='col-4'>{sEmail}</td>
                                            </tr>
                                            <tr>
                                                <td className='col-2' style={FICHAEMPESTILO}>TELÉFONO</td>
                                                <td className='col-4'>{sTelefono}</td>
                                                <td className='col-2' style={FICHAEMPESTILO}>RANKING NACIONAL</td>
                                                <td className='col-1'>{sRankingNacional}</td>
                                                <td className='col-2' style={FICHAEMPESTILO}>AÑO ANTERIOR</td>
                                                <td className='col-1'>{sRankingNacionalAnt}</td>

                                            </tr>
                                            <tr>
                                                <td className='col-2' style={FICHAEMPESTILO}>TAMAÑO EMPRESA</td>
                                                <td className='col-4'>{sTamañoEmpresa}</td>
                                                <td className='col-2' style={FICHAEMPESTILO}>RANKING REGIONAL</td>
                                                <td className='col-1'>{sRankingRegional}</td>
                                                <td className='col-2' style={FICHAEMPESTILO}>AÑO ANTERIOR</td>
                                                <td className='col-1'>{sRankingRegionalAnt}</td>
                                            </tr>
                                            <tr>
                                                <td className='col-2' style={FICHAEMPESTILO}>SECTOR</td>
                                                <td className='col-4'>{sSectorEmpresa}</td>
                                                <td className='col-6' colSpan={5}>El ranking regional se calcula teniendo en cuenta el ubigeo de exportación y el último año fiscal cerrado</td>
                                            </tr>
                                        </tbody>
                                    </table>
                                </div>

                                <hr />
                                <table className="table table-bordered">
                                    <tbody>
                                        <tr>
                                            <td style={{
                                                padding: '5px',
                                                borderTop: '0px',
                                                borderRight: '0px',
                                                borderBottom: '0px',
                                                borderLeft: '0px'
                                            }}>
                                                <h3 style={{ color: 'black' }}>EXPORTACIONES</h3>
                                                <div className="table-responsive" id="resultadoBusqueda2">
                                                    <table className="table table-bordered" >
                                                        <thead>
                                                            <tr key="Orden2">
                                                                <th scope="col">#</th>
                                                                <th scope="col">Detallar</th>
                                                                <th scope="col">Cod. País</th>
                                                                <th scope="col">Nombre del País</th>
                                                                <th scope="col">Peso Neto Kg.</th>
                                                                <th scope="col">Valor FOB USD</th>
                                                                <th scope="col">VAR % {sAnioFiltro != '' ? (sAnioFiltro + "/" + (Number(sAnioFiltro) - 1)) : ""}</th>
                                                            </tr>

                                                        </thead>
                                                        <tbody>

                                                            {this.state.resultadoPais.map(resuPais =>
                                                                <tr key={resuPais.INDICE}>
                                                                    <td className="">{resuPais.INDICE}</td>
                                                                    <td className="">
                                                                        <React.Fragment>
                                                                            <Link to={{ pathname: "/detExploracionEmpPaisPart", search: this.fnDevolverSearchPais(`${resuPais.CODIGO_PAIS}`, `${sRuc}`, `${resuPais.DESCRIPCION}`, `${sRazonSocial}`, 'N') }} >[Part]</Link>
                                                                        </React.Fragment>
                                                                    </td>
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
                                                                    <td className="table_td_text" colSpan={4}>TOTAL DE LOS {this.state.resultadoPais.length} REGISTROS</td>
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
                                                                <th scope="col">VAR % {sAnioFiltro != '' ? (sAnioFiltro + "/" + (Number(sAnioFiltro) - 1)) : ""}</th>
                                                            </tr>
                                                        </thead>
                                                        <tbody>
                                                            {this.state.resultadoPartidas.map(resuPart =>
                                                                <tr key={resuPart.INDICE}>
                                                                    <td className="">{resuPart.INDICE}</td>
                                                                    <td className="">
                                                                        <React.Fragment>
                                                                            <Link to={{ pathname: "/detExploracionEmpPartPais", search: this.fnDevolverSearchPartida(`${resuPart.PARTIDA}`, `${resuPart.DESCRIPCION}`, `${sRuc}`, `${sRazonSocial}`, 'N') }}  >[País]</Link>
                                                                        </React.Fragment>
                                                                    </td>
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
                                                                    <td className="table_td_text" colSpan={4}>TOTAL DE LOS {this.state.resultadoPartidas.length} REGISTROS</td>
                                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuPartTotal.TOTAL_PESONETO, 2, "N")}</td>
                                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuPartTotal.TOTAL_FOB, 2, "N")}</td>
                                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO_VAR_FOB(resuPartTotal.TOTAL_FOB_VAR)}</td>
                                                                </tr>
                                                            )}
                                                        </tfoot>
                                                    </table>
                                                </div>
                                                <hr />
                                                {(this.state.resultadoImpPais.length != 0 || this.state.resultadoImpPartidas.length != 0) ? (
                                                    <div>
                                                        <h3 style={{ color: 'black' }}>IMPORTACIONES</h3>
                                                        <div className="table-responsive" id="resultadoBusqueda4">
                                                            <table className="table table-bordered">
                                                                <thead>
                                                                    <tr key="Orden2">
                                                                        <th scope="col">#</th>
                                                                        <th scope="col">Cod. País</th>
                                                                        <th scope="col">Nombre del País</th>
                                                                        <th scope="col">Peso Neto Kg.</th>
                                                                        <th scope="col">Valor FOB USD</th>
                                                                        <th scope="col">VAR % {sAnioFiltro != '' ? (sAnioFiltro + "/" + (Number(sAnioFiltro) - 1)) : ""}</th>
                                                                    </tr>

                                                                </thead>
                                                                <tbody>

                                                                    {this.state.resultadoImpPais.map(resuPais =>
                                                                        <tr key={resuPais.INDICE}>
                                                                            <td className="">{resuPais.INDICE}</td>
                                                                            <td className="">{resuPais.CODIGO_PAIS}</td>
                                                                            <td className="">{resuPais.DESCRIPCION}</td>
                                                                            <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuPais.PESONETO, 2, "N")}</td>
                                                                            <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuPais.FOB, 2, "N")}</td>
                                                                            <td className="table_td_right">{FN_FORMATEAR_NUMERO_VAR_FOB(resuPais.VALOR_FOB_VAR)}</td>
                                                                        </tr>
                                                                    )}
                                                                </tbody>
                                                                <tfoot>
                                                                    {this.state.resultadoImpPaisTotal.map(resuImpPaisTotal =>
                                                                        <tr key={resuImpPaisTotal.INDICE}>
                                                                            <td className="table_td_text" colSpan={3}>TOTAL DE LOS {this.state.resultadoImpPais.length} REGISTROS</td>
                                                                            <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuImpPaisTotal.TOTAL_PESONETO, 2, "N")}</td>
                                                                            <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuImpPaisTotal.TOTAL_FOB, 2, "N")}</td>
                                                                            <td className="table_td_right2">{FN_FORMATEAR_NUMERO_VAR_FOB(resuImpPaisTotal.TOTAL_FOB_VAR)}</td>
                                                                        </tr>
                                                                    )}
                                                                </tfoot>
                                                            </table>
                                                        </div>

                                                        <div className="table-responsive" id="resultadoBusqueda5">
                                                            <table className="table table-bordered">
                                                                <thead>
                                                                    <tr key="Orden3">
                                                                        <th scope="col">#</th>
                                                                        <th scope="col">Partida</th>
                                                                        <th scope="col">Descripción</th>
                                                                        <th scope="col">Peso Neto Kg.</th>
                                                                        <th scope="col">Valor FOB USD</th>
                                                                        <th scope="col">VAR % {sAnioFiltro != '' ? (sAnioFiltro + "/" + (Number(sAnioFiltro) - 1)) : ""}</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {this.state.resultadoImpPartidas.map(resuPart =>
                                                                        <tr key={resuPart.INDICE}>
                                                                            <td className="">{resuPart.INDICE}</td>
                                                                            <td className="">{resuPart.PARTIDA}</td>
                                                                            <td className="">{resuPart.DESCRIPCION}</td>
                                                                            <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuPart.PESONETO, 2, "N")}</td>
                                                                            <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuPart.FOB, 2, "N")}</td>
                                                                            <td className="table_td_right">{FN_FORMATEAR_NUMERO_VAR_FOB(resuPart.VALOR_FOB_VAR)}</td>
                                                                        </tr>
                                                                    )}
                                                                </tbody>
                                                                <tfoot>
                                                                    {this.state.resultadoImpPartidaTotal.map(resuImpPartidaTotal =>
                                                                        <tr key={resuImpPartidaTotal.INDICE}>
                                                                            <td className="table_td_text" colSpan={3}>TOTAL DE LOS {this.state.resultadoImpPartidas.length} REGISTROS</td>
                                                                            <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuImpPartidaTotal.TOTAL_PESONETO, 2, "N")}</td>
                                                                            <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuImpPartidaTotal.TOTAL_FOB, 2, "N")}</td>
                                                                            <td className="table_td_right2">{FN_FORMATEAR_NUMERO_VAR_FOB(resuImpPartidaTotal.TOTAL_FOB_VAR)}</td>
                                                                        </tr>
                                                                    )}
                                                                </tfoot>
                                                            </table>
                                                        </div>
                                                    </div>
                                                ) : ('')}
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </form>

                            <table id="tblGeneralEXCEL" className="table table-bordered" style={{ display: 'none' }}>
                                <tbody>
                                    <tr>
                                        <td style={{
                                            padding: '5px',
                                            borderTop: '0px',
                                            borderRight: '0px',
                                            borderBottom: '0px',
                                            borderLeft: '0px'
                                        }}>
                                            <h3>EXPORTACIONES</h3>
                                            <div className="table-responsive" id="resultadoBusqueda2">
                                                <table className="table table-bordered" >
                                                    <thead>
                                                        <tr key="Orden2">
                                                            <th scope="col">#</th>
                                                            <th scope="col">Cod. País</th>
                                                            <th scope="col">Nombre del País</th>
                                                            <th scope="col">Peso Neto Kg.</th>
                                                            <th scope="col">Valor FOB USD</th>
                                                            <th scope="col">VAR % {sAnioFiltro != '' ? (sAnioFiltro + "/" + (Number(sAnioFiltro) - 1)) : ""}</th>
                                                        </tr>

                                                    </thead>
                                                    <tbody>

                                                        {this.state.resultadoPais.map(resuPais =>
                                                            <tr key={resuPais.INDICE}>
                                                                <td className="">{resuPais.INDICE}</td>
                                                                <td className="">{resuPais.CODIGO_PAIS}</td>
                                                                <td className="">{resuPais.DESCRIPCION}</td>
                                                                <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuPais.PESONETO, 2, "N")}</td>
                                                                <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuPais.FOB, 2, "N")}</td>
                                                                <td className="table_td_right">{FN_FORMATEAR_NUMERO_VAR_FOB_EXCEL(resuPais.VALOR_FOB_VAR)}</td>
                                                            </tr>
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>

                                            <div className="table-responsive" id="resultadoBusqueda3">
                                                <table className="table table-bordered">
                                                    <thead>
                                                        <tr key="Orden3">
                                                            <th scope="col">#</th>
                                                            <th scope="col">Partida</th>
                                                            <th scope="col">Descripción</th>
                                                            <th scope="col">Peso Neto Kg.</th>
                                                            <th scope="col">Valor FOB USD</th>
                                                            <th scope="col">VAR % {sAnioFiltro != '' ? (sAnioFiltro + "/" + (Number(sAnioFiltro) - 1)) : ""}</th>
                                                        </tr>
                                                    </thead>
                                                    <tbody>
                                                        {this.state.resultadoPartidas.map(resuPart =>
                                                            <tr key={resuPart.INDICE}>
                                                                <td className="">{resuPart.INDICE}</td>
                                                                <td className="">{resuPart.PARTIDA}</td>
                                                                <td className="">{resuPart.DESCRIPCION}</td>
                                                                <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuPart.PESONETO, 2, "N")}</td>
                                                                <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuPart.FOB, 2, "N")}</td>
                                                                <td className="table_td_right">{FN_FORMATEAR_NUMERO_VAR_FOB_EXCEL(resuPart.VALOR_FOB_VAR)}</td>
                                                            </tr>
                                                        )}
                                                    </tbody>
                                                </table>
                                            </div>

                                            {(this.state.resultadoImpPais.length != 0 || this.state.resultadoImpPartidas.length != 0) ? (
                                                <div>
                                                    <h3>IMPORTACIONES</h3>
                                                    <div className="table-responsive" id="resultadoBusqueda4">
                                                        <table className="table table-bordered">
                                                            <thead>
                                                                <tr key="Orden2">
                                                                    <th scope="col">#</th>
                                                                    <th scope="col">Cod. País</th>
                                                                    <th scope="col">Nombre del País</th>
                                                                    <th scope="col">Peso Neto Kg.</th>
                                                                    <th scope="col">Valor FOB USD</th>
                                                                    <th scope="col">VAR % {sAnioFiltro != '' ? (sAnioFiltro + "/" + (Number(sAnioFiltro) - 1)) : ""}</th>
                                                                </tr>

                                                            </thead>
                                                            <tbody>

                                                                {this.state.resultadoImpPais.map(resuPais =>
                                                                    <tr key={resuPais.INDICE}>
                                                                        <td className="">{resuPais.INDICE}</td>
                                                                        <td className="">{resuPais.CODIGO_PAIS}</td>
                                                                        <td className="">{resuPais.DESCRIPCION}</td>
                                                                        <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuPais.PESONETO, 2, "N")}</td>
                                                                        <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuPais.FOB, 2, "N")}</td>
                                                                        <td className="table_td_right">{FN_FORMATEAR_NUMERO_VAR_FOB_EXCEL(resuPais.VALOR_FOB_VAR)}</td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        </table>
                                                    </div>

                                                    <div className="table-responsive" id="resultadoBusqueda5">
                                                        <table className="table table-bordered">
                                                            <thead>
                                                                <tr key="Orden3">
                                                                    <th scope="col">#</th>
                                                                    <th scope="col">Partida</th>
                                                                    <th scope="col">Descripción</th>
                                                                    <th scope="col">Peso Neto Kg.</th>
                                                                    <th scope="col">Valor FOB USD</th>
                                                                    <th scope="col">VAR % {sAnioFiltro != '' ? (sAnioFiltro + "/" + (Number(sAnioFiltro) - 1)) : ""}</th>
                                                                </tr>
                                                            </thead>
                                                            <tbody>
                                                                {this.state.resultadoImpPartidas.map(resuPart =>
                                                                    <tr key={resuPart.INDICE}>
                                                                        <td className="">{resuPart.INDICE}</td>
                                                                        <td className="">{resuPart.PARTIDA}</td>
                                                                        <td className="">{resuPart.DESCRIPCION}</td>
                                                                        <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuPart.PESONETO, 2, "N")}</td>
                                                                        <td className="table_td_right">{FN_FORMATEAR_NUMERO(resuPart.FOB, 2, "N")}</td>
                                                                        <td className="table_td_right">{FN_FORMATEAR_NUMERO_VAR_FOB_EXCEL(resuPart.VALOR_FOB_VAR)}</td>
                                                                    </tr>
                                                                )}
                                                            </tbody>
                                                        </table>
                                                    </div>
                                                </div>
                                            ) : ('')}
                                        </td>
                                    </tr>
                                </tbody>
                            </table>

                            {/*VERSION1 <form>
                           
                            <div className="centered-form-row" >  VERSION1*/}
                            {/* <div className="col-sm-4"> 
                           
                                    <input name="FEE_descripcionEmpresa" className="form-control" id="FEE_descripcionEmpresa" placeholder="Ingrese Empresa" />
                                </div> */}

                            {/* <div className="col-sm-2">
                                    <button type="button" className="btn btn-danger" id="FEE_consultar" onClick={() => this.fnConsultarFiltros(1, "C")} ><i className="fas fa-search"></i> Consultar</button>
                                </div> */}
                            {/*VERSION1 <div className="form-group text-center">
                                    <button type="button" className="btn btn-danger" id="FPB_consultar" onClick={() => this.fnConsultarFiltros1(1, "C")} ><i className="fas fa-search"></i> Consultar</button>
                                </div>  VERSION1*/}

                            {/* <div className="col-sm-4">
                                  <div className="custom-control custom-checkbox">
                                     <input name="FEE_palabraExacta" id="FEE_palabraExacta" type="checkbox" className="custom-control-input" />
                                     <label className="custom-control-label" htmlFor="FEE_palabraExacta">Palabra exacta</label>
                                     <input defaultValue="1" id="FPB_paginacion" />
                                  </div>
                                </div>  */}
                            {/*VERSION1 <input defaultValue="1" id="FPB_paginacion" />
                            </div>

                                <hr />
                                <div className="row">
                                    <div className="row col-sm-6">
                                    &nbsp; &nbsp; &nbsp; &nbsp;<h3>Resultados de la búsqueda: </h3><p className="float-sm-right">&nbsp;&nbsp;(Se encontraron {sTotalRegistros} registro/s)</p>
                                    </div>
                                    <div hidden={this.state.Oculto} className="row col-sm-6">
                                    &nbsp;&nbsp;&nbsp;&nbsp;<h3 style={{  padding: '4px', color:'Black', fontWeight: 'bold', fontSize: '15px', fontFamily:'Helvetica' }}>Filtro Empresa : </h3><p className="float-sm-right">&nbsp;&nbsp;"{sRazonSocial}"</p>
                                    </div>
                                </div>

                                <hr />

                                <div className="table-responsive" id="resultadoBusqueda" hidden={this.state.Ocultar}>
                                <table className="table table-bordered">
                                        <thead>
                                                <tr key="">
                                                    <th scope="col">#</th>
                                                    <th scope="col">RUC</th>
                                                    <th scope="col">RAZON SOCIAL</th>
                                                    <th scope="col">&nbsp;</th>
                                                    <th scope="col">&nbsp;</th>
                                                </tr>
                                        </thead>
                                        <tbody>

                                            {this.state.resultado.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    <td className="">{resu.INDICE}</td>                 
                                                    <td> <Link to={{ pathname: "/detEmpresaExpPorEmp", search: this.fnDevolverSearch1(`${resu.RUC}`,`${resu.RAZONSOCIAL}`,`${sRazonSocial}`,`${sPalabraExacta}`) }}  >{resu.RUC}</Link></td>
                                                    <td className="">{resu.RAZONSOCIAL}</td>
                                                    <td> <Link to={{ pathname: "/detExploracionEmpPart", search: this.fnDevolverSearch1(`${resu.RUC}`,`${resu.RAZONSOCIAL}`,`${sRazonSocial}`,`${sPalabraExacta}`) }}  >{resu.PARTIDA}</Link></td>
                                                    <td> <Link to={{ pathname: "/detExploracionEmpPais", search: this.fnDevolverSearch1(`${resu.RUC}`,`${resu.RAZONSOCIAL}`,`${sRazonSocial}`,`${sPalabraExacta}`) }}  >{resu.PAIS}</Link></td>                                                      
                                                </tr>
                                            )}  VERSION1*/}

                            {/* {this.state.resultadototales.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    <td className={(resu.TIPOREGISTRO == "SU" || resu.TIPOREGISTRO == "SE") ? "" : "table_td_text"}>{resu.SECTOR}</td>
                                                    <td>&nbsp;</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ANTERIOR, 2, "N")}</td>
                                                    <td>&nbsp;</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_ACTUAL, 2, "N")}</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resu.TOTAL_FOB_VAR, 2, "S")}</td>
                                                </tr>
                                            )} */}

                            {/*VERSION1 </tbody>
                                        <tfoot>
                                            {this.state.resultadototales.map(resutotal =>
                                                <tr key={resutotal.INDICE}><td colspan="6" key={resutotal.INDICE}>
                                                    <b>TOTAL REGISTROS  :  {FN_FORMATEAR_NUMERO(resutotal.TOTAL_REGISTROS, 0, "N")}  </b>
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

                            </form>  VERSION1*/}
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
















