import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, dataDEFAULT, dataURL, FN_UPDATE_OBJ_PARAM, FN_DEVOLVER_OBJ_PARAM, FN_DEVOLVER_PATH_PARAM, FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_ANIO, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, API_URL, SEPARADOR, FN_FORMATEAR_NUMERO, MOSTRAR_REGISTROS, MOSTRAR_REGISTROS_DEF, NP1ESTILOS, FN_RECUPERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03, FN_FORMATEAR_NUMERO_VAR_FOB } from '../../Constantes';
import Filtro from '../Filtros/FiltroExportacionDetEmpExpPorEmp';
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

//Google Analytics
var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
//ReactGA.initialize('UA-8757140-5');
// ReactGA.initialize(CodigoGoogleAnalytics);
// ReactGA.pageview(window.location.pathname);

export default class DetalleRankEmpAgrBloExploEmpPaisPart extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            resultado: []
            , resultadoTotales: []
            , resultadoPaisPartidas: []
            , Lista: []
            , ListaParcial: []
            , MostrarRegistros: []
            , Ocultar: "true"
            , dRegresar: "Volver >>>"
            //    
            , dRazonSocial: ""
            , dRuc: ""
            , dCodigoPais: ""
            , dDescripcionPais: ""
            , dAnio: ""
            , dMesInicial: ""
            , dMesFin: ""
            //
            , dRazonSocialFiltro: ""
            , dPalabraExactaFiltro: ""
            , col4: "Descripción de partida▲"
            , col6: "Valor FOB USD▼"
            , dRegistrosMostrados: 0
            , valoresURL: [{
                A1AnioURL: ""
                , A1MesInicialURL: ""
                , A1MesFinalURL: ""
                , A1CodigoGrupoURL: ""
                , A1DescripcionGrupoURL: ""
                , A1CodigoSectorURL: ""
                , A1DescripcionSectorURL: ""
                , A1CodigoPartidaURL: ""
                , A1DescripcionPartidaURL: ""
                , A1CodigoUbigeoURL: ""
                , A1DescripcionUbigeoURL: ""
                , A1CodigoBloqueURL: ""
                , A1DescripcionBloqueURL: ""
                , A1ValorFobURL: ""
                //
                , AnioURL: ""
                , MesInicialURL: ""
                , MesFinalURL: ""
                , CodigoPaisURL: ""
                , DescripcionPaisURL: ""
                , RucURL: ""
                , RazonSocialURL: ""
            }]
            , msgGeneralReporte: ''
            , audit: {}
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
                , filtro_opcion_data: ""
                , filtro_page_nivel: 0
                , filtro_page_path: ""
                , filtro_page_direccion: ""
                , filtro_opcion_codigo: ""
            },
        }
        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnExportaDatos = this.fnExportaDatos.bind(this);
        this.fnDevolverSearch = this.fnDevolverSearch.bind(this);
        this.fnChangeControl = this.fnChangeControl.bind(this);

    }


    componentDidMount() {

        const Script08 = document.createElement("script");
        Script08.src = "js/utils.js";
        Script08.async = true;
        document.body.appendChild(Script08);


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
            var datosAuditoria = FN_RECUPERA_AUDITORIA();
            datosAuditoria.CODIGO_SUBPAGINA = "EXP_EJE_EXPLORACION_EMPRESA_PAIS_PART";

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
            ReactGA.initialize(CodigoGoogleAnalytics);
            // ReactGA.pageview(window.location.pathname + window.location.search + datosAuditoria.USUARIO);

            this.fnObtenerParametroMsgGeneralReporte();
            var vURL = decodeURIComponent(this.props.location.search.substring(1));
            let dataPage = FN_DEVOLVER_OBJ_PARAM(vURL);
            debugger
            var paramsUrl = {
                filtro_anio: dataPage.pAnio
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
                , filtro_rucdescripcion: dataPage.pRucDescripcionFiltro
                , filtro_opcion: dataPage.pOpcionFiltro
                , filtro_periodo: dataPage.pPeriodoMes
                , filtro_ubigeo: dataPage.pUbigeo
                , filtro_tamanio: dataPage.pTamanioEmpresa
                , filtro_tamanio_descripcion: dataPage.pTamanioEmpresaDescripcion
                , filtro_fiscal: dataPage.pFiscal

                , filtro_ubigeodescripcion: dataPage.pUbigeoDescripcion
                , filtro_opcion_data: dataPage.pOpcionFiltroData
                , filtro_page_origin: dataPage.pPageOrigin
                , filtro_page_nivel: dataPage.pPageNivel
                , filtro_page_path: FN_DEVOLVER_PATH_PARAM(dataPage.pPagePath, "detRankEmpAgrBloExploEmpPaisPart", dataPage.pPageNivel, dataPage.pPageDireccion)
                , filtro_page_direccion: dataPage.pPageDireccion
                , filtro_opcion_codigo: dataPage.pOpcionCodigo
                , flag_partida: (dataPage.pFlagPartida == undefined) ? false : dataPage.pFlagPartida
                , flag_empresa: (dataPage.pFlagEmpresa == undefined) ? false : dataPage.pFlagEmpresa
            }
            this.setState({
                paramsUrl, audit
            }, async () => {
                this.fnConsultarFiltros("1", "I", 'init');
            });

            // this.fnConsultarFiltros("1", "I");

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

    fnConsultarFiltros = (pPaginacion, tipo, params) => {
        if (params != 'init')
            fnRegistrarAuditoriaConsulta(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_BUSCAR, this.state.paramsUrl);

        this.state.Lista = [];
        this.state.ListaParcial = [];

        const url = `${API_URL}Exportaciones/ExportacionesDatosPaisPartidasLeer`;

        var vNumeroDocumento = this.state.paramsUrl.filtro_ruc   //this.state.valoresURL[0].RucURL; //"20340584237";
        var vRazonSocial = this.state.paramsUrl.filtro_rucdescripcion   //this.state.valoresURL[0].RazonSocialURL; 
        var vCodigoPais = this.state.paramsUrl.filtro_pais   //this.state.valoresURL[0].CodigoPaisURL; // "US";
        var vAnioInicial = this.state.paramsUrl.filtro_anio   //this.state.valoresURL[0].AnioURL; //"2019";
        var vMesInicial = this.state.paramsUrl.filtro_mesinicio   //this.state.valoresURL[0].MesInicialURL; //"01";
        var vMesFinal = this.state.paramsUrl.filtro_mesfin   //this.state.valoresURL[0].MesFinalURL;  //"01";
        var vDescripcionPais = this.state.paramsUrl.filtro_pais_descripcion   //this.state.valoresURL[0].DescripcionPaisURL.toUpperCase();  //"01";

        if (tipo != "I") {
            this.setState({ ValorOpcion: MOSTRAR_REGISTROS_DEF });
            vAnioInicial = document.getElementById("FPB_anioinicio").value;
            vMesInicial = document.getElementById("FPB_mesinicio").value;
            vMesFinal = document.getElementById("FPB_mesfin").value;
        }

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                NumeroDocumento: vNumeroDocumento,
                CodigoPaisConsulta: vCodigoPais,
                Anio1Consulta: vAnioInicial,
                Mes1Consulta: vMesInicial,
                Mes2Consulta: vMesFinal
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {
                this.setState({
                    resultado: datos.data.vResult
                    , resultadoPaisPartidas: datos.data.vResultPaisPartidas
                    , resultadoTotales: datos.data.vResultTotales
                });

                this.setState({ dRazonSocial: vRazonSocial });
                this.setState({ dRuc: vNumeroDocumento });
                this.setState({ dCodigoPais: vCodigoPais });
                this.setState({ dDescripcionPais: vDescripcionPais });
                this.setState({ dAnio: vAnioInicial });
                this.setState({ dMesInicial: vMesInicial });
                this.setState({ dMesFin: vMesFinal });
                //this.setState({ dRazonSocialFiltro: vRazonSocialFiltro });
                //this.setState({ dPalabraExactaFiltro: vPalabraExactaFiltro });

                if (this.state.resultadoPaisPartidas.length > 0) {
                    this.setState({ Ocultar: "" });

                    var vFOB = 0;
                    var vPESONETO = 0;
                    var vTOTALREGISTROS = 0;

                    if (this.state.resultadoTotales[0].TOTAL_REGISTROS > parseInt(this.state.ValorOpcion))
                        vTOTALREGISTROS = parseInt(this.state.ValorOpcion);
                    else
                        vTOTALREGISTROS = this.state.resultadoTotales[0].TOTAL_REGISTROS;

                    this.setState({ dRegistrosMostrados: vTOTALREGISTROS });

                    for (let i = 0; i < vTOTALREGISTROS; i++) {
                        var sRes = this.state.resultadoPaisPartidas[i];
                        vPESONETO = parseFloat(vPESONETO) + this.state.resultadoPaisPartidas[i].PESONETO;
                        vFOB = parseFloat(vFOB) + this.state.resultadoPaisPartidas[i].FOB;
                        this.state.ListaParcial.push(sRes);
                    }

                    this.state.resultadoTotales[0].TOTALXP_PESONETO = vPESONETO;
                    this.state.resultadoTotales[0].TOTALXP_FOB = vFOB;
                    this.fnCalcularToTalXPFobVar();
                    this.setState({ Lista: this.state.ListaParcial });
                }
                else {
                    this.setState({ Ocultar: "true" });
                    alert(this.state.msgGeneralReporte);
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

        if (sCantidadRegistros > sTotalRegistros) {
            this.setState({ dRegistrosMostrados: sTotalRegistros });

            for (let i = 0; i < sTotalRegistros; i++) {
                var sRes = this.state.resultadoPaisPartidas[i];
                vPESONETO = parseFloat(vPESONETO) + this.state.resultadoPaisPartidas[i].PESONETO;
                vFOB = parseFloat(vFOB) + this.state.resultadoPaisPartidas[i].FOB;
                this.state.ListaParcial.push(sRes);
            }
        }

        if (sCantidadRegistros < sTotalRegistros) {
            this.setState({ dRegistrosMostrados: sCantidadRegistros });

            for (let i = 0; i < sCantidadRegistros; i++) {
                var sRes = this.state.resultadoPaisPartidas[i];
                vPESONETO = parseFloat(vPESONETO) + this.state.resultadoPaisPartidas[i].PESONETO;
                vFOB = parseFloat(vFOB) + this.state.resultadoPaisPartidas[i].FOB;
                this.state.ListaParcial.push(sRes);
            }
        }
        this.state.resultadoTotales[0].TOTALXP_PESONETO = vPESONETO;
        this.state.resultadoTotales[0].TOTALXP_FOB = vFOB;
        this.fnCalcularToTalXPFobVar();
        this.setState({ Lista: this.state.ListaParcial });
    }


    sortBy4(e) {
        var Col = this.state.col4;
        var longCol = Col.length;
        var orden = Col.substr(-1, longCol)
        var sResultado = "";
        if (orden == "▲") {
            this.state.col4 = Col.substr(0, longCol - 1) + "▼";
            sResultado = this.state.Lista.sort(this.sortDesc(e))
        }

        if (orden == "▼") {
            this.state.col4 = Col.substr(0, longCol - 1) + "▲";
            sResultado = this.state.Lista.sort(this.sortAsc(e))
        }
        this.setState({ Lista: sResultado });
    }


    sortBy6(e) {
        var Col = this.state.col6;
        var longCol = Col.length;
        var orden = Col.substr(-1, longCol)
        var sResultado = "";
        if (orden == "▲") {
            this.state.col6 = Col.substr(0, longCol - 1) + "▼";
            sResultado = this.state.Lista.sort(this.sortDesc(e))
        }

        if (orden == "▼") {
            this.state.col6 = Col.substr(0, longCol - 1) + "▲";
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


    fnDevolverSearch(pPartida, pPartidaDescripcion) {

        var vURL = decodeURIComponent(this.props.location.search.substring(1));

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaFiltro, pPartida);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaDescripcionFiltro, pPartidaDescripcion);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iTamanioEmpresa, this.state.paramsUrl.filtro_tamanio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iTamanioEmpresaDescripcion, this.state.paramsUrl.filtro_tamanio_descripcion);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFiscal, this.state.paramsUrl.filtro_fiscal);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnio, this.state.paramsUrl.filtro_anio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnioInicioFiltro, this.state.paramsUrl.filtro_anioinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesInicioFiltro, this.state.paramsUrl.filtro_mesinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnioFinFiltro, this.state.paramsUrl.filtro_aniofin);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesFinFiltro, this.state.paramsUrl.filtro_mesfin);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPagePath, this.state.paramsUrl.filtro_page_path);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageDireccion, dataURL.DIRECCION_SIGUIENTE);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageNivel, parseInt(this.state.paramsUrl.filtro_page_nivel, 0) + 1);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFlagEmpresa, this.state.paramsUrl.flag_empresa);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFlagPartida, this.state.paramsUrl.flag_partida);

        return encodeURIComponent(vURL);



        // let vA1Anio = this.state.valoresURL[0].A1AnioURL;
        // let vA1MesInicial = this.state.valoresURL[0].A1MesInicialURL;
        // let vA1MesFinal = this.state.valoresURL[0].A1MesFinalURL;
        // let vA1CodigoGrupo = this.state.valoresURL[0].A1CodigoGrupoURL;
        // let vA1DescripcionGrupo = this.state.valoresURL[0].A1DescripcionGrupoURL;
        // let vA1CodigoSector = this.state.valoresURL[0].A1CodigoSectorURL;
        // let vA1DescripcionSector = this.state.valoresURL[0].A1DescripcionSectorURL;
        // let vA1CodigoPartida = this.state.valoresURL[0].A1CodigoPartidaURL;
        // let vA1DescripcionPartida = this.state.valoresURL[0].A1DescripcionPartidaURL;
        // let vA1CodigoUbigeo = this.state.valoresURL[0].A1CodigoUbigeoURL;
        // let vA1DescripcionUbigeo = this.state.valoresURL[0].A1DescripcionUbigeoURL;
        // let vA1CodigoBloque = this.state.valoresURL[0].A1CodigoBloqueURL;
        // let vA1DescripcionBloque = this.state.valoresURL[0].A1DescripcionBloqueURL;
        // let vA1ValorFOB = this.state.valoresURL[0].A1ValorFobURL;
        // //filtros de esta vista 
        // let vA2Anio = this.state.dAnio;
        // let vA2MesInicial = this.state.dMesInicial;
        // let vA2MesFinal = this.state.dMesFin;
        // let vA2CodigoPais = this.state.dCodigoPais;
        // let vA2DescripcionPais = this.state.dDescripcionPais;
        // let vA2NumeroDocumento = this.state.dRuc;
        // let vA2RazonSocial = this.state.dRazonSocial;
        // //filtros para la siguiente vista
        // let vAnio = vA2Anio;
        // let vMesInicial = vA2MesInicial;
        // let vMesFinal = vA2MesFinal;
        // let vCodigoPais = vA2CodigoPais;
        // let vDescripcionPais = vA2DescripcionPais;
        // let vNumeroDocumento = vA2NumeroDocumento;
        // let vRazonSocial = vA2RazonSocial;
        // let vCodigoPartida = pPartida;
        // let vDescripcionPartida = pPartidaDescripcion;

        // var vSeparador = SEPARADOR;
        // var vTrama = "";

        // vTrama = vTrama +
        //     vA1Anio + vSeparador +
        //     vA1MesInicial + vSeparador +
        //     vA1MesFinal + vSeparador +
        //     vA1CodigoGrupo + vSeparador +
        //     vA1DescripcionGrupo + vSeparador +
        //     vA1CodigoSector + vSeparador +
        //     vA1DescripcionSector + vSeparador +
        //     vA1CodigoPartida + vSeparador +
        //     vA1DescripcionPartida + vSeparador +
        //     vA1CodigoUbigeo + vSeparador +
        //     vA1DescripcionUbigeo + vSeparador +
        //     vA1CodigoBloque + vSeparador +
        //     vA1DescripcionBloque + vSeparador +
        //     vA1ValorFOB + vSeparador +
        //     //
        //     vA2Anio + vSeparador +
        //     vA2MesInicial + vSeparador +
        //     vA2MesFinal + vSeparador +
        //     vA2CodigoPais + vSeparador +
        //     vA2DescripcionPais + vSeparador +
        //     vA2NumeroDocumento + vSeparador +
        //     vA2RazonSocial + vSeparador +
        //     //
        //     vAnio + vSeparador +
        //     vMesInicial + vSeparador +
        //     vMesFinal + vSeparador +
        //     vCodigoPais + vSeparador +
        //     vDescripcionPais + vSeparador +
        //     vNumeroDocumento + vSeparador +
        //     vRazonSocial + vSeparador +
        //     vCodigoPartida + vSeparador +
        //     vDescripcionPartida;

        // return encodeURIComponent(vTrama);
    }

    fnDevolverSearch02() {

        var vURL = decodeURIComponent(this.props.location.search.substring(1));

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnio, this.state.paramsUrl.filtro_anio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnioInicioFiltro, this.state.paramsUrl.filtro_anioinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesInicioFiltro, this.state.paramsUrl.filtro_mesinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnioFinFiltro, this.state.paramsUrl.filtro_aniofin);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesFinFiltro, this.state.paramsUrl.filtro_mesfin);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iTamanioEmpresa, this.state.paramsUrl.filtro_tamanio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iTamanioEmpresaDescripcion, this.state.paramsUrl.filtro_tamanio_descripcion);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFiscal, this.state.paramsUrl.filtro_fiscal);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPagePath, this.state.paramsUrl.filtro_page_path);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageDireccion, dataURL.DIRECCION_VOLVER);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageNivel, parseInt(this.state.paramsUrl.filtro_page_nivel, 0) - 1);

        if (!this.state.paramsUrl.flag_partida || this.state.paramsUrl.flag_partida == "false") {
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaFiltro, "");
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaDescripcionFiltro, "");
        } else {
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaFiltro, this.state.paramsUrl.filtro_partida);
            vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPartidaDescripcionFiltro, this.state.paramsUrl.filtro_partidadescripcion);
        }

        return encodeURIComponent(vURL);

        // let vA1Anio = this.state.valoresURL[0].A1AnioURL;
        // let vA1MesInicial = this.state.valoresURL[0].A1MesInicialURL;
        // let vA1MesFinal = this.state.valoresURL[0].A1MesFinalURL;
        // let vA1CodigoGrupo = this.state.valoresURL[0].A1CodigoGrupoURL;
        // let vA1DescripcionGrupo = this.state.valoresURL[0].A1DescripcionGrupoURL;
        // let vA1CodigoSector = this.state.valoresURL[0].A1CodigoSectorURL;
        // let vA1DescripcionSector = this.state.valoresURL[0].A1DescripcionSectorURL;
        // let vA1CodigoPartida = this.state.valoresURL[0].A1CodigoPartidaURL;
        // let vA1DescripcionPartida = this.state.valoresURL[0].A1DescripcionPartidaURL;
        // let vA1CodigoUbigeo = this.state.valoresURL[0].A1CodigoUbigeoURL;
        // let vA1DescripcionUbigeo = this.state.valoresURL[0].A1DescripcionUbigeoURL;
        // let vA1CodigoBloque = this.state.valoresURL[0].A1CodigoBloqueURL;
        // let vA1DescripcionBloque = this.state.valoresURL[0].A1DescripcionBloqueURL;
        // let vA1ValorFOB = this.state.valoresURL[0].A1ValorFobURL;

        // var vSeparador = SEPARADOR;
        // var vTrama = "";

        // vTrama = vTrama +
        //     vA1Anio + vSeparador +
        //     vA1MesInicial + vSeparador +
        //     vA1MesFinal + vSeparador +
        //     vA1CodigoGrupo + vSeparador +
        //     vA1DescripcionGrupo + vSeparador +
        //     vA1CodigoSector + vSeparador +
        //     vA1DescripcionSector + vSeparador +
        //     vA1CodigoPartida + vSeparador +
        //     vA1DescripcionPartida + vSeparador +
        //     vA1CodigoUbigeo + vSeparador +
        //     vA1DescripcionUbigeo + vSeparador +
        //     vA1CodigoBloque + vSeparador +
        //     vA1DescripcionBloque + vSeparador +
        //     vA1ValorFOB;

        // return encodeURIComponent(vTrama);
    }



    // fnDevolverSearch(pEmpresaRUC, pPartida, pFechaEmbarque) {
    //     var vSeparador = SEPARADOR;
    //     var vDescripcionProducto0 = document.getElementById("FPB_descripcionproducto0").value;
    //     var vCondicionProducto1 = document.getElementById("FPB_condicion1").value;
    //     var vDescripcionProducto1 = document.getElementById("FPB_descripcionproducto1").value;
    //     var vCondicionProducto2 = document.getElementById("FPB_condicion2").value;
    //     var vDescripcionProducto2 = document.getElementById("FPB_descripcionproducto2").value;
    //     var vPalabraExacta = (document.getElementById("FPB_palabraexacta").checked == true ? "S" : "N");
    //     var vAnioInicial = document.getElementById("FPB_anioinicio").value;
    //     var vMesInicial = document.getElementById("FPB_mesinicio").value;
    //     var vMesFinal = document.getElementById("FPB_mesfin").value;
    //     var vTrama = "";
    //     if (pEmpresaRUC != "") {
    //         vTrama = pEmpresaRUC + vSeparador;
    //     } else if (pPartida != "") {
    //         vTrama = pPartida + vSeparador;
    //     }
    //     vTrama = vTrama +
    //         vAnioInicial + vSeparador +
    //         vMesInicial + vSeparador +
    //         vMesFinal + vSeparador +
    //         vDescripcionProducto0 + vSeparador +
    //         vCondicionProducto1 + vSeparador +
    //         vDescripcionProducto1 + vSeparador +
    //         vCondicionProducto2 + vSeparador +
    //         vDescripcionProducto2 + vSeparador +
    //         vPalabraExacta;

    //     return encodeURIComponent(vTrama);
    // }


    fnExportaDatos = () => {
        fnRegistrarAuditoriaGlobal(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_EXPORTAR_A_EXCEL);
        const url = `${API_URL}Exportaciones/ExportacionesDatosPaisPartidasLeerExcel`;

        var vNumeroDocumento = this.state.valoresURL[0].RucURL; //"20340584237";
        var vCodigoPais = this.state.valoresURL[0].CodigoPaisURL; // "US";
        var vAnioInicial = document.getElementById("FPB_anioinicio").value; //"2019";
        var vMesInicial = document.getElementById("FPB_mesinicio").value; //"01";
        var vMesFinal = document.getElementById("FPB_mesfin").value; //"12";

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                NumeroDocumento: vNumeroDocumento,
                CodigoPaisConsulta: vCodigoPais,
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
                        name: 'RepEmpPaisPart',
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
        this.state.resultadoTotales[0].TOTALXP_FOB_VAR = ((sumaVarFobAnio / sumaVarFobAnioAnt - 1) * 100).toFixed(2);
    }

    fnChangeControl(e) {
        let datafilter = this.state.paramsUrl;
        if (e.target.id == "FPB_anioinicio")
            datafilter.filtro_anio = e.target.value;
        else if (e.target.id == "FPB_mesinicio")
            datafilter.filtro_mesinicio = e.target.value;
        else if (e.target.id == "FPB_mesfin")
            datafilter.filtro_mesfin = e.target.value;
        else if (e.target.id == "REG_departamento") {
            datafilter.filtro_ubigeo = e.target.value;
            datafilter.filtro_ubigeodescripcion = e.target.value == "00" ? "" : e.target.options[e.target.selectedIndex].text;
        }
        this.setState({
            paramsUrl: datafilter
        });

    }
    render() {

        var sCol4 = this.state.col4;
        var sCol6 = this.state.col6;
        var sRegistrosMostrados = this.state.dRegistrosMostrados;
        var sRegresar = this.state.dRegresar;
        var sRazonSocial = this.state.dRazonSocial;
        var sRuc = this.state.dRuc;
        var sPais = this.state.dCodigoPais;
        var sAnio = this.state.dAnio;
        var sMesInicial = this.state.dMesInicial;
        var sMesFin = this.state.dMesFin;
        var sRazonSocialFiltro = this.state.dRazonSocialFiltro;
        var sPalabraExactaFiltro = this.state.dPalabraExactaFiltro;

        let urlPagAnt = this.state.valoresURL[0].urlPagURL;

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
                                    {/* <h1 className="m-0 text-dark">Detalle de Exportacion</h1> */}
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
                                    {/* <h1 style={{ fontSize: '14px' }} className="m-0 text-dark"><strong>{MENSAJE_ACTUALIZACION_01} {MENSAJE_ACTUALIZACION_02}</strong> {MENSAJE_ACTUALIZACION_03}</h1> */}
                                    <TituloData />
                                </div>
                            </div>
                        </div>
                    </div>
                    <section className="content">
                        <div className="container-fluid">
                            {/* <ParamsData Params={this.state.paramsUrl} /> */}
                            <Filtro fnChangeControl={this.fnChangeControl} paramsUrl={this.state.paramsUrl} ValoresURL={this.state.valoresURL[0]} />

                            <form>

                                <div className="form-group text-center mt-4">
                                    <button type="button" className="btn btn-danger" id="FPB_consultar" onClick={() => this.fnConsultarFiltros(1, "C")} ><i className="fas fa-search"></i> Consultar</button>
                                    &nbsp;<button type="button" hidden={this.state.Ocultar} className="btn btn-success" onClick={this.fnExportaDatos}><i className="fas fa-download"></i> Exportar a Excel</button>
                                </div>

                                <hr />

                                <div className="row">
                                    {/* <div className="row col-sm-4">
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                        <h3>Empresa : </h3><p className="float-sm-right">&nbsp;&nbsp;&nbsp;&nbsp;{sRazonSocial} (RUC: {sRuc} )</p> 
                                    </div>    */}

                                    {/* <div className="row col-sm-4">
                                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                    <h3>Pais : </h3><p className="float-sm-right">&nbsp;&nbsp;&nbsp;&nbsp;{sPais}</p> 
                                    </div>  */}

                                    {/* <div className="row col-sm-4">
                                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                    <h3>Ubigeo : </h3><p className="float-sm-right">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Todos los departamentos</p> 
                                    </div>  */}

                                    {/* <div className="row col-sm-4">
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;                             
                                        <h3>Ubigeo : </h3><p className="float-sm-right">&nbsp;&nbsp;&nbsp;&nbsp;Todos los departamentos</p>                                                           
                                    </div>  */}

                                    <div className="row col-sm-9">
                                        &nbsp;&nbsp;
                                        <p className="float-sm-right">&nbsp;&nbsp;&nbsp;<Link style={{ textDecoration: 'underline', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Helvetica' }} to={{ pathname: "/detRankingEmpresaAgrupadoBloque", search: this.fnDevolverSearch02() }}>{sRegresar}</Link></p>
                                        {/* <p className="float-sm-right">&nbsp;&nbsp;&nbsp;<a href="javascript:;" className='backPage' id="backPage" style={{ textDecoration: 'underline', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Helvetica' }} >{sRegresar}</a></p> */}
                                    </div>

                                    {/* <div className="row col-sm-9">
                                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                    <h3>Empresa : </h3><p className="float-sm-right">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; {sRuc}  |  {sRazonSocial}</p> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                    <h3>Pais : </h3><p className="float-sm-right">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; {sPais} </p> &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                    <h3>Ubigeo : </h3><p className="float-sm-right">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Todos los departamentos</p>
                                    </div>                             */}
                                </div>

                                <div id="div_puntonavegacion" className="estilo_navegacion">
                                    <b>Empresa :</b> {sRazonSocial} (RUC: {sRuc} )&nbsp;&nbsp;
                                    <b>País :</b> {sPais}&nbsp;&nbsp;
                                    <b>Ubigeo :</b> Todos los departamentos
                                </div>

                                <hr />

                                <div className="form-group row" hidden={this.state.Ocultar} >
                                    <label ><span className="label-red">Seleccionar cantidad de registros</span></label>
                                    <select name="FEE_NumeroRegistros" id="FEE_NumeroRegistros" value={this.state.ValorOpcion} className="selectReg" onChange={this.fnMostrarRegistros}>
                                        {this.state.MostrarRegistros.map(registro => <option key={registro.VALOR} value={registro.VALOR}>{registro.TEXTO}</option>)}
                                    </select>
                                </div>

                                <div className="table-responsive" id="resultadoBusqueda" hidden={this.state.Ocultar} >

                                    <table className="table table-bordered">
                                        <thead>
                                            <tr key="">
                                                <th scope="col">#</th>
                                                <th scope="col">País</th>
                                                <th scope="col">Partida</th>
                                                <th scope="col" onClick={() => this.sortBy4('DESCRIPCION')}><Link>{sCol4}</Link></th>
                                                <th scope="col">Peso Neto Kg.</th>
                                                <th scope="col" onClick={() => this.sortBy6('FOB')}><Link>{sCol6}</Link></th>
                                                <th scope="col">VAR % {sAnio != '' ? (sAnio + "/" + (Number(sAnio) - 1)) : ""}</th>
                                            </tr>

                                        </thead>
                                        <tbody>

                                            {this.state.Lista.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    <td>{resu.INDICE}</td>
                                                    <td>{resu.CODIGO_PAIS}</td>
                                                    <td> <Link to={{ pathname: "/detRankEmpAgrBloExploEmpPaisPartDua", search: this.fnDevolverSearch(`${resu.PARTIDA}`, `${resu.DESCRIPCION}`) }}  >{resu.PARTIDA}</Link></td>
                                                    <td>{resu.DESCRIPCION}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.FOB, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO_VAR_FOB(resu.VALOR_FOB_VAR)}</td>
                                                </tr>
                                            )}

                                        </tbody>

                                        <tfoot>
                                            {this.state.resultadoTotales.map(resuTotal =>
                                                <tr key={resuTotal.INDICE}>
                                                    <td className="table_td_text" colSpan="4">MOSTRADOS {sRegistrosMostrados} REGISTROS DE {resuTotal.TOTAL_REGISTROS}</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTALXP_PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTALXP_FOB, 2, "N")}</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO_VAR_FOB(resuTotal.TOTALXP_FOB_VAR)}</td>
                                                </tr>
                                            )}

                                            {this.state.resultadoTotales.map(resuTotal =>
                                                <tr key={resuTotal.INDICE}>
                                                    <td className="table_td_text" colSpan="4">TOTAL DE LOS {resuTotal.TOTAL_REGISTROS} REGISTROS</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTAL_PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTAL_FOB, 2, "N")}</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO_VAR_FOB(resuTotal.TOTAL_FOB_VAR)}</td>
                                                </tr>
                                            )}

                                        </tfoot>

                                        {/* <tfoot>
                                            {this.state.resultadototales.map(resutotal =>
                                                <tr key={resutotal.INDICE}><th key={resutotal.INDICE}>
                                                    TOTAL REGISTROS: {FN_FORMATEAR_NUMERO(resutotal.TOTAL_REGISTROS, 0, "N")} &nbsp;&nbsp;&nbsp;&nbsp;TOTAL FOB: {FN_FORMATEAR_NUMERO(resutotal.TOTAL_FOB, 2, "N")} &nbsp;&nbsp;&nbsp;&nbsp;TOTAL PESO NETO: {FN_FORMATEAR_NUMERO(resutotal.TOTAL_PESONETO, 3, "N")}
                                                </th></tr>
                                            )}

                                        </tfoot> */}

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

