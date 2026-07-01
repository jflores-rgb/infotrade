import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import {
    EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL,
    FN_DEVOLVER_PATH_URL, dataDEFAULT, dataURL, FN_UPDATE_OBJ_PARAM, FN_DEVOLVER_OBJ_PARAM, FN_DEVOLVER_PATH_PARAM,
    FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, FN_GENERA_AUDITORIA, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_ANIO, ACTUALIZADO_AL_MES_F,
    FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, API_URL, SEPARADOR, FN_FORMATEAR_NUMERO, MOSTRAR_REGISTROS, MOSTRAR_REGISTROS_DEF, NP1ESTILOS,
    FN_RECUPERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03, FN_FORMATEAR_NUMERO_VAR_FOB
} from '../../Constantes';
import Filtro from '../Filtros/FiltroExpEvolucionPais';
import TabExpoPais from '../Tabs/TabExpoPais';
import HeaderReportesB from '../Comunes/HeaderReportesB';
import FooterSesion from '../Comunes/FooterSesion';
import MenuLateral from '../Comunes/MenuLateral';
import { BrowserRouter as Router, Link } from "react-router-dom";
import $ from "jquery";
import { json2excel } from '../../utils/json2excel';
import ReactHTMLTableToExcel from 'react-html-table-to-excel';
//Google Analytics
import ReactGA from 'react-ga';
import TituloData from '../Comunes/TituloData';
import ParamsData from '../Comunes/Params';

//Google Analytics
// var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
// //ReactGA.initialize('UA-8757140-5');
// ReactGA.initialize(CodigoGoogleAnalytics);
// ReactGA.pageview(window.location.pathname);

