import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, dataURL, FN_UPDATE_OBJ_PARAM, FN_DEVOLVER_OBJ_PARAM, FN_DEVOLVER_PATH_PARAM, FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, MENSAJE_SIN_RESULTADOS, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_MES_IMP_F, ACTUALIZADO_AL_ANIO, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, API_URL, SEPARADOR, FN_FORMATEAR_NUMERO, MOSTRAR_REGISTROS, MOSTRAR_REGISTROS_DEF, NP1ESTILOS, NADM1ESTILOS, FN_GENERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03, FN_FORMATEAR_NUMERO_VAR_FOB, FICHAEMPESTILO } from '../../Constantes';
import Filtro from '../Filtros/FiltroImpRankingEmp';
import TabImpoEmpresa from '../Tabs/TabImpoEmpresa';
import TituloData from '../Comunes/TituloData';
import ParamsData from '../Comunes/Params';
import HeaderReportesB from '../Comunes/HeaderReportesB';
import FooterSesion from '../Comunes/FooterSesion';
import MenuLateral from '../Comunes/MenuLateral';
import { BrowserRouter as Router, Link } from "react-router-dom";
import $ from "jquery";
import { json2excel } from '../../utils/json2excel';
//Google Analytics 
import ReactGA from 'react-ga';
import Modal from "react-awesome-modal";

//Google Analytics
var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
//ReactGA.initialize('UA-8757140-5');
// ReactGA.initialize(CodigoGoogleAnalytics);
// ReactGA.pageview(window.location.pathname);

