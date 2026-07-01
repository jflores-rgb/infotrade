import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_ANIO, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, API_URL, SEPARADOR, FN_FORMATEAR_NUMERO, MOSTRAR_REGISTROS, MOSTRAR_REGISTROS_DEF, NP1ESTILOS, FN_RECUPERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03 } from '../../Constantes';
import Filtro from '../Filtros/FiltroExpExploracionNavCapEmp';
import HeaderReportesB from '../Comunes/HeaderReportesB';
import FooterSesion from '../Comunes/FooterSesion';
import MenuLateral from '../Comunes/MenuLateral';
import TituloData from '../Comunes/TituloData';
import ParamsData from '../Comunes/Params';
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

export default class DetalleExploracionNavhs6Part extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            resultado: []
            , resultadoTotales: []
            , Lista: []
            , ListaParcial: []
            , data: []
            , MostrarRegistros: []
            , ValorOpcion: ""
            , Ocultar: "true"
            , dRegresar: "Volver >>>"
            , dNumeroDocumento: ""
            , dRazonSocial: ""
            , dCodigoPais: ""
            , dCapitulo: ""
            , dCapituloDescripcion: ""
            , dSubCapitulo: ""
            , dSubCapituloDescripcion: ""
            , dCodigoHS: ""
            , dCodigoHSDescripcion: ""
            , dMesInicial: ""
            , dMesFin: ""
            , dAnio: ""
            , col3: "Descripción Partida▲"
            , col5: "Valor FOB USD▼"
            , dRegistrosMostrados: 0
            , valoresURL: [{
                CodigoPaisURL: ""
                , CapituloURL: ""
                , CapituloDescripcionURL: ""
                , SubCapituloURL: ""
                , SubCapituloDescripcionURL: ""
                , CodigoHSURL: ""
                , CodigoHSDescripcionURL: ""
                , AnioURL: ""
                , MesInicialURL: ""
                , MesFinURL: ""
            }]
            , msgGeneralReporte: ''
            , audit: {}
        }
        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnExportaDatos = this.fnExportaDatos.bind(this);

        var vURL = decodeURIComponent(this.props.location.search.substring(1));
        var vValores = vURL.split(SEPARADOR);
        if (vValores.length == 10) {
            this.state.valoresURL[0].CodigoPaisURL = vValores[0];
            this.state.valoresURL[0].CapituloURL = vValores[1];
            this.state.valoresURL[0].CapituloDescripcionURL = vValores[2];
            this.state.valoresURL[0].SubCapituloURL = vValores[3];
            this.state.valoresURL[0].SubCapituloDescripcionURL = vValores[4];
            this.state.valoresURL[0].CodigoHSURL = vValores[5];
            this.state.valoresURL[0].CodigoHSDescripcionURL = vValores[6];
            this.state.valoresURL[0].AnioURL = vValores[7];
            this.state.valoresURL[0].MesInicialURL = vValores[8];
            this.state.valoresURL[0].MesFinURL = vValores[9];
        }

        // this.setState({dRuc: this.state.valoresURL[0].RucURL});
        // this.setState({dRazonSocial: this.state.valoresURL[0].RazonSocialURL});
        // this.setState({dMesInicial: this.state.valoresURL[0].MesInicialURL});
        // this.setState({dMesFin: this.state.valoresURL[0].MesFinURL});
        // this.setState({dAnio: this.state.valoresURL[0].AnioURL});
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
            var datosAuditoria = FN_RECUPERA_AUDITORIA();
            datosAuditoria.CODIGO_SUBPAGINA = "EXP_EJE_CODIGO_ARMONIZADO_PART";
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



            this.setState({
                audit
            }, async () => {
                this.fnObtenerParametroMsgGeneralReporte();
                this.fnConsultarFiltros("1", "I", 'init');
            });

            fnRegistrarAuditoriaGlobal(datosAuditoria.USUARIO, datosAuditoria.CODIGO_OPCION, datosAuditoria.CODIGO_PAGINA, datosAuditoria.CODIGO_SUBPAGINA);
        }
    }

    // fnRegistrarAuditoria(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA) 
    // {
    //   const url = `${API_URL}user/RegistrarAuditoria`;

    //   axios.post(url,
    //       {
    //             "UsuarioAuditoria": vUSUARIO
    //           , "CodigoOpcionAuditoria": vCODIGO_OPCION
    //           , "CodigoPaginaAuditoria": vCODIGO_PAGINA
    //           , "CodigoSubPaginaAuditoria": vCODIGO_SUBPAGINA
    //       }
    //       , { headers: { 'Accept': 'application/json' } })
    //       .then((data) => {

    //           if (data.data.CODIGO_ERROR == "0") 
    //           {
    //             // alert("Auditoria correcta...");
    //           }
    //       })
    //       .catch(function (error) {
    //           console.log(error);
    //           alert('Error de comunicación');
    //       });
    // }

    fnConsultarFiltros = (pPaginacion, tipo, params) => {
        if (params != 'init')
            fnRegistrarAuditoriaConsulta(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_BUSCAR, this.state.paramsUrl);

        this.state.Lista = [];
        this.state.ListaParcial = [];

        const url = `${API_URL}Exportaciones/ExportacionesExploracionSubCapituloArmonizadoPartidaListar`;
        var vCodigoPais = this.state.valoresURL[0].CodigoPaisURL;
        var vCodigoHS = this.state.valoresURL[0].CodigoHSURL;
        var vAnioInicial = this.state.valoresURL[0].AnioURL;
        var vMesInicial = this.state.valoresURL[0].MesInicialURL;
        var vMesFinal = this.state.valoresURL[0].MesFinURL;
        var vExportacionExcel = "N";

        var vCapitulo = this.state.valoresURL[0].CapituloURL;
        var vSubCapitulo = this.state.valoresURL[0].SubCapituloURL;
        var vCapituloDescripcion = this.state.valoresURL[0].CapituloDescripcionURL;
        var vSubCapituloDescripcion = this.state.valoresURL[0].SubCapituloDescripcionURL;
        var vCodigoHSDescripcion = this.state.valoresURL[0].CodigoHSDescripcionURL;

        if (tipo == "C") {
            this.setState({ ValorOpcion: MOSTRAR_REGISTROS_DEF });
            vCodigoPais = document.getElementById("REG_Pais").value;
            vAnioInicial = document.getElementById("FPB_anioinicio").value;
            vMesInicial = document.getElementById("FPB_mesinicio").value;
            vMesFinal = document.getElementById("FPB_mesfin").value;
        }

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                CodigoHS: vCodigoHS,
                CodigoPaisConsulta: vCodigoPais,
                Anio1Consulta: vAnioInicial,
                Mes1Consulta: vMesInicial,
                Mes2Consulta: vMesFinal,
                ExportacionExcel: vExportacionExcel
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {
                this.setState({
                    resultado: datos.data.vResult,
                    resultadoTotales: datos.data.vResultTotales
                });

                this.setState({ dCodigoPais: vCodigoPais });
                this.setState({ dCapitulo: vCapitulo });
                this.setState({ dSubCapitulo: vSubCapitulo });
                this.setState({ dCodigoHS: vCodigoHS });
                this.setState({ dCapituloDescripcion: vCapituloDescripcion });
                this.setState({ dSubCapituloDescripcion: vSubCapituloDescripcion });
                this.setState({ dCodigoHSDescripcion: vCodigoHSDescripcion });
                this.setState({ dAnio: vAnioInicial });
                this.setState({ dMesInicial: vMesInicial });
                this.setState({ dMesFin: vMesFinal });

                if (this.state.resultado.length > 0) {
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
        this.setState({ Lista: this.state.ListaParcial });
    }

    fnDevolver(pCodigoPais, pCapitulo, pCapituloDescripcion, pSubCapitulo, pSubCapituloDescripcion, pCodigoHS, pCodigoHSDescripcion, pAnio, pMesInicial, pMesfin) {
        var vSeparador = SEPARADOR;
        var vTrama = "";
        vTrama = vTrama +
            pCodigoPais + vSeparador +
            pCapitulo + vSeparador +
            pCapituloDescripcion + vSeparador +
            pSubCapitulo + vSeparador +
            pSubCapituloDescripcion + vSeparador +
            pCodigoHS + vSeparador +
            pCodigoHSDescripcion + vSeparador +
            pAnio + vSeparador +
            pMesInicial + vSeparador +
            pMesfin;

        return encodeURIComponent(vTrama);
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
        const url = `${API_URL}Exportaciones/ExportacionesExploracionSubCapituloArmonizadoPartidaListarExcel`;
        var vCodigoPais = this.state.valoresURL[0].CodigoPaisURL;
        var vCodigoHS = this.state.valoresURL[0].CodigoHSURL;
        var vAnioInicial = document.getElementById("FPB_anioinicio").value;
        var vMesInicial = document.getElementById("FPB_mesinicio").value;
        var vMesFinal = document.getElementById("FPB_mesfin").value;
        var vExportacionExcel = "S";

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                CodigoHS: vCodigoHS,
                CodigoPaisConsulta: vCodigoPais,
                Anio1Consulta: vAnioInicial,
                Mes1Consulta: vMesInicial,
                Mes2Consulta: vMesFinal,
                ExportacionExcel: vExportacionExcel
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {

                let data = datos.data.vResult;

                let dataRows = [];
                for (let i = 0; i < data.length; i++) {

                    dataRows.push({
                        INDICE: data[i].INDICE,
                        PARTIDA: data[i].PARTIDA,
                        DESCRIPCION: data[i].DESCRIPCION,
                        PESONETO: data[i].PESONETO,
                        FOB: data[i].FOB,
                    });
                }
                try {
                    json2excel({
                        data: dataRows,
                        name: 'RepNavhs6Part',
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

    render() {

        var sCol3 = this.state.col3;
        var sCol5 = this.state.col5;
        var sCodigoPais = this.state.dCodigoPais;
        var sCapitulo = this.state.dCapitulo;
        var sSubCapitulo = this.state.dSubCapitulo;
        var sCodigoHS = this.state.dCodigoHS;
        var sCapituloDescripcion = this.state.dCapituloDescripcion;
        var sSubCapituloDescripcion = this.state.dSubCapituloDescripcion;
        var sCodigoHSDescripcion = this.state.dCodigoHSDescripcion;
        var sAnio = this.state.dAnio;
        var sMesInicial = this.state.dMesInicial;
        var sMesFin = this.state.dMesFin;
        var sRegistrosMostrados = this.state.dRegistrosMostrados;
        var sRegresar = this.state.dRegresar;

        return (

            <React.Fragment>
                <HeaderReportesB></HeaderReportesB>
                <MenuLateral></MenuLateral>
                <section style={NP1ESTILOS} className="content-wrapper">
                    <div className="content-header">
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    {/* <h1 className="m-0 text-dark">Exploracion por :</h1> */}
                                    <h1 style={{ fontSize: '22px' }} className="m-0 text-dark">Exploración por Codigo Armonizado (Partida)</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Estadísticas de Exportación</li>
                                        <li className="breadcrumb-item active">Exploración por Capítulos</li>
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

                            <Filtro ValoresURL={this.state.valoresURL[0]} />

                            <form>

                                <div className="form-group text-center mt-4">
                                    <button type="button" className="btn btn-danger" id="FPB_consultar" onClick={() => this.fnConsultarFiltros(1, "C")} ><i className="fas fa-search"></i> Consultar</button>
                                    &nbsp;<button type="button" hidden={this.state.Ocultar} className="btn btn-success" onClick={this.fnExportaDatos}><i className="fas fa-download"></i> Exportar a Excel</button>
                                </div>

                                <hr />

                                <div className="row">
                                    <div className="row col-sm-12">
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                        <h3 style={{ fontWeight: 'bold', fontSize: '14px', fontFamily: 'Verdana' }}>HSCode actual : </h3> <p className="float-sm-right">&nbsp;&nbsp;&nbsp;{sCodigoHS}</p>
                                        <p className="float-sm-right">&nbsp;({sCodigoHSDescripcion})</p>
                                        <p className="float-sm-right">&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;<Link style={{ borderBottom: '1px solid currentColor' }} to={{ pathname: "/detExploracionNavhs6", search: this.fnDevolver(`${sCodigoPais}`, `${sCapitulo}`, `${sCapituloDescripcion}`, `${sSubCapitulo}`, `${sSubCapituloDescripcion}`, `${sCodigoHS}`, `${sCodigoHSDescripcion}`, `${sAnio}`, `${sMesInicial}`, `${sMesFin}`) }}> Regresar a HSCodes </Link></p>
                                        <p className="float-sm-right">&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;<Link style={{ borderBottom: '1px solid currentColor' }} to={{ pathname: "/detExploracionNavhs6Emp", search: this.fnDevolver(`${sCodigoPais}`, `${sCapitulo}`, `${sCapituloDescripcion}`, `${sSubCapitulo}`, `${sSubCapituloDescripcion}`, `${sCodigoHS}`, `${sCodigoHSDescripcion}`, `${sAnio}`, `${sMesInicial}`, `${sMesFin}`) }}> Ver Empresas </Link></p>
                                        <p className="float-sm-right">&nbsp;&nbsp;&nbsp;|&nbsp;&nbsp;&nbsp;<Link style={{ borderBottom: '1px solid currentColor' }} to={{ pathname: "/detExploracionNavhs6Pais", search: this.fnDevolver(`${sCodigoPais}`, `${sCapitulo}`, `${sCapituloDescripcion}`, `${sSubCapitulo}`, `${sSubCapituloDescripcion}`, `${sCodigoHS}`, `${sCodigoHSDescripcion}`, `${sAnio}`, `${sMesInicial}`, `${sMesFin}`) }}> Ver Países </Link></p>
                                    </div>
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
                                                <th scope="col">Partida</th>
                                                <th scope="col" onClick={() => this.sortBy3('RAZONSOCIAL')}><Link>{sCol3}</Link></th>
                                                <th scope="col">Peso Neto Kg.</th>
                                                <th scope="col" onClick={() => this.sortBy5('FOB')}><Link>{sCol5}</Link></th>
                                            </tr>

                                        </thead>
                                        <tbody>

                                            {this.state.Lista.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    <td className="">{resu.INDICE}</td>
                                                    <td className="">{resu.PARTIDA}</td>
                                                    <td className="">{resu.DESCRIPCION}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right">{FN_FORMATEAR_NUMERO(resu.FOB, 2, "N")}</td>
                                                </tr>
                                            )}

                                        </tbody>

                                        <tfoot>
                                            {this.state.resultadoTotales.map(resuTotal =>
                                                <tr key={resuTotal.INDICE}>
                                                    <td className="table_td_text" colSpan="3">MOSTRADOS {sRegistrosMostrados} REGISTROS DE {resuTotal.TOTAL_REGISTROS} </td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTALXP_PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTALXP_FOB, 2, "N")}</td>
                                                </tr>
                                            )}


                                            {this.state.resultadoTotales.map(resuTotal =>
                                                <tr key={resuTotal.INDICE}>
                                                    <td className="table_td_text" colSpan="3">TOTAL DE LOS {resuTotal.TOTAL_REGISTROS} REGISTROS</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTAL_PESONETO, 2, "N")}</td>
                                                    <td className="table_td_right2">{FN_FORMATEAR_NUMERO(resuTotal.TOTAL_FOB, 2, "N")}</td>
                                                </tr>
                                            )}

                                        </tfoot>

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

