import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, dataDEFAULT, dataURL, FN_UPDATE_OBJ_PARAM, FN_DEVOLVER_OBJ_PARAM, FN_DEVOLVER_PATH_PARAM, FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, FN_GENERA_AUDITORIA, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES_F, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_ANIO, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, API_URL, SEPARADOR, FN_FORMATEAR_NUMERO, MOSTRAR_REGISTROS, MOSTRAR_REGISTROS_DEF, NP1ESTILOS, FN_RECUPERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03, FN_FORMATEAR_NUMERO_VAR_FOB } from '../../Constantes';
import Filtro from '../Filtros/FiltroExpNuevasPais';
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
var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
//ReactGA.initialize('UA-8757140-5');
// ReactGA.initialize(CodigoGoogleAnalytics);
// ReactGA.pageview(window.location.pathname);

export default class DetalleNuevasPais extends React.Component {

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
            , dContribucion_PesoNeto: ""
            , dContribucion_ValorFOB: ""
            , dAMPesoNeto: ""
            , dAMValorFOB: ""
            , dTOTALPesoNeto: ""
            , dTOTALValorFOB: ""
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
            , valoresURL: [{
                CodigoPaisURL: ""
                , PaisURL: ""
                , CodigoUbigeoURL: ""
                , UbigeoURL: ""
                , DatoFiltroURL: ""
                , TipoDatoFiltroURL: ""
                , AnioURL: ""
                , MesInicialURL: ""
                , MesFinURL: ""
            }]
            , msgGeneralReporte: ''
            , dAMValorFOBVAR: ''
            , dTOTALValorFOBVAR: ''
            , dContribucion_ValorFOBVAR: ''
            , paramsUrl: {}
            , audit: {}
        }
        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnDevolverSearch = this.fnDevolverSearch.bind(this);
        this.fnChangeControl = this.fnChangeControl.bind(this);

        // var vURL = this.props.url;
        // var vValores = vURL.split(SEPARADOR);
        // if (vValores.length == 9) {
        //     this.state.valoresURL[0].CodigoPaisURL = vValores[0];
        //     this.state.valoresURL[0].PaisURL = vValores[1];
        //     this.state.valoresURL[0].CodigoUbigeoURL = vValores[2];
        //     this.state.valoresURL[0].UbigeoURL = vValores[3];
        //     this.state.valoresURL[0].DatoFiltroURL = vValores[4];
        //     this.state.valoresURL[0].TipoDatoFiltroURL = vValores[5];
        //     this.state.valoresURL[0].AnioURL = vValores[6];
        //     this.state.valoresURL[0].MesInicialURL = vValores[7];
        //     this.state.valoresURL[0].MesFinURL = vValores[8];
        // }

        // this.setState({ dCodigoPais: this.state.valoresURL[0].CodigoPaisURL });
        // this.setState({ dPais: this.state.valoresURL[0].PaisURL });
    }

    fnDevolverSearch(pCodigoPais, pPais, pAnio, pMesInicial, pMesFin, pIndicador) {
        // var vAnio = document.getElementById("FIL_anioInicio").value;
        // var vMesInicial = document.getElementById("FIL_anioInicio").value;
        // var vMesFin = document.getElementById("FIL_anioInicio").value;
        // let urlPag = "/detNuevasPais";

        // var vSeparador = SEPARADOR;
        // var vTrama = "";
        // vTrama = vTrama +
        //     pCodigoPais + vSeparador +
        //     pPais + vSeparador +
        //     pAnio + vSeparador +
        //     pMesInicial + vSeparador +
        //     pMesFin + vSeparador +
        //     pIndicador + vSeparador +
        //     urlPag;

        // return encodeURIComponent(vTrama);

        var vURL = decodeURIComponent(this.props.location.search.substring(1));


        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisFiltro, pCodigoPais);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPaisDescripcionFiltro, pPais);

        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iAnio, this.state.paramsUrl.filtro_anio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesInicioFiltro, this.state.paramsUrl.filtro_mesinicio);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iMesFinFiltro, this.state.paramsUrl.filtro_mesinicio);




        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageNivel, parseInt(this.state.paramsUrl.filtro_page_nivel, 0) + 1);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPagePath, this.state.paramsUrl.filtro_page_path);
        vURL = FN_UPDATE_OBJ_PARAM(vURL, dataURL.iPageDireccion, dataURL.DIRECCION_SIGUIENTE);
        return encodeURIComponent(vURL);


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
            var vCODIGO_PAGINA = "EXP_NUEVAS_PAIS";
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
                , filtro_aniofin: dataPage.pAnioFinFiltro
                , filtro_mesinicio: (dataPage.pMesInicioFiltro == "" || dataPage.pMesInicioFiltro == undefined) ? "01" : dataPage.pMesInicioFiltro
                , filtro_mesfin: (dataPage.pMesFinFiltro == "" || dataPage.pMesFinFiltro == undefined) ? ACTUALIZADO_AL_MES_F : dataPage.pMesFinFiltro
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


                , filtro_pais: dataPage.pPaisFiltro
                , filtro_pais_descripcion: dataPage.pPaisDescripcionFiltro

                , filtro_ubigeo: dataPage.pUbigeo
                , filtro_ubigeodescripcion: dataPage.pUbigeoDescripcion
                , filtro_opcion: dataPage.pOpcionFiltroData
                , filtro_opcion_data: dataPage.pOpcionFiltroData
                , filtro_page_nivel: dataPage.pPageNivel == undefined ? 0 : dataPage.pPageNivel
                , filtro_page_path: dataPage.pPagePath == undefined ? "detNuevasPais" : FN_DEVOLVER_PATH_PARAM(dataPage.pPagePath, "detNuevasPais", dataPage.pPageNivel, dataPage.pPageDireccion)
                , filtro_page_direccion: dataPage.pPageDireccion
                , flag_partida: (dataPage.pFlagPartida == undefined) ? false : dataPage.pFlagPartida
                , flag_empresa: (dataPage.pFlagEmpresa == undefined) ? false : dataPage.pFlagEmpresa
            }
            this.setState({
                paramsUrl, audit
            }, async () => {
                // if (vURL)
                //     this.fnConsultarFiltros("1", "I");
            });

            setTimeout(function () {
                /* Ponga todo su código aquí, que desea ejecutar después de un tiempo de retraso. */
                /* alert("La alerta se muestra después de 5 segundos de retraso.") */
            }, 5000);

            this.fnRegistrarAuditoria(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);
            this.fnObtenerParametroMsgGeneralReporte();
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

    fnConsultarFiltros = (pPaginacion, tipo, params) => {
        if (params != 'init')
            fnRegistrarAuditoriaConsulta(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_BUSCAR, this.state.paramsUrl);

        this.state.Lista = [];
        this.state.ListaParcial = [];

        const url = `${API_URL}Exportaciones/ExportacionNuevoPaisListar`;

        var vMesInicial = this.state.paramsUrl.filtro_mesinicio; //document.getElementById("FIL_mesInicio").value;
        var vMesFinal = this.state.paramsUrl.filtro_mesfin; //document.getElementById("FIL_mesFin").value;
        var vAnioInicial = this.state.paramsUrl.filtro_anio; //document.getElementById("FIL_anioInicio").value;
        var vExportacionExcel = "N";

        if (tipo == "C") {
            this.setState({ ValorOpcion: MOSTRAR_REGISTROS_DEF });
            // vMesInicial = document.getElementById("FIL_mesInicio").value;
            // vMesFinal = document.getElementById("FIL_mesFin").value;
            // vAnioInicial = document.getElementById("FIL_anioInicio").value;
            // jPais = document.getElementById("FIL_Pais");
            // vPais = jPais.options[jPais.selectedIndex].text; 
        }

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                Anio1Consulta: vAnioInicial,
                Mes1Consulta: vMesInicial,
                Mes2Consulta: vMesFinal,
                ExportacionExcel: vExportacionExcel
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {
                this.setState({
                    resultado: datos.data.vResult
                    , resultadoTotales: datos.data.vResultTotales
                });

                // this.setState({dDatoFiltro: vDatoFiltro});
                // this.setState({dTipoDatoFiltro: vTipoDatoFiltro});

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

                    if (this.state.resultadoTotales[0].TOTAL_REGISTROS > parseInt(this.state.ValorOpcion))
                        vTOTALREGISTROS = parseInt(this.state.ValorOpcion);
                    else
                        vTOTALREGISTROS = this.state.resultadoTotales[0].TOTAL_REGISTROS;

                    this.setState({ dRegistrosMostrados: vTOTALREGISTROS });

                    for (let i = 0; i < vTOTALREGISTROS; i++) {
                        var sRes = this.state.resultado[i];
                        vPESONETO = parseFloat(vPESONETO) + this.state.resultado[i].PESONETO;
                        vFOB = parseFloat(vFOB) + this.state.resultado[i].FOB;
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
                var sRes = this.state.resultado[i];
                vPESONETO = parseFloat(vPESONETO) + this.state.resultado[i].PESONETO;
                vFOB = parseFloat(vFOB) + this.state.resultado[i].FOB;
                this.state.ListaParcial.push(sRes);
            }
        }

        if (sCantidadRegistros < sTotalRegistros) {
            this.setState({ dRegistrosMostrados: sCantidadRegistros });

            for (let i = 0; i < sCantidadRegistros; i++) {
                var sRes = this.state.resultado[i];
                vPESONETO = parseFloat(vPESONETO) + this.state.resultado[i].PESONETO;
                vFOB = parseFloat(vFOB) + this.state.resultado[i].FOB;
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
        let result = ((sumaVarFobAnio / sumaVarFobAnioAnt - 1) * 100).toFixed(2);
        this.state.resultadoTotales[0].TOTALXP_FOB_VAR = !isFinite(result) ? 9999.99 : result;
    }

    fnChangeControl(e) {
        let datafilter = this.state.paramsUrl;
        if (e.target.id == "FIL_anioInicio")
            datafilter.filtro_anio = e.target.value;
        if (e.target.id == "FIL_anioinicio")
            datafilter.filtro_anioinicio = e.target.value;
        if (e.target.id == "FIL_aniofin")
            datafilter.filtro_aniofin = e.target.value;
        else if (e.target.id == "FPB_periodo")
            datafilter.filtro_periodo = e.target.value;
        else if (e.target.id == "FIL_mesInicio")
            datafilter.filtro_mesinicio = e.target.value;
        else if (e.target.id == "FIL_mesFin")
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
        var sAnio = this.state.dAnio;
        var sMesInicial = this.state.dMesInicial;
        var sMesFin = this.state.dMesFin;
        var sIndicador = "DetNuePais";

        var sDatoFiltro = this.state.dDatoFiltro;
        var sTipoDatoFiltro = this.state.dTipoDatoFiltro;
        var sRegistrosMostrados = this.state.dRegistrosMostrados;
        var sRegresar = this.state.dRegresar;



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
                                    <h1 style={{ fontSize: '22px' }} className="m-0 text-dark">Nuevas Países que están exportando</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Estadísticas de Exportación</li>
                                        <li className="breadcrumb-item active">Nuevas Países</li>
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
                                        vURL={this.state.audit.vURL} hidden={this.state.Ocultar}>
                                        <ReactHTMLTableToExcel className="btn btn-success" table="tblNuevasPais" filename="RptNuevasPais" sheet="Sheet" buttonText="Exportar a Excel" />
                                    </label>
                                </div>

                                <hr hidden={this.state.Ocultar} />
                                {/* <hr style={{ border: '1px solid' }} /> */}

                                {/* <div id="div_puntonavegacion" className="estilo_navegacion">
                                       <b>País :</b>&nbsp;{sCodigoPais} | {sPais}&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                       <b><Link style={{ borderBottom: '1px solid currentColor' }} to={{ pathname: "/detExploracionPaisEmp", search: this.fnDevolver(`${sDatoFiltro}`,`${sDatoFiltro}`,`${sDatoFiltro}`,`${sDatoFiltro}`,`${sDatoFiltro}`,`${sTipoDatoFiltro}`,`${sAnio}`,`${sMesInicial}`,`${sMesFin}`) }}  >Ver inforamcion país </Link></b>                                                                                    
                                </div> */}

                                {/* <hr style={{ border: '1px solid' }} /> */}
                                {/* <hr/> */}

                                <div className="form-group row" hidden={this.state.Ocultar} >
                                    <label ><span className="label-red">Seleccionar cantidad de registros</span></label>
                                    <select name="FEE_NumeroRegistros" id="FEE_NumeroRegistros" value={this.state.ValorOpcion} className="selectReg" onChange={this.fnMostrarRegistros}>
                                        {this.state.MostrarRegistros.map(registro => <option key={registro.VALOR} value={registro.VALOR}>{registro.TEXTO}</option>)}
                                    </select>
                                </div>

                                <hr hidden={this.state.Ocultar} />

                                <div className="table-responsive" id="resultadoBusqueda" hidden={this.state.Ocultar}>

                                    <table id="tblNuevasPais" className="table table-bordered">

                                        <table className="table table-bordered">
                                            <thead>
                                                <tr key="">
                                                    <th scope="col">#</th>
                                                    <th scope="col">Año</th>
                                                    <th scope="col">Código</th>
                                                    <th scope="col">País</th>
                                                    <th scope="col">Peso Neto Kg.</th>
                                                    <th scope="col" onClick={() => this.sortBy5('FOB')}><Link>{sCol5}</Link></th>
                                                    <th scope="col">VAR % {sAnio != '' ? (sAnio + "/" + (Number(sAnio) - 1)) : ""}</th>
                                                </tr>

                                            </thead>
                                            <tbody>

                                                {this.state.Lista.map(resu =>
                                                    <tr key={resu.INDICE}>
                                                        <td className="">{resu.INDICE}</td>
                                                        <td className="">{resu.ANIO}</td>
                                                        <td> <Link to={{ pathname: "/detRankingEmpresa", search: this.fnDevolverSearch(`${resu.CODIGO_PAIS}`, `${resu.PAIS}`, `${sAnio}`, `${sMesInicial}`, `${sMesFin}`, `${sIndicador}`) }} >{resu.CODIGO_PAIS}</Link></td>
                                                        <td className="">{resu.PAIS}</td>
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