export default class DetalleEvolucionPais extends React.Component {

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
            , col3: "Descripción▲"
            , col5: "Valor FOB USD▼"
            , Ocultar: "true"
            , dRegresar: "Volver >>>"
            , dFOB: ""
            , dPESONETO: ""
            , dRegistrosMostrados: 0
            , dCodigoPais: ""
            , dPais: ""
            , dMesInicial: ""
            , dMesFin: ""
            , dAnio: ""
            , dCodigoSector: ""
            , dSector: ""
            , dDatoFiltro: ""
            , dTipoDatoFiltro: ""
            , AnioInicial: "1994"
            , AnioFinal: "2020"
            , valoresURL: [{
                AnioInicialURL: ""
                , AnioFinalURL: ""
                , MesInicialURL: ""
                , MesFinalURL: ""
                , CodigoPaisURL: ""
                , DescripcionPaisURL: ""
                , TipoPartidaURL: ""
                , DescTipoPartidaURL: ""
                , isParameterURL: false
            }]
            , msgGeneralReporte: ''
            , dTipoPartida: ""
            , dAnioInicial: ""
            , paramsUrl: {}
            , audit: {}
        }
        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnDevolverSearch = this.fnDevolverSearch.bind(this);
        this.fnChangeControl = this.fnChangeControl.bind(this);

    }
    fnChangeAnioInicio = (e) => {
        this.setState({ AnioInicial: e.target.value });
    }

    fnChangeAnioFin = (e) => {
        this.setState({
            AnioFinal: e.target.value
        });
    }

    fnDevolverSearch(pPartida, pPartidaDescripcion, pCodigoPais, pPais, pCodigoUbigeo, pUbigeo, pDatoFiltro, pTipoDatoFiltro) {
        var vAnio = document.getElementById("FIL_anioInicio").value;
        var vMesInicial = document.getElementById("FIL_anioInicio").value;
        var vMesFin = document.getElementById("FIL_anioInicio").value;
        //var vCodigoUbigeo = document.getElementById("REG_departamento").value;

        var vSeparador = SEPARADOR;
        var vTrama = "";
        vTrama = vTrama +
            pPartida + vSeparador +
            pPartidaDescripcion + vSeparador +
            pCodigoPais + vSeparador +
            pPais + vSeparador +
            pCodigoUbigeo + vSeparador +
            pUbigeo + vSeparador +
            pDatoFiltro + vSeparador +
            pTipoDatoFiltro + vSeparador +
            vAnio + vSeparador +
            vMesInicial + vSeparador +
            vMesFin;

        return encodeURIComponent(vTrama);
    }


    fnDevolverSearch02(pDatoFiltro, pTipoDatoFiltro) {
        var vSeparador = SEPARADOR;
        var vTrama = "";
        vTrama = vTrama +
            pDatoFiltro + vSeparador +
            pTipoDatoFiltro;

        return encodeURIComponent(vTrama);
    }


    fnDevolver(pCodigoPais, pPais, pCodigoUbigeo, pUbigeo, pDatoFiltro, pTipoDatoFiltro, pAnio, pMesInicial, pMesfin) {
        var vSeparador = SEPARADOR;
        var vTrama = "";
        vTrama = vTrama +
            pCodigoPais + vSeparador +
            pPais + vSeparador +
            pCodigoUbigeo + vSeparador +
            pUbigeo + vSeparador +
            pDatoFiltro + vSeparador +
            pTipoDatoFiltro + vSeparador +
            pAnio + vSeparador +
            pMesInicial + vSeparador +
            pMesfin;

        return encodeURIComponent(vTrama);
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
            var vUSUARIO = datosSession.username;
            var vCODIGO_OPCION = "REPORTES";
            var vCODIGO_PAGINA = "EXP_EVOLUCION_PAIS";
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
            // ReactGA.initialize(CodigoGoogleAnalytics);
            // ReactGA.pageview(window.location.pathname + window.location.search + vUSUARIO);

            FN_GENERA_AUDITORIA(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);

            var vURL = decodeURIComponent(this.props.location.search.substring(1));
            let dataPage = FN_DEVOLVER_OBJ_PARAM(vURL);
            debugger
            var paramsUrl = {
                filtro_anio: dataPage.pAnio
                , filtro_anioinicio: dataPage.pAnioInicioFiltro == undefined ? String(ACTUALIZADO_AL_ANIO) : dataPage.pAnioInicioFiltro
                , filtro_aniofin: dataPage.pAnioFinFiltro == undefined ? String(ACTUALIZADO_AL_ANIO) : dataPage.pAnioFinFiltro
                , filtro_mesinicio: (dataPage.pMesInicioFiltro == "" || dataPage.pMesInicioFiltro == undefined) ? dataDEFAULT.MES_INICIO : dataPage.pMesInicioFiltro
                , filtro_mesfin: (dataPage.pMesFinFiltro == "" || dataPage.pMesFinFiltro == undefined) ? ACTUALIZADO_AL_MES_F : dataPage.pMesFinFiltro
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
                , filtro_pais: dataPage.pPaisFiltro == undefined ? "" : dataPage.pPaisFiltro
                , filtro_pais_descripcion: dataPage.pPaisDescripcionFiltro == undefined ? "" : dataPage.pPaisDescripcionFiltro

                , filtro_tipo_partida: dataPage.pTipoPartida == undefined ? "" : dataPage.pTipoPartida
                , filtro_tipo_partida_descripcion: dataPage.pTipoPartidaDescripcion == undefined ? "" : dataPage.pTipoPartidaDescripcion

                , filtro_ubigeo: (dataPage.pUbigeo == "" || dataPage.pUbigeo == undefined) ? "00" : dataPage.pUbigeo
                , filtro_ubigeodescripcion: dataPage.pUbigeoDescripcion
                , filtro_opcion: dataPage.pOpcionFiltroData
                , filtro_opcion_data: dataPage.pOpcionFiltroData
                , filtro_page_nivel: dataPage.pPageNivel == undefined ? 0 : dataPage.pPageNivel
                , filtro_page_path: dataPage.pPagePath == undefined ? "detEvolucionPais" : FN_DEVOLVER_PATH_PARAM(dataPage.pPagePath, "detEvolucionPais", dataPage.pPageNivel, dataPage.pPageDireccion)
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

            // let vParameter = this.state.valoresURL[0].isParameterURL; 
            // if (vParameter) {
            //     this.fnConsultarFiltros(1, "I");
            // }

            setTimeout(function () {
                /* Ponga todo su código aquí, que desea ejecutar después de un tiempo de retraso. */
                /* alert("La alerta se muestra después de 5 segundos de retraso.") */
            }, 5000);

            fnRegistrarAuditoriaGlobal(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);
            this.fnObtenerParametroMsgGeneralReporte();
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

        const url = `${API_URL}Exportaciones/ExportacionEvolucionPaisListar`;

        var vMesInicial = this.state.paramsUrl.filtro_mesinicio; //this.state.valoresURL[0].MesInicialURL;
        var vMesFinal = this.state.paramsUrl.filtro_mesfin; // this.state.valoresURL[0].MesFinalURL;
        var vAnioInicial = this.state.paramsUrl.filtro_anioinicio; //this.state.valoresURL[0].AnioInicialURL;
        var vAnioFinal = this.state.paramsUrl.filtro_aniofin; //this.state.valoresURL[0].AnioFinalURL;
        var vCodigoPais = this.state.paramsUrl.filtro_pais; //this.state.valoresURL[0].CodigoPaisURL;
        var jPais = "";
        var vPais = this.state.paramsUrl.filtro_pais_descripcion; //this.state.valoresURL[0].DescripcionPaisURL;
        var vTipoPartida = this.state.paramsUrl.filtro_tipo_partida;//this.state.valoresURL[0].TipoPartidaURL;
        var vUbigeo = this.state.paramsUrl.filtro_ubigeo;
        var vExportacionExcel = "N";

        if (tipo == "C") {
            this.setState({ ValorOpcion: MOSTRAR_REGISTROS_DEF });
            // vMesInicial = document.getElementById("FIL_mesInicio").value;
            // vMesFinal = document.getElementById("FIL_mesFin").value;
            // vAnioInicial = document.getElementById("FIL_anioInicio").value;
            // vAnioFinal = document.getElementById("FIL_anioFin").value;
            // vCodigoPais = document.getElementById("FIL_Pais").value;
            // jPais = document.getElementById("FIL_Pais");
            // vPais = jPais.options[jPais.selectedIndex].text;
            // vTipoPartida = document.getElementById("FIL_tipoPartida").value;
        }

        if (vCodigoPais == "") {
            alert("Debe seleccionar un país...");
            return;
        }

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                CodigoPaisConsulta: vCodigoPais,
                TipoPartida: vTipoPartida,
                Mes1Consulta: vMesInicial,
                Mes2Consulta: vMesFinal,
                Anio1Consulta: vAnioInicial,
                Anio2Consulta: vAnioFinal,
                CodigoUbigeo: vUbigeo,
                ExportacionExcel: vExportacionExcel
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {
                this.setState({
                    resultado: datos.data.vResult
                    , resultadoTotales: datos.data.vResultTotales
                });

                this.setState({ dCodigoPais: vCodigoPais });
                this.setState({ dPais: vPais });
                this.setState({ dTipoPartida: vTipoPartida });
                this.setState({ dAnioInicial: vAnioInicial });
                // this.setState({dAnio: vAnioInicial});
                // this.setState({dMesInicial: vMesInicial});
                // this.setState({dMesFin: vMesFinal});
                // this.setState({dDatoFiltro: vDatoFiltro});
                // this.setState({dTipoDatoFiltro: vTipoDatoFiltro});

                if (this.state.resultado.length > 0) {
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
                    this.fnCalcularToTalXPFobVar();
                    this.setState({ Lista: this.state.ListaParcial });
                }
                else {
                    this.setState({ Ocultar: "true" });
                    alert(this.state.msgGeneralReporte);
                }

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
        this.fnCalcularToTalXPFobVar();
        this.setState({ Lista: this.state.ListaParcial });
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


    fnDevolverSearch02(pCodigoPais) {
        var vSeparador = SEPARADOR;
        var vTrama = "";
        vTrama = vTrama +
            pCodigoPais;

        return encodeURIComponent(vTrama);
    }


    fnDevolverSearch03(pCodigoPais, pPais, pCodigoUbigeo, pUbigeo, pParametro01, pParametro02, pAnio) {

        var vURL = decodeURIComponent(this.props.location.search.substring(1));

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnio, pAnio.substr(0, 4));

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnioInicioFiltro, this.state.paramsUrl.filtro_anioinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnioFinFiltro, this.state.paramsUrl.filtro_aniofin);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesInicioFiltro, this.state.paramsUrl.filtro_mesinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesFinFiltro, this.state.paramsUrl.filtro_mesfin);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iUbigeo, this.state.paramsUrl.filtro_ubigeo);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iUbigeoDescripcion, this.state.paramsUrl.filtro_ubigeodescripcion);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisFiltro, this.state.paramsUrl.filtro_pais);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisDescripcionFiltro, this.state.paramsUrl.filtro_pais_descripcion);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFiscal, this.state.paramsUrl.filtro_fiscal);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iTipoPartida, this.state.paramsUrl.filtro_tipo_partida);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iTipoPartidaDescripcion, this.state.paramsUrl.filtro_tipo_partida_descripcion);


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageNivel, parseInt(this.state.paramsUrl.filtro_page_nivel, 0) + 1);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPagePath, this.state.paramsUrl.filtro_page_path);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageDireccion, dataURL.DIRECCION_SIGUIENTE);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFlagEmpresa, this.state.paramsUrl.flag_empresa);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iFlagPartida, this.state.paramsUrl.flag_partida);

        return encodeURIComponent(vURL);



        // let vA1AnioInicial = document.getElementById("FIL_anioInicio").value;
        // let vA1AnioFinal = document.getElementById("FIL_anioFin").value;
        // let vA1MesInicial = document.getElementById("FIL_mesInicio").value;
        // let vA1MesFin = document.getElementById("FIL_mesFin").value;
        // let vA1CodigoPais = document.getElementById("FIL_Pais").value;
        // let vA1DescripcionPais = pPais;
        // let vA1TipoPartida = document.getElementById("FIL_tipoPartida").value;
        // let vA1DescPartida = "";

        // let vAnio = vA1AnioFinal;
        // let vMesInicial = vA1MesInicial;
        // let vMesFin = vA1MesFin;
        // let vCodigoPais = vA1CodigoPais;
        // let vDescripcionPais = vA1DescripcionPais;
        // let vCodigoUbigeo = "00";
        // let vDescripcionUbigeo = "";

        // let vSeparador = SEPARADOR;
        // var vTrama = "";

        // vTrama = vTrama +
        //     vA1AnioInicial + vSeparador +
        //     vA1AnioFinal + vSeparador +
        //     vA1MesInicial + vSeparador +
        //     vA1MesFin + vSeparador +
        //     vA1CodigoPais + vSeparador +
        //     vA1DescripcionPais + vSeparador +
        //     vA1TipoPartida + vSeparador +
        //     vA1DescPartida + vSeparador +
        //     //filtros para la siguiente vista
        //     vAnio + vSeparador +
        //     vMesInicial + vSeparador +
        //     vMesFin + vSeparador +
        //     vCodigoPais + vSeparador +
        //     vDescripcionPais + vSeparador +
        //     vCodigoUbigeo + vSeparador +
        //     vDescripcionUbigeo;

        // return encodeURIComponent(vTrama);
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

    fnChangeControl(e) {
        let datafilter = this.state.paramsUrl;
        if (e.target.id == "FIL_anioInicio")
            datafilter.filtro_anioinicio = e.target.value;
        if (e.target.id == "FIL_anioFin")
            datafilter.filtro_aniofin = e.target.value;
        else if (e.target.id == "FPB_periodo")
            datafilter.filtro_periodo = e.target.value;
        else if (e.target.id == "FIL_mesInicio")
            datafilter.filtro_mesinicio = e.target.value;
        else if (e.target.id == "FIL_mesFin")
            datafilter.filtro_mesfin = e.target.value;
        else if (e.target.id == "FIL_Pais") {
            datafilter.filtro_pais = e.target.value;
            datafilter.filtro_pais_descripcion = e.target.options[e.target.selectedIndex].text;
        }
        else if (e.target.id == "FIL_tipoPartida") {
            datafilter.filtro_tipo_partida = e.target.value;
            datafilter.filtro_tipo_partida_descripcion = e.target.options[e.target.selectedIndex].text;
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

    render() {

        var sCodigoPais = this.state.dCodigoPais;
        var sPais = this.state.dPais;
        var sCodigoUbigeo = "00";
        var sUbigeo = "Todos los departamentos";
        var sParametro01 = this.state.dTipoPartida;
        var sParametro02 = this.state.dAnioInicial;
        var sCol3 = this.state.col3;
        var sCol5 = this.state.col5;
        var sAnio = this.state.dAnio;
        var sMesInicial = this.state.dMesInicial;
        var sMesFin = this.state.dMesFin;
        var sDatoFiltro = this.state.dDatoFiltro;
        var sTipoDatoFiltro = this.state.dTipoDatoFiltro;
        var sRegistrosMostrados = this.state.dRegistrosMostrados;
        var sRegresar = this.state.dRegresar;
        let URL_OLD = FN_DEVOLVER_PATH_URL(this.state.paramsUrl.filtro_page_path, parseInt(this.state.paramsUrl.filtro_page_nivel, 0) - 1)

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
                                    {/* <h1 className="m-0 text-dark">Detalle de Exportacion por:</h1> */}
                                    {/* <h1 className="m-0 text-dark">Detalle de Exportacion</h1> */}
                                    <h1 style={{ fontSize: '22px' }} className="m-0 text-dark">Evolución de las exportaciones por País</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Estadísticas de Exportación</li>
                                        <li className="breadcrumb-item active">Evolución por País</li>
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
                            <Filtro fnChangeControl={this.fnChangeControl} paramsUrl={this.state.paramsUrl} ValoresURL={this.state.valoresURL[0]} />

                            <form>

                                <div className="form-group text-center mt-4">
                                    <button type="button" className="btn btn-danger" id="FPB_consultar" onClick={() => this.fnConsultarFiltros(1, "C")} ><i className="fas fa-search"></i> Consultar</button>
                                    &nbsp;&nbsp;
                                    <label
                                        id="paramsAudit"
                                        vUSUARIO={this.state.audit.vUSUARIO}
                                        vCODIGO_OPCION={this.state.audit.vCODIGO_OPCION}
                                        vCODIGO_PAGINA={this.state.audit.vCODIGO_PAGINA}
                                        vCODIGO_SUBPAGINA={this.state.audit.vCODIGO_SUBPAGINA}
                                        vEVENTO={EVENTO_EXPORTAR_A_EXCEL}
                                        vURL={this.state.audit.vURL}
                                        hidden={this.state.Ocultar}>
                                        <ReactHTMLTableToExcel className="btn btn-success" table="tblEvolucionPais" filename="RptExpEvolucionPais" sheet="Sheet" buttonText="Exportar a Excel" />
                                    </label>
                                </div>

                                <hr />
                                {/* <hr style={{ border: '1px solid' }} /> */}
                                <div className="row">

                                    {/* <div className="row col-sm-3">
                                        &nbsp;&nbsp;
                                        <p className="float-sm-right">&nbsp;&nbsp;&nbsp;<Link style={{ textDecoration: 'underline', fontWeight: 'bold', fontSize: '15px', fontFamily:'Helvetica' }} to={{ pathname: "/expExploracionPaisSearch", search: this.fnDevolverSearch02(`${sDatoFiltro}`,`${sTipoDatoFiltro}`)}}>{sRegresar}</Link></p>                                                                                                            
                                    </div>    
                                    <div className="row col-sm-3">
                                        &nbsp;&nbsp;&nbsp;&nbsp;
                                        <p className="float-sm-right">&nbsp;&nbsp;&nbsp;&nbsp;<Link style={{ borderBottom: '1px solid currentColor' }} to={{ pathname: "/detExploracionPaisEmp", search: this.fnDevolver(`${sCodigoPais}`,`${sPais}`,`${sCodigoUbigeo}`,`${sUbigeo}`,`${sDatoFiltro}`,`${sTipoDatoFiltro}`,`${sAnio}`,`${sMesInicial}`,`${sMesFin}`) }}  >Ver por Empresas</Link></p>                             
                                    </div>    */}

                                </div>

                                <div id="div_puntonavegacion" className="estilo_navegacion">
                                    <b>País :</b>&nbsp;{sCodigoPais} | {sPais}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                    <b><Link style={{ borderBottom: '1px solid currentColor' }} to={{ pathname: "/impExploracionPaisInformacion", search: this.fnDevolverSearch02(`${sCodigoPais}`) }}  >Ver información país </Link></b>


                                </div>

                                {/* <hr style={{ border: '1px solid' }} /> */}
                                <hr />

                                <div className="form-group row" hidden={this.state.Ocultar} >
                                    <label ><span className="label-red">Seleccionar cantidad de registros</span></label>
                                    <select name="FEE_NumeroRegistros" id="FEE_NumeroRegistros" value={this.state.ValorOpcion} className="selectReg" onChange={this.fnMostrarRegistros}>
                                        {this.state.MostrarRegistros.map(registro => <option key={registro.VALOR} value={registro.VALOR}>{registro.TEXTO}</option>)}
                                    </select>
                                </div>

                                <div className="table-responsive" id="resultadoBusqueda" hidden={this.state.Ocultar}>

                                    <table id="tblEvolucionPais" className="table table-bordered">

                                        <table className="table table-bordered">
                                            <thead>
                                                <tr key="">
                                                    <th scope="col">#</th>
                                                    <th scope="col">Tipo</th>
                                                    <th scope="col">Año</th>
                                                    <th scope="col">Numero de Partidas</th>
                                                    <th scope="col">Número de Empresas</th>
                                                    <th scope="col">Peso Neto Kg.</th>
                                                    <th scope="col" onClick={() => this.sortBy5('FOB')}><Link>{sCol5}</Link></th>
                                                    <th scope="col">VAR % {this.state.AnioInicial + "/" + this.state.AnioFinal}</th>
                                                </tr>

                                            </thead>
                                            <tbody>

                                                {this.state.Lista.map(resu =>
                                                    <tr key={resu.INDICE}>
                                                        <td className="">{resu.INDICE}</td>
                                                        <td className="">{resu.TIPO}</td>
                                                        <td className="">{resu.ANIO}</td>
                                                        <td> <Link to={{ pathname: "/detExploracionPaisPart", search: this.fnDevolverSearch03(`${sCodigoPais}`, `${sPais}`, `${sCodigoUbigeo}`, `${sUbigeo}`, `${sParametro01}`, `${sParametro02}`, `${resu.ANIO}`) }}  >{resu.NPARTIDAS}</Link></td>
                                                        <td> <Link to={{ pathname: "/detExploracionPaisEmp", search: this.fnDevolverSearch03(`${sCodigoPais}`, `${sPais}`, `${sCodigoUbigeo}`, `${sUbigeo}`, `${sParametro01}`, `${sParametro02}`, `${resu.ANIO}`) }}  >{resu.NDOCUMENTOS}</Link></td>
                                                        <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.PESONETO, 2, "N")}</td>
                                                        <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.FOB, 2, "N")}</td>
                                                        <td className="table_td_right">{FN_FORMATEAR_NUMERO_VAR_FOB(resu.VALOR_FOB_VAR)}</td>
                                                    </tr>
                                                )}

                                            </tbody>

                                            <tfoot>

                                                {this.state.resultadoTotales.map(resuTotal =>
                                                    <tr key={resuTotal.INDICE}>
                                                        <td className="table_td_text" colSpan="5">MOSTRADOS {sRegistrosMostrados} REGISTROS DE {resuTotal.TOTAL_REGISTROS}</td>
                                                        <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTALXP_PESONETO, 2, "N")}</td>
                                                        <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTALXP_FOB, 2, "N")}</td>
                                                        <td className="table_td_right2"></td>
                                                    </tr>
                                                )}

                                                {this.state.resultadoTotales.map(resuTotal =>
                                                    <tr key={resuTotal.INDICE}>
                                                        <td className="table_td_text" colSpan="5">TOTAL DE LOS {resuTotal.TOTAL_REGISTROS} REGISTROS</td>
                                                        <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTAL_PESONETO, 2, "N")}</td>
                                                        <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTAL_FOB, 2, "N")}</td>
                                                        <td className="table_td_right2">{(resuTotal.TOTAL_FOB_VAR)}</td>
                                                    </tr>
                                                )}

                                            </tfoot>
                                        </table>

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