export default class DetalleImpRankingEmp extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            Lista: []
            , ListaParcial: []
            , resultado: []
            , resultadoTotales: []
            , resultadoPartidas: []
            , MostrarRegistros: []
            , ValorOpcion: ""
            , col3: "Empresa▲"
            , col5: "Valor FOB USD▼"
            , dRegresar: "Regresar a Balanza Comercial >>>"
            , option: 'AGPais'
            , Ocultar: "true"
            , Ocultarb: "true"
            , dFOB: ""
            , dPESONETO: ""
            , dContribucion_PesoNeto: ""
            , dContribucion_ValorFOB: ""
            , dAMPesoNeto: ""
            , dAMValorFOB: ""
            , dTOTALPesoNeto: ""
            , dTOTALValorFOB: ""
            , dRegistrosMostrados: 0
            , dMesInicial: ""
            , dMesFin: ""
            , dAnio: ""
            , dCodigoPais: ""
            , dPais: ""
            , dCodigoUbigeo: ""
            , dUbigeo: ""
            , dDatoFiltro: ""
            , dTipoDatoFiltro: ""
            , ExisteValores: 0
            , valoresURL: [{
                CodigoPaisURL: ""
                , PaisURL: ""
                , CodigoBloqueURL: ""
                , CodigoPartidaURL: ""
                , PartidaURL: ""
                , CodigoSectorURL: ""
                , AnioURL: ""
                , MesInicialURL: ""
                , MesFinURL: ""
                , IndicadorURL: ""
                , CodigoDepartamento: ""
            }]
            , msgGeneralReporte: ''
            , empresaSeleccionadaTarjetaEmpresarial: null
            , paramsUrl: {}
        }
        // this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnExportaDatos = this.fnExportaDatos.bind(this);
        this.fnDevolverSearch = this.fnDevolverSearch.bind(this);
        this.fnChangeControl = this.fnChangeControl.bind(this);
        this.fnChangeControlInput = this.fnChangeControlInput.bind(this);


    }


    componentDidMount() {
        this.setState({
            MostrarRegistros: MOSTRAR_REGISTROS
            , ValorOpcion: MOSTRAR_REGISTROS_DEF
        });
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
            var vCODIGO_PAGINA = "IMP_RAN_POR_EMPRESA";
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

            setTimeout(function () {
                /* Ponga todo su código aquí, que desea ejecutar después de un tiempo de retraso. */
                /* alert("La alerta se muestra después de 5 segundos de retraso.") */
            }, 5000);

            fnRegistrarAuditoriaGlobal(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);

            var vURL = decodeURIComponent(this.props.location.search.substring(1));
            let dataPage = FN_DEVOLVER_OBJ_PARAM(vURL);
            // debugger
            var paramsUrl = {
                filtro_anio: (dataPage.pAnio == "" || dataPage.pAnio == undefined) ? ACTUALIZADO_AL_ANIO : dataPage.pAnio
                , filtro_periodo: (dataPage.pPeriodoMes == "" || dataPage.pPeriodoMes == undefined) ? "00" : dataPage.pPeriodoMes
                , filtro_anioinicio: dataPage.pAnioInicioFiltro
                , filtro_mesinicio: (dataPage.pMesInicioFiltro == undefined || dataPage.pMesInicioFiltro == "") ? "01" : dataPage.pMesInicioFiltro
                , filtro_aniofin: dataPage.pAnioFinFiltro
                , filtro_mesfin: (dataPage.pMesFinFiltro == undefined || dataPage.pMesFinFiltro == "") ? ACTUALIZADO_AL_MES_IMP_F : dataPage.pMesFinFiltro
                , filtro_sector: dataPage.pSector
                , filtro_sectorcompleto: dataPage.pSectorDescripcion

                , filtro_sector_promperu: dataPage.pSectorPromperu == undefined ? "" : dataPage.pSectorPromperu
                , filtro_sector_promperu_completo: dataPage.pSectorPromperuDescripcion == undefined ? "" : dataPage.pSectorPromperuDescripcion
                , filtro_grupo: dataPage.pGrupo == undefined ? "" : dataPage.pGrupo
                , filtro_grupo_descripcion: dataPage.pGrupoDescripcion == undefined ? "" : dataPage.pGrupoDescripcion
                , filtro_partida: dataPage.pPartidaFiltro
                , filtro_partidadescripcion: dataPage.pPartidaDescripcionFiltro
                , filtro_ruc: (dataPage.pRucFiltro == "" || dataPage.pRucFiltro == undefined) ? "" : dataPage.pRucFiltro
                , filtro_rucdescripcion: (dataPage.pRucDescripcionFiltro == "" || dataPage.pRucDescripcionFiltro == undefined) ? "" : dataPage.pRucDescripcionFiltro

                , filtro_bloque: dataPage.pBloque
                , filtro_bloque_descripcion: dataPage.pBloqueDescripcion
                , filtro_fob: dataPage.pFob == undefined ? "" : dataPage.pFob
                , filtro_pais: dataPage.pPaisFiltro == undefined ? "" : dataPage.pPaisFiltro
                , filtro_pais_descripcion: dataPage.pPaisDescripcionFiltro == undefined ? "" : dataPage.pPaisDescripcionFiltro
                , filtro_tamanio: (dataPage.pTamanioEmpresa == "" || dataPage.pTamanioEmpresa == undefined) ? "00" : dataPage.pTamanioEmpresa
                , filtro_tamanio_descripcion: (dataPage.pTamanioEmpresaDescripcion == "" || dataPage.pTamanioEmpresaDescripcion == undefined) ? "" : dataPage.pTamanioEmpresaDescripcion
                , filtro_ubigeo: dataPage.pUbigeo == undefined ? "" : dataPage.pUbigeo
                , filtro_ubigeodescripcion: dataPage.pUbigeoDescripcion == undefined ? "" : dataPage.pUbigeoDescripcion
                , filtro_opcion: dataPage.pOpcionFiltro == undefined ? "" : dataPage.pOpcionFiltro
                , filtro_opcion_data: dataPage.pOpcionFiltroData
                , filtro_page_nivel: dataPage.pPageNivel == undefined ? 0 : dataPage.pPageNivel
                , filtro_page_path: (dataPage.pPagePath == undefined || dataPage.pPagePath == "") ? "detImpRankingEmp" : FN_DEVOLVER_PATH_PARAM(dataPage.pPagePath, "detImpRankingEmp", dataPage.pPageNivel, dataPage.pPageDireccion)
                , filtro_page_direccion: dataPage.pPageDireccion
                , flag_partida: (dataPage.pFlagPartida == undefined) ? false : dataPage.pFlagPartida
                , flag_empresa: (dataPage.pFlagEmpresa == undefined) ? false : dataPage.pFlagEmpresa
                , filtro_departamento_fiscal: (dataPage.pDepartamentoFiscal == undefined) ? "00" : dataPage.pDepartamentoFiscal
                , filtro_departamento_fiscal_descripcion: (dataPage.pDepartamentoFiscalDescripcion == undefined) ? "" : dataPage.pDepartamentoFiscalDescripcion
            }
            this.setState({
                paramsUrl, audit
            }, async () => {
                if (vURL)
                    this.fnConsultarFiltros("1", "F", 'init');
            });

            // var vIndicador = this.state.valoresURL[0].IndicadorURL;
            // if (vIndicador == "DetImpRanEmp") {
            //     this.fnConsultarFiltros(1, "J");
            // }
            // else if (vIndicador == "DetImpEvoPais") {
            //     this.fnConsultarFiltros("1", "P");
            // }
            // else if (vIndicador == "DetImpEvoPart") {
            //     this.fnConsultarFiltros(1, "Q");
            // }
            // else {
            //     // this.fnConsultarFiltros("1", "I");
            // }
            // this.fnObtenerParametroMsgGeneralReporte();
        }

        const Script08 = document.createElement("script");
        Script08.src = "js/utils.js";
        Script08.async = true;
        document.body.appendChild(Script08);

    }

    fnChangeAnioInicio = (e) => {

        this.setState({ AnioInicial: e });
    }

    fnChangeAnioFin = (e) => {
        this.setState({
            AnioFinal: e
        });
    }

    fnDevolverSearch(pAnio, pMesInicial, pMesFinal) {
        var vSeparador = SEPARADOR;
        var vTrama = "";
        vTrama = vTrama +
            pAnio + vSeparador +
            pMesInicial + vSeparador +
            pMesFinal;

        return encodeURIComponent(vTrama);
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

    fnConsultarFiltros = (pPaginacion, tipo, params) => {
        if (params != 'init')
            fnRegistrarAuditoriaConsulta(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_BUSCAR, this.state.paramsUrl);

        this.state.Lista = [];
        this.state.ListaParcial = [];

        const url = `${API_URL}Importaciones/ImportacionRankingEmpresaListar`;

        var vCodigoPais = this.state.paramsUrl.filtro_pais;
        var vCodigoPartida = this.state.paramsUrl.filtro_partida;
        var vAnioInicial = this.state.paramsUrl.filtro_anio;
        var vMesInicial = this.state.paramsUrl.filtro_mesinicio;
        var vMesFinal = this.state.paramsUrl.filtro_mesfin;
        var vValorFOB = this.state.paramsUrl.filtro_fob;
        var vCodigoGrupo = this.state.paramsUrl.filtro_grupo;
        var vCodigoSector = this.state.paramsUrl.filtro_sector;
        var vCodigoSectorPP = this.state.paramsUrl.filtro_sector_promperu;
        var vCodigoDepartamento = this.state.paramsUrl.filtro_departamento_fiscal;
        var vExportacionExcel = "N";



        vCodigoPais = vCodigoPais == "" ? "00" : vCodigoPais;
        vCodigoPartida = vCodigoPartida == "" ? "00" : vCodigoPartida;
        vAnioInicial = vAnioInicial == "" ? "00" : vAnioInicial;
        vMesInicial = vMesInicial == "" ? "00" : vMesInicial;
        vMesFinal = vMesFinal == "" ? "00" : vMesFinal;
        vValorFOB = vValorFOB == "" ? "00" : vValorFOB;
        vCodigoGrupo = vCodigoGrupo == "" ? "00" : vCodigoGrupo;
        vCodigoSector = vCodigoSector == "" ? "00" : vCodigoSector;
        vCodigoSectorPP = vCodigoSectorPP == "" ? "00" : vCodigoSectorPP;
        vCodigoDepartamento = vCodigoDepartamento == "" ? "00" : vCodigoDepartamento;



        if (tipo == "C") {
            this.setState({ ValorOpcion: MOSTRAR_REGISTROS_DEF });
            // vCodigoPais = document.getElementById("FIL_Pais").value;
            // vCodigoPartida = document.getElementById("FIL_codigoPartida").value;
            // vValorFOB = document.getElementById("FIL_valorFOB").value;
            // vAnioInicial = document.getElementById("FIL_anioinicio").value;
            // vMesInicial = document.getElementById("FIL_mesinicio").value;
            // vMesFinal = document.getElementById("FIL_mesfin").value;
            // vCodigoGrupo = document.getElementById("FIL_grupo").value;
            // vCodigoSector = document.getElementById("FIL_sector").value;
            // vCodigoSectorPP = document.getElementById("FIL_sectorPP").value;
            // vCodigoDepartamento = document.getElementById("FIL_valorDEP").value;
        }

        // if (tipo == "J") {
        //     this.setState({ ValorOpcion: MOSTRAR_REGISTROS_DEF });
        //     vCodigoPais = this.state.valoresURL[0].CodigoPaisURL;
        //     vCodigoPartida = this.state.valoresURL[0].CodigoPartidaURL;
        //     vValorFOB = document.getElementById("FIL_valorFOB").value;
        //     vAnioInicial = this.state.valoresURL[0].AnioURL;
        //     vMesInicial = this.state.valoresURL[0].MesInicialURL;
        //     vMesFinal = this.state.valoresURL[0].MesFinURL;
        //     vCodigoGrupo = document.getElementById("FIL_grupo").value;
        //     vCodigoSector = this.state.valoresURL[0].CodigoSectorURL;
        //     vCodigoSectorPP = document.getElementById("FIL_sectorPP").value;
        //     vCodigoDepartamento = this.state.valoresURL[0].CodigoDepartamento;
        // }

        // if (tipo == "P") {
        //     this.setState({ ValorOpcion: MOSTRAR_REGISTROS_DEF });
        //     vCodigoPais = this.state.valoresURL[0].CodigoPaisURL;
        //     vCodigoPartida = document.getElementById("FIL_codigoPartida").value;
        //     vValorFOB = document.getElementById("FIL_valorFOB").value;
        //     vAnioInicial = this.state.valoresURL[0].AnioURL;
        //     vMesInicial = this.state.valoresURL[0].MesInicialURL;
        //     vMesFinal = this.state.valoresURL[0].MesFinURL;
        //     vCodigoGrupo = document.getElementById("FIL_grupo").value;
        //     vCodigoSector = document.getElementById("FIL_sector").value;
        //     vCodigoSectorPP = document.getElementById("FIL_sectorPP").value;
        //     vCodigoDepartamento = document.getElementById("FIL_valorDEP").value;
        // }

        // if (tipo == "Q") {
        //     this.setState({ ValorOpcion: MOSTRAR_REGISTROS_DEF });
        //     vCodigoPais = this.state.valoresURL[0].CodigoPaisURL;
        //     vCodigoPartida = this.state.valoresURL[0].CodigoPartidaURL;
        //     vValorFOB = document.getElementById("FIL_valorFOB").value;
        //     vAnioInicial = this.state.valoresURL[0].AnioURL;
        //     vMesInicial = this.state.valoresURL[0].MesInicialURL;
        //     vMesFinal = this.state.valoresURL[0].MesFinURL;
        //     vCodigoGrupo = document.getElementById("FIL_grupo").value;
        //     vCodigoSector = document.getElementById("FIL_sector").value;
        //     vCodigoSectorPP = document.getElementById("FIL_sectorPP").value;
        //     vCodigoDepartamento = document.getElementById("FIL_valorDEP").value;
        // }


        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                CodigoPaisConsulta: vCodigoPais,
                Partida: vCodigoPartida,
                Anio1Consulta: vAnioInicial,
                Mes1Consulta: vMesInicial,
                Mes2Consulta: vMesFinal,
                ValorFOB: vValorFOB,
                CodigoGrupo: vCodigoGrupo,
                CodigoSector: vCodigoSector,
                CodigoSectorPromperu: vCodigoSectorPP,
                ExportacionExcel: vExportacionExcel,
                UbigeoCodigoDepartamento: vCodigoDepartamento
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {
                this.setState({
                    resultado: datos.data.vResult
                    , resultadoTotales: datos.data.vResultTotales
                });

                this.setState({ dAnio: vAnioInicial });
                this.setState({ dMesInicial: vMesInicial });
                this.setState({ dMesFin: vMesFinal });

                var vContribucion_PesoNeto = "";
                var vContribucion_ValorFOB = "";
                var vAMPesoNeto = "";
                var vAMValorFOB = "";
                var vTOTALPesoNeto = "";
                var vTOTALValorFOB = "";
                let vContribucion_ValorFOBVAR = "";
                let vAMValorFOBVAR = "";
                let vTOTALValorFOBVAR = "";

                if (this.state.resultado.length > 0) {
                    vContribucion_PesoNeto = this.state.resultadoTotales[0].CONTRIBUCION_PESONETO;
                    vContribucion_ValorFOB = this.state.resultadoTotales[0].CONTRIBUCION_FOB;
                    vAMPesoNeto = this.state.resultadoTotales[0].TOTAL_PESONETO_AM;
                    vAMValorFOB = this.state.resultadoTotales[0].TOTAL_FOB_AM;
                    vTOTALPesoNeto = this.state.resultadoTotales[0].TOTAL_PESONETO;
                    vTOTALValorFOB = this.state.resultadoTotales[0].TOTAL_FOB;
                    vAMValorFOBVAR = this.state.resultadoTotales[0].TOTAL_FOB_VAR_AM;
                    vContribucion_ValorFOBVAR = this.state.resultadoTotales[0].CONTRIBUCION_FOB_VAR;
                    vTOTALValorFOBVAR = this.state.resultadoTotales[0].TOTAL_FOB_VAR;

                    this.setState({ dContribucion_PesoNeto: vContribucion_PesoNeto });
                    this.setState({ dContribucion_ValorFOB: vContribucion_ValorFOB });
                    this.setState({ dAMPesoNeto: vAMPesoNeto });
                    this.setState({ dAMValorFOB: vAMValorFOB });
                    this.setState({ dTOTALPesoNeto: vTOTALPesoNeto });
                    this.setState({ dTOTALValorFOB: vTOTALValorFOB });
                    this.setState({ dAMValorFOBVAR: vAMValorFOBVAR });
                    this.setState({ dContribucion_ValorFOBVAR: vContribucion_ValorFOBVAR });
                    this.setState({ dTOTALValorFOBVAR: vTOTALValorFOBVAR });

                    this.setState({ Ocultar: "" });

                    var vFOB = 0;
                    var vPESONETO = 0;
                    var vTOTALREGISTROS = 0;
                    let vValorFob = 0;

                    if (this.state.resultadoTotales[0].TOTAL_REGISTROS > parseInt(this.state.ValorOpcion))
                        vTOTALREGISTROS = parseInt(this.state.ValorOpcion);
                    else
                        vTOTALREGISTROS = this.state.resultadoTotales[0].TOTAL_REGISTROS;

                    this.setState({ dRegistrosMostrados: vTOTALREGISTROS });

                    for (let i = 0; i < vTOTALREGISTROS; i++) {
                        var sRes = this.state.resultado[i];
                        vPESONETO = parseFloat(vPESONETO) + this.state.resultado[i].PESONETO;
                        vFOB = parseFloat(vFOB) + this.state.resultado[i].FOB;
                        vValorFob = parseFloat(vValorFob) + this.state.resultado[i].VALOR_FOB_VAR;
                        this.state.ListaParcial.push(sRes);
                    }

                    this.state.resultadoTotales[0].TOTALXP_PESONETO = vPESONETO;
                    this.state.resultadoTotales[0].TOTALXP_FOB = vFOB;
                    this.setState({ Lista: this.state.ListaParcial });
                }
                else {
                    this.setState({ Ocultar: "true" });
                    alert(MENSAJE_SIN_RESULTADOS);//this.state.msgGeneralReporte);
                }

                spinner.setAttribute('hidden', '');
            })
            .catch(function (error) {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });
    }


    fnMostrarRegistros = (e) => {

        this.setState({
            ValorOpcion: e.target.value
        })

        var sCantidadRegistros = parseInt(document.getElementById("FEE_NumeroRegistros").value);
        var sTotalRegistros = this.state.resultadoTotales[0].TOTAL_REGISTROS;

        this.state.Lista = [];
        this.state.ListaParcial = [];

        var vFOB = 0;
        var vPESONETO = 0;
        let vValorFob = 0;

        if (sCantidadRegistros > sTotalRegistros) {
            this.setState({ dRegistrosMostrados: sTotalRegistros });

            for (let i = 0; i < sTotalRegistros; i++) {
                var sRes = this.state.resultado[i];
                vPESONETO = parseFloat(vPESONETO) + this.state.resultado[i].PESONETO;
                vFOB = parseFloat(vFOB) + this.state.resultado[i].FOB;
                vValorFob = parseFloat(vValorFob) + this.state.resultado[i].VALOR_FOB_VAR;
                this.state.ListaParcial.push(sRes);
            }
        }

        if (sCantidadRegistros < sTotalRegistros) {
            this.setState({ dRegistrosMostrados: sCantidadRegistros });

            for (let i = 0; i < sCantidadRegistros; i++) {
                var sRes = this.state.resultado[i];
                vPESONETO = parseFloat(vPESONETO) + this.state.resultado[i].PESONETO;
                vFOB = parseFloat(vFOB) + this.state.resultado[i].FOB;
                vValorFob = parseFloat(vValorFob) + this.state.resultado[i].VALOR_FOB_VAR;
                this.state.ListaParcial.push(sRes);
            }
        }
        this.state.resultadoTotales[0].TOTALXP_PESONETO = vPESONETO;
        this.state.resultadoTotales[0].TOTALXP_FOB = vFOB;
        this.setState({ Lista: this.state.ListaParcial });
    }
    fnCalcularToTalXPFobVar() {

        let sCantidadRegistros = parseInt(document.getElementById("FEE_NumeroRegistros").value);
        let sumaVarFobAnio = 0;
        let sumaVarFobAnioAnt = 0;
        //console.log(this.state.resultado.slice(0,sCantidadRegistros));

        this.state.resultado.slice(0, sCantidadRegistros).forEach(x => {
            sumaVarFobAnio += x.FOB;
            if (x.VALOR_FOB_VAR != 9999.99) {
                let fob = Number(x.FOB.toFixed(2));
                let valorFobVar = Number(x.VALOR_FOB_VAR) == -100 ? 100.1 : Number(x.VALOR_FOB_VAR.toFixed(2));
                let fobVarAnt = Number((fob * 100) / (valorFobVar + 100));
                sumaVarFobAnioAnt = sumaVarFobAnioAnt + fobVarAnt;
            }
        });
        let result = ((sumaVarFobAnio / sumaVarFobAnioAnt - 1) * 100).toFixed(2);
        this.state.resultadoTotales[0].TOTALXP_FOB_VAR = !isFinite(result) ? 9999.99 : result;
    }

    sortBy3(e) {
        var Col = this.state.col3;
        var longCol = Col.length;
        var orden = Col.substr(-1, longCol)
        var sResultado = "";
        if (orden == "▲") {
            this.state.col3 = Col.substr(0, longCol - 1) + "▼";
            sResultado = this.state.Lista.sort(this.sortDesc(e))
        }

        if (orden == "▼") {
            this.state.col3 = Col.substr(0, longCol - 1) + "▲";
            sResultado = this.state.Lista.sort(this.sortAsc(e))
        }
        this.setState({ Lista: sResultado });
    }


    sortBy5(e) {
        var Col = this.state.col5;
        var longCol = Col.length;
        var orden = Col.substr(-1, longCol)
        var sResultado = "";
        if (orden == "▲") {
            this.state.col5 = Col.substr(0, longCol - 1) + "▼";
            sResultado = this.state.Lista.sort(this.sortDesc(e))
        }

        if (orden == "▼") {
            this.state.col5 = Col.substr(0, longCol - 1) + "▲";
            sResultado = this.state.Lista.sort(this.sortAsc(e))
        }
        this.setState({ Lista: sResultado });
    }


    sortDesc(key) {
        return function (a, b) {
            if (a[key] < b[key])
                return 1;

            if (a[key] > b[key])
                return -1;

            return 0;
        };
    }


    sortAsc(key) {
        return function (a, b) {
            if (a[key] < b[key])
                return -1;

            if (a[key] > b[key])
                return 1;

            return 0;
        };
    }


    fnExportaDatos = () => {

        fnRegistrarAuditoriaGlobal(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_EXPORTAR_A_EXCEL);
        const url = `${API_URL}Importaciones/ImportacionRankingEmpresaListarExcel`;

        // var vCodigoPais = document.getElementById("FIL_Pais").value;
        // var vCodigoPartida = document.getElementById("FIL_codigoPartida").value;
        // var vValorFOB = document.getElementById("FIL_valorFOB").value;
        // var vAnioInicial = document.getElementById("FIL_anioinicio").value;
        // var vMesInicial = document.getElementById("FIL_mesinicio").value;
        // var vMesFinal = document.getElementById("FIL_mesfin").value;
        // var vCodigoGrupo = document.getElementById("FIL_grupo").value;
        // var vCodigoSector = document.getElementById("FIL_sector").value;
        // var vCodigoSectorPP = document.getElementById("FIL_sectorPP").value;

        var vCodigoPais = this.state.paramsUrl.filtro_pais;
        var vCodigoPartida = this.state.paramsUrl.filtro_partida;
        var vAnioInicial = this.state.paramsUrl.filtro_anio;
        var vMesInicial = this.state.paramsUrl.filtro_mesinicio;
        var vMesFinal = this.state.paramsUrl.filtro_mesfin;
        var vValorFOB = this.state.paramsUrl.filtro_fob;
        var vCodigoGrupo = this.state.paramsUrl.filtro_grupo;
        var vCodigoSector = this.state.paramsUrl.filtro_sector;
        var vCodigoSectorPP = this.state.paramsUrl.filtro_sector_promperu;
        var vCodigoDepartamento = this.state.paramsUrl.filtro_departamento_fiscal;



        vCodigoPais = vCodigoPais == "" ? "00" : vCodigoPais;
        vCodigoPartida = vCodigoPartida == "" ? "00" : vCodigoPartida;
        vAnioInicial = vAnioInicial == "" ? "00" : vAnioInicial;
        vMesInicial = vMesInicial == "" ? "00" : vMesInicial;
        vMesFinal = vMesFinal == "" ? "00" : vMesFinal;
        vValorFOB = vValorFOB == "" ? "00" : vValorFOB;
        vCodigoGrupo = vCodigoGrupo == "" ? "00" : vCodigoGrupo;
        vCodigoSector = vCodigoSector == "" ? "00" : vCodigoSector;
        vCodigoSectorPP = vCodigoSectorPP == "" ? "00" : vCodigoSectorPP;
        vCodigoDepartamento = vCodigoDepartamento == "" ? "00" : vCodigoDepartamento;

        var vExportacionExcel = "S";

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                CodigoPaisConsulta: vCodigoPais,
                Partida: vCodigoPartida,
                Anio1Consulta: vAnioInicial,
                Mes1Consulta: vMesInicial,
                Mes2Consulta: vMesFinal,
                ValorFOB: vValorFOB,
                CodigoGrupo: vCodigoGrupo,
                CodigoSector: vCodigoSector,
                CodigoSectorPromperu: vCodigoSectorPP,
                ExportacionExcel: vExportacionExcel,
                UbigeoCodigoDepartamento: vCodigoDepartamento
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {

                let data = datos.data.vResult;

                try {
                    json2excel({
                        data,
                        name: 'ReporteImpRankEmpresa',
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

    fnCambiarOpcion = (e) => {
        this.setState({
            option: e.target.value
        })

        if (e.target.value == "AGPais") {
            // window.location.href = '/detImpRankingEmp';
            this.props.history.push('detImpRankingEmp', { search: '' });
        }

        if (e.target.value == "AGBloque") {
            // window.location.href = '/detImpRankingEmpAgrupadoBloque';
            this.props.history.push('detImpRankingEmpAgrupadoBloque', { search: '' });
        }

        if (e.target.value == "AGContinente") {
            // window.location.href = '/detImpRankingEmpAgrupadoContinente';
            this.props.history.push('detImpRankingEmpAgrupadoContinente', { search: '' });
        }
    }

    // fnObtenerParametroMsgGeneralReporte() {
    //     const url = `${API_URL}Comunes/ObtenerParametroMensajeGeneralReporte`;

    //     axios.post(url
    //         , { headers: { 'Accept': 'application/json' } })
    //         .then((data) => {
    //             console.log(data);
    //             this.setState({ msgGeneralReporte: data.data.vResult.VALOR });
    //         })
    //         .catch(function (error) {
    //             console.log(error);
    //             alert('Error de comunicación');
    //         });
    // }

    fnCalcularToTalXPFobVar() {
        let sCantidadRegistros = parseInt(document.getElementById("FEE_NumeroRegistros").value);
        let sumaVarFobAnio = 0;
        let sumaVarFobAnioAnt = 0;
        this.state.resultado.slice(0, sCantidadRegistros).forEach(x => {
            sumaVarFobAnio += x.FOB;
            if (x.VALOR_FOB_VAR != 9999.99) {
                let fob = Number(x.FOB.toFixed(2));
                let valorFobVar = Number(x.VALOR_FOB_VAR) == -100 ? 100.1 : Number(x.VALOR_FOB_VAR.toFixed(2));
                let fobVarAnt = Number((fob * 100) / (valorFobVar + 100));
                sumaVarFobAnioAnt = sumaVarFobAnioAnt + fobVarAnt;
            }
        });
        let result = ((sumaVarFobAnio / sumaVarFobAnioAnt - 1) * 100).toFixed(2);
        this.state.resultadoTotales[0].TOTALXP_FOB_VAR = !isFinite(result) ? 9999.99 : result;
    }

    fnDevolverSearchPais(pRuc) {

        var vAnio = document.getElementById("FIL_anioinicio").value;
        var vMesInicial = document.getElementById("FIL_mesinicio").value;
        var vMesFinal = document.getElementById("FIL_mesfin").value;
        var vSeparador = SEPARADOR;
        var vTrama = "";
        vTrama = pRuc + vSeparador + vAnio + vSeparador + vMesInicial + vSeparador + vMesFinal;

        return encodeURIComponent(vTrama);
    }

    fnDevolverSearchPaisExportacion(pCodigoPais, pRuc, pPais, pRazonSocialFiltro, pPalabraExactaFiltro) {

        var vURL = decodeURIComponent(this.props.location.search.substring(1));

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisFiltro, pCodigoPais);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisDescripcionFiltro, pPais);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucFiltro, pRuc);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucDescripcionFiltro, pRazonSocialFiltro);



        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnio, this.state.paramsUrl.filtro_anio);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesInicioFiltro, this.state.paramsUrl.filtro_mesinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesFinFiltro, this.state.paramsUrl.filtro_mesfin);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iGrupo, this.state.paramsUrl.filtro_grupo);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iSector, this.state.paramsUrl.filtro_sector);
        // vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisFiltro, this.state.paramsUrl.filtro_pais);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaFiltro, this.state.paramsUrl.filtro_partida);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaDescripcionFiltro, this.state.paramsUrl.filtro_partidadescripcion);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iDepartamentoFiscal, this.state.paramsUrl.filtro_departamento_fiscal);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iDepartamentoFiscalDescripcion, this.state.paramsUrl.filtro_departamento_fiscal_descripcion);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageNivel, parseInt(this.state.paramsUrl.filtro_page_nivel, 0) + 1);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPagePath, this.state.paramsUrl.filtro_page_path);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageDireccion, dataURL.DIRECCION_SIGUIENTE);
        return encodeURIComponent(vURL);


        // var vAnio = document.getElementById("FIL_anioinicio").value;
        // var vMesInicial = document.getElementById("FIL_mesinicio").value;
        // var vMesFin = document.getElementById("FIL_mesfin").value;
        // let urlPag = '/expExploracionPorEmpresas';

        // var vSeparador = SEPARADOR;
        // var vTrama = "";
        // vTrama = vTrama +
        //     pCodigoPais + vSeparador +
        //     pRuc + vSeparador +
        //     pPais + vSeparador +
        //     pRazonSocialFiltro + vSeparador +
        //     pPalabraExactaFiltro + vSeparador +
        //     vAnio + vSeparador +
        //     vMesInicial + vSeparador +
        //     vMesFin + vSeparador +
        //     urlPag;

        // return encodeURIComponent(vTrama);
    }

    fnDevolverSearchPartidaExportacion(pPartida, pPartidaDescripcion, pRuc, pRazonSocialFiltro, pPalabraExactaFiltro) {
        var vURL = decodeURIComponent(this.props.location.search.substring(1));

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisFiltro, this.state.paramsUrl.filtro_pais);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisDescripcionFiltro, this.state.paramsUrl.filtro_pais_descripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucFiltro, pRuc);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iRucDescripcionFiltro, pRazonSocialFiltro);



        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnio, this.state.paramsUrl.filtro_anio);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesInicioFiltro, this.state.paramsUrl.filtro_mesinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesFinFiltro, this.state.paramsUrl.filtro_mesfin);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iGrupo, this.state.paramsUrl.filtro_grupo);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iSector, this.state.paramsUrl.filtro_sector);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaFiltro, pPartida);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaDescripcionFiltro, pPartidaDescripcion);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iDepartamentoFiscal, this.state.paramsUrl.filtro_departamento_fiscal);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iDepartamentoFiscalDescripcion, this.state.paramsUrl.filtro_departamento_fiscal_descripcion);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageNivel, parseInt(this.state.paramsUrl.filtro_page_nivel, 0) + 1);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPagePath, this.state.paramsUrl.filtro_page_path);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageDireccion, dataURL.DIRECCION_SIGUIENTE);
        return encodeURIComponent(vURL);


        // var vAnio = document.getElementById("FIL_anioinicio").value;
        // var vMesInicial = document.getElementById("FIL_mesinicio").value;
        // var vMesFin = document.getElementById("FIL_mesfin").value;
        // let urlPag = '/expExploracionPorEmpresas';

        // var vSeparador = SEPARADOR;
        // var vTrama = "";
        // vTrama = vTrama +
        //     pPartida + vSeparador +
        //     pPartidaDescripcion + vSeparador +
        //     pRuc + vSeparador +
        //     pRazonSocialFiltro + vSeparador +
        //     pPalabraExactaFiltro + vSeparador +
        //     vAnio + vSeparador +
        //     vMesInicial + vSeparador +
        //     vMesFin + vSeparador +
        //     urlPag;

        // return encodeURIComponent(vTrama);
    }

    fnConsultarTarjetaEmpresarial = (pRUC) => {

        const url = `${API_URL}Importaciones/ImportacionDatosEmpresaLeer`;
        const { dAnio, dMesInicial, dMesFin } = this.state;
        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');


        let vMesInicial = '00';
        let vMesFinal = '12';
        if (dMesInicial != '01' && dMesFin != '12') {
            vMesInicial = dMesInicial
            vMesFinal = dMesFin
        }

        axios.post(url,
            {
                NumeroDocumento: pRUC,
                Anio1Consulta: dAnio,
                Mes1Consulta: vMesInicial,
                Mes2Consulta: vMesFinal
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {
                this.setState({
                    empresaSeleccionadaTarjetaEmpresarial: {
                        empresa: { ...datos.data.vResult[0] },
                        listaExportacionPais: [...datos.data.vResultExpPais],
                        listaExportacionPaisTotal: [...datos.data.vResultExpPaisTotales],
                        listaExportacionPart: [...datos.data.vResultExpPartidas],
                        listaExportacionPartTotal: [...datos.data.vResultExpPartidasTotales],
                    }
                });
                $("body").addClass("modal-open");
                spinner.setAttribute('hidden', '');
            })
            .catch(function (error) {
                $("body").removeClass("modal-open");
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });
    }

    fnCloseModalTarjetaEmpresarial() {
        this.setState({
            empresaSeleccionadaTarjetaEmpresarial: null
        })
        $("body").removeClass("modal-open");
    }

    fnChangeControl(e) {
        let datafilter = this.state.paramsUrl;
        if (e.target.id == "FIL_valorFOB")
            datafilter.filtro_fob = e.target.value;
        else if (e.target.id == "FIL_anioinicio")
            datafilter.filtro_anio = e.target.value;
        else if (e.target.id == "FIL_mesinicio")
            datafilter.filtro_mesinicio = e.target.value;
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
        else if (e.target.id == "FIL_Pais") {
            datafilter.filtro_pais = e.target.value;
            datafilter.filtro_pais_descripcion = e.target.options[e.target.selectedIndex].text;
        }
        else if (e.target.id == "FIL_Ubigeo") {
            datafilter.filtro_ubigeo = e.target.value;
            datafilter.filtro_ubigeodescripcion = e.target.options[e.target.selectedIndex].text;
        }
        else if (e.target.id == "FIL_valorDEP") {
            datafilter.filtro_departamento_fiscal = e.target.value;
            datafilter.filtro_departamento_fiscal_descripcion = e.target.options[e.target.selectedIndex].text;
        }
        else if (e.target.id == "FIL_Tamanio") {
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

        var sContribucion_PesoNeto = this.state.dContribucion_PesoNeto;
        var sContribucion_ValorFOB = this.state.dContribucion_ValorFOB;
        var sAMPesoNeto = this.state.dAMPesoNeto;
        var sAMValorFOB = this.state.dAMValorFOB;
        var sTOTALPesoNeto = this.state.dTOTALPesoNeto;
        var sTOTALValorFOB = this.state.dTOTALValorFOB;
        let sAMValorFOBVAR = this.state.dAMValorFOBVAR;
        let sTOTALValorFOBVAR = this.state.dTOTALValorFOBVAR;
        let sContribucion_ValorFOBVAR = this.state.dContribucion_ValorFOBVAR;

        var sCol3 = this.state.col3;
        var sCol5 = this.state.col5;
        var sRegresar = this.state.dRegresar;
        var sAnio = this.state.dAnio;
        var sMesInicial = this.state.dMesInicial;
        var sMesFin = this.state.dMesFin;
        var sRegistrosMostrados = this.state.dRegistrosMostrados;

        const { empresaSeleccionadaTarjetaEmpresarial } = this.state;
        const empresa = empresaSeleccionadaTarjetaEmpresarial == null ? null : empresaSeleccionadaTarjetaEmpresarial.empresa;
        const listaExportacionPais = empresaSeleccionadaTarjetaEmpresarial == null ? [] : empresaSeleccionadaTarjetaEmpresarial.listaExportacionPais;
        const listaExportacionPaisTotal = empresaSeleccionadaTarjetaEmpresarial == null ? [] : empresaSeleccionadaTarjetaEmpresarial.listaExportacionPaisTotal;
        const listaExportacionPart = empresaSeleccionadaTarjetaEmpresarial == null ? [] : empresaSeleccionadaTarjetaEmpresarial.listaExportacionPart;
        const listaExportacionPartTotal = empresaSeleccionadaTarjetaEmpresarial == null ? [] : empresaSeleccionadaTarjetaEmpresarial.listaExportacionPartTotal;

        return (

            <React.Fragment>

                <Modal visible={empresaSeleccionadaTarjetaEmpresarial != null} width="950" height="80%" align="center" effect="fadeInUp" onClickAway={() => this.fnCloseModalTarjetaEmpresarial()} styles={{ overflow: "auto" }}>
                    <div className="container">
                        <br></br>
                        <h2 align="center" style={{ color: 'red', fontWeight: 'bold', fontSize: '15px' }}>Tarjeta Empresarial</h2>
                        <br></br>
                        <div className='table-responsive'>
                            <table className='table table-bordered'>
                                <tbody>
                                    <tr>
                                        <td className='col-2' style={FICHAEMPESTILO}>RUC</td>
                                        <td className='col-4'>{empresa == null ? null : empresa.RUC}</td>
                                        <td className='col-2' style={FICHAEMPESTILO}>RÁZON SOCIAL</td>
                                        <td colspan="3" className='col-4'>{empresa == null ? null : empresa.RAZONSOCIAL}</td>
                                    </tr>
                                    <tr>
                                        <td className='col-2' style={FICHAEMPESTILO}>DOMICILIO</td>
                                        <td colspan="5" className='col-10'>{empresa == null ? null : empresa.DIRECCION}</td>
                                    </tr>
                                    <tr>
                                        <td className='col-2' style={FICHAEMPESTILO}>WEB</td>
                                        <td className='col-4'>{empresa == null ? null : empresa.WEBSITE}</td>
                                        <td className='col-2' style={FICHAEMPESTILO}>EMAIL</td>
                                        <td colspan="3" className='col-4'>{empresa == null ? null : empresa.EMAIL}</td>
                                    </tr>
                                    <tr>
                                        <td className='col-2' style={FICHAEMPESTILO}>TELÉFONO</td>
                                        <td className='col-4'>{empresa == null ? null : empresa.TELEFONO}</td>
                                        <td className='col-2' style={FICHAEMPESTILO}>RANKING NACIONAL</td>
                                        <td className='col-1'>{empresa == null ? null : empresa.RANKING_NACIONAL}</td>
                                        <td className='col-2' style={FICHAEMPESTILO}>AÑO ANTERIOR</td>
                                        <td className='col-1'>{empresa == null ? null : empresa.RANKING_NACIONAL_ANT}</td>

                                    </tr>
                                    <tr>
                                        <td className='col-2' style={FICHAEMPESTILO}>TAMAÑO EMPRESA</td>
                                        <td className='col-4'>{empresa == null ? null : empresa.TAMANIO_EMP}</td>
                                        <td className='col-2' style={FICHAEMPESTILO}>RANKING REGIONAL</td>
                                        <td className='col-1'>{empresa == null ? null : empresa.RANKING_REGIONAL}</td>
                                        <td className='col-2' style={FICHAEMPESTILO}>AÑO ANTERIOR</td>
                                        <td className='col-1'>{empresa == null ? null : empresa.RANKING_REGIONAL_ANT}</td>
                                    </tr>
                                    <tr>
                                        <td className='col-2' style={FICHAEMPESTILO}>SECTOR</td>
                                        <td className='col-4'>{empresa == null ? null : empresa.SECTOR}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <hr />
                        <div className='table-responsive'>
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
                                            <th scope="col">VAR % {sAnio != '' ? (sAnio + "/" + (Number(sAnio) - 1)) : ""}</th>
                                        </tr>

                                    </thead>
                                    <tbody>

                                        {listaExportacionPais.map(resuPais =>
                                            <tr key={resuPais.INDICE}>
                                                <td className="">{resuPais.INDICE}</td>
                                                <td className="">
                                                    <React.Fragment>
                                                        <Link to={{ pathname: "/detExploracionEmpPaisPart", search: this.fnDevolverSearchPaisExportacion(`${resuPais.CODIGO_PAIS}`, `${empresa.RUC}`, `${resuPais.DESCRIPCION}`, `${empresa.RAZONSOCIAL}`, 'N') }} target={'_blank'} >[Part]</Link>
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
                                        {listaExportacionPaisTotal.map(resuPaisTotal =>
                                            <tr key={resuPaisTotal.INDICE}>
                                                <td className="table_td_text" colspan="4">TOTAL DE LOS {listaExportacionPais.length} REGISTROS</td>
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
                                        {listaExportacionPart.map(resuPart =>
                                            <tr key={resuPart.INDICE}>
                                                <td className="">{resuPart.INDICE}</td>
                                                <td className="">
                                                    <React.Fragment>
                                                        <Link to={{ pathname: "/detExploracionEmpPartPais", search: this.fnDevolverSearchPartidaExportacion(`${resuPart.PARTIDA}`, `${resuPart.DESCRIPCION}`, `${empresa.RUC}`, `${empresa.RAZONSOCIAL}`, 'N') }} target={'_blank'} >[País]</Link>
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
                                        {listaExportacionPartTotal.map(resuPartTotal =>
                                            <tr key={resuPartTotal.INDICE}>
                                                <td className="table_td_text" colspan="4">TOTAL DE LOS {listaExportacionPart.length} REGISTROS</td>
                                                <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuPartTotal.TOTAL_PESONETO, 2, "N")}</td>
                                                <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuPartTotal.TOTAL_FOB, 2, "N")}</td>
                                                <td className="table_td_right2">{FN_FORMATEAR_NUMERO_VAR_FOB(resuPartTotal.TOTAL_FOB_VAR)}</td>
                                            </tr>
                                        )}
                                    </tfoot>
                                </table>
                            </div>
                        </div>
                        <br />
                        <div className="form-row" style={{ padding: '10', justifyContent: "center" }} >
                            <button style={{ borderRadius: '100px', fontWeight: 'bold', color: 'white', borderColor: 'red', width: '150px', backgroundColor: 'red' }} type="button" onClick={() => this.fnCloseModalTarjetaEmpresarial()} >Cerrar</button>
                        </div>
                        <br />
                    </div>
                </Modal>

                <HeaderReportesB></HeaderReportesB>
                <MenuLateral></MenuLateral>

                <section style={NP1ESTILOS} className="content-wrapper">
                    <TabImpoEmpresa history={this.props.history.push} paramsUrl={this.state.paramsUrl} />
                    <div className="content-header">
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    <h1 style={{ fontSize: '26px' }} className="m-0 text-dark">Ranking de Importación por Empresas</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Estadísticas de Importación</li>
                                        <li className="breadcrumb-item active">Empresas</li>
                                    </ol>
                                </div>
                            </div>
                            <div className="row mb-2">
                                <div className="col-sm-9">
                                    {/* <h1 style={{ fontSize: '14px' }} className="m-0 text-dark"><strong>{MENSAJE_ACTUALIZACION_01} {MENSAJE_ACTUALIZACION_02}</strong> {MENSAJE_ACTUALIZACION_03}</h1> */}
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
                                                <label>
                                                    <b>Filtrar por : &nbsp;&nbsp;</b>
                                                    <input type="radio" id="FAD_RadioPartidaAgrupadoPais" value="AGPais" checked={this.state.option == "AGPais"} onChange={this.fnCambiarOpcion} />&nbsp;&nbsp;<a style={NADM1ESTILOS} >País</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                    <input type="radio" id="FAD_RadioPartidaAgrupadoBloque" value="AGBloque" checked={this.state.option == "AGBloque"} onChange={this.fnCambiarOpcion} />&nbsp;&nbsp;<a style={NADM1ESTILOS} >Bloque económico</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                    <input type="radio" id="FAD_RadioPartidaAgrupadoContinente" value="AGContinente" checked={this.state.option == "AGContinente"} onChange={this.fnCambiarOpcion} />&nbsp;&nbsp;<a style={NADM1ESTILOS} >Continente</a>
                                                    <input type="hidden" defaultValue="" id="FAD_RadioPartida" />
                                                </label>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <ParamsData Params={this.state.paramsUrl} />
                            <Filtro fnChangeControl={this.fnChangeControl} fnChangeControlInput={this.fnChangeControlInput} paramsUrl={this.state.paramsUrl} />

                            <form>

                                <div className="form-group text-center mt-4">
                                    <button type="button" className="btn btn-danger" id="FPB_consultar" onClick={() => this.fnConsultarFiltros(1, "C")} ><i className="fas fa-search"></i> Consultar</button>
                                    &nbsp;<button type="button" hidden={this.state.Ocultar} className="btn btn-success" onClick={this.fnExportaDatos}><i className="fas fa-download"></i> Exportar a Excel</button>
                                </div>

                                <hr />

                                <div className="row" hidden={this.state.Ocultarb} >
                                    <div className="row col-sm-6">
                                        &nbsp;&nbsp;
                                        <p className="float-sm-right">&nbsp;&nbsp;&nbsp;<Link style={{ textDecoration: 'underline', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Helvetica' }} to={{ pathname: "/ejecImpBalanza", search: this.fnDevolverSearch(`${sAnio}`, `${sMesInicial}`, `${sMesFin}`) }}>{sRegresar}</Link></p>
                                        {/* <p className="float-sm-right">&nbsp;&nbsp;&nbsp;<a href="javascript:;" className='backPage' id="backPage" style={{ textDecoration: 'underline', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Helvetica' }} >{sRegresar}</a></p> */}
                                    </div>
                                </div>

                                <hr hidden={this.state.Ocultarb} />

                                <div className="form-group row" hidden={this.state.Ocultar} >
                                    <label ><span className="label-red">Seleccionar cantidad de registros</span></label>
                                    <select name="FEE_NumeroRegistros" id="FEE_NumeroRegistros" value={this.state.ValorOpcion} className="selectReg" onChange={this.fnMostrarRegistros}>
                                        {this.state.MostrarRegistros.map(registro => <option key={registro.VALOR} value={registro.VALOR}>{registro.TEXTO}</option>)}
                                    </select>
                                </div>

                                <div className="table-responsive" id="resultadoBusqueda" hidden={this.state.Ocultar}>

                                    <table className="table table-bordered">
                                        <thead>
                                            <tr key="">
                                                <th scope="col">#</th>
                                                {/* <th scope="col">Detallar</th> */}
                                                <th scope="col">RUC</th>
                                                <th scope="col" onClick={() => this.sortBy3('RAZONSOCIAL')}><Link>{sCol3}</Link></th>
                                                <th scope="col">Peso Neto Kg.</th>
                                                <th scope="col" onClick={() => this.sortBy5('FOB')}><Link>{sCol5}</Link></th>
                                                <th scope="col">VAR % {this.state.dAnio != '' ? (this.state.dAnio + "/" + (Number(this.state.dAnio) - 1)) : ""}</th>
                                                <th scope="col">Opciones</th>
                                            </tr>

                                        </thead>
                                        <tbody>
                                            {this.state.Lista.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    <td className="">{resu.INDICE}</td>
                                                    {/* <td className="">
                                                        <React.Fragment>
                                                            <Link to={{ pathname: "/expExploracionPorEmpresasPart", search: this.fnDevolverSearchPais(`${resu.RUC}`) }} >[Part]</Link>
                                                        </React.Fragment>
                                                    </td> */}
                                                    <td className="">{resu.RUC}</td>
                                                    <td className="">{resu.RAZONSOCIAL}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.FOB, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO_VAR_FOB(resu.VALOR_FOB_VAR)}</td>
                                                    <td className="text-center">
                                                        <a href="javascript:void(0)" className="btn btn-xs" title="Ver Tarjeta Empresarial" data-toggle="tooltip" onClick={() => this.fnConsultarTarjetaEmpresarial(resu.RUC)}>
                                                            <i className="fa fa-eye"></i>
                                                        </a>
                                                    </td>
                                                </tr>
                                            )}
                                        </tbody>

                                        <tfoot>

                                            {this.state.resultadoTotales.map(resuTotal =>
                                                <tr key={resuTotal.INDICE}>
                                                    <td className="table_td_text" colSpan="3">MOSTRADOS {sRegistrosMostrados} REGISTROS DE {resuTotal.TOTAL_REGISTROS}</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTALXP_PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTALXP_FOB, 2, "N")}</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO_VAR_FOB(resuTotal.TOTALXP_FOB_VAR)}</td>
                                                    <td className="table_td_right2"></td>
                                                </tr>
                                            )}

                                            {this.state.resultadoTotales.map(resuTotal =>
                                                <tr key={resuTotal.INDICE}>
                                                    <td className="table_td_text" colSpan="3">TOTAL DE LOS {resuTotal.TOTAL_REGISTROS} REGISTROS</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTAL_PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTAL_FOB, 2, "N")}</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO_VAR_FOB(resuTotal.TOTAL_FOB_VAR)}</td>
                                                    <td className="table_td_right2"></td>
                                                </tr>
                                            )}

                                        </tfoot>

                                    </table>

                                    <br></br>

                                    <table className="table table-bordered">
                                        <thead>
                                            <tr key="1">
                                                <th scope="col"></th>
                                                <th scope="col">Peso Neto Kg.</th>
                                                <th scope="col">Valor FOB USD</th>
                                                <th scope="col">VAR % {sAnio != '' ? (sAnio + "/" + (Number(sAnio) - 1)) : ""}</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            <tr key="1">
                                                <td className="table02_td_st"><strong>Total Período : </strong>Año {sAnio} Mes inicio : {sMesInicial} Mes final : {sMesFin}</td>
                                                <td className="table_td_right">{FN_FORMATEAR_NUMERO(sAMPesoNeto, 2, "N")}</td>
                                                <td className="table_td_right">{FN_FORMATEAR_NUMERO(sAMValorFOB, 2, "N")}</td>
                                                <td className="table_td_right">{FN_FORMATEAR_NUMERO_VAR_FOB(sAMValorFOBVAR)}</td>
                                            </tr>
                                            <tr key="2">
                                                <td className="table02_td_st"><strong>Total de la Consulta</strong></td>
                                                <td className="table_td_right">{FN_FORMATEAR_NUMERO(sTOTALPesoNeto, 2, "N")}</td>
                                                <td className="table_td_right">{FN_FORMATEAR_NUMERO(sTOTALValorFOB, 2, "N")}</td>
                                                <td className="table_td_right">{FN_FORMATEAR_NUMERO_VAR_FOB(sTOTALValorFOBVAR)}</td>
                                            </tr>
                                            <tr key="3">
                                                <td className="table02_td_st"><strong>Contribución : </strong>Total de la consulta / Total período * 100</td>
                                                <td className="table_td_right">{sContribucion_PesoNeto}%</td>
                                                <td className="table_td_right">{sContribucion_ValorFOB}%</td>
                                                <td className="table_td_right">{FN_FORMATEAR_NUMERO_VAR_FOB(sContribucion_ValorFOBVAR)}</td>
                                            </tr>
                                        </tbody>
                                    </table>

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

