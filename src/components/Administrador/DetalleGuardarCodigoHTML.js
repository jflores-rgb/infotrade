import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, CANTIDAD_REGITROS_X_PAGINA, API_URL, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, ACTUALIZADO_AL_ANIO, SEPARADOR, FN_DEVOLVER_HTML_DECODE, FN_DEVOLVER_HTML_ENCODE, NP1ESTILOS, FN_GENERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03 } from '../../Constantes';
import Filtro from '../Filtros/FiltroAdministradorGuardarHTML';
import base64 from 'base-64';
import utf8 from 'utf8';
import Paginacion from '../Comunes/Paginacion';
import HeaderReportesB from '../Comunes/HeaderReportesB';
import FooterSesion from '../Comunes/FooterSesion';
import MenuLateral from '../Comunes/MenuLateral';
import { BrowserRouter as Router, Link } from "react-router-dom";
import $ from "jquery";
import { json2excel } from '../../utils/json2excel';
import Modal from 'react-awesome-modal';
//Google Analytics
import ReactGA from 'react-ga';

import { confirmAlert } from 'react-confirm-alert'; // Import
import 'react-confirm-alert/src/react-confirm-alert.css';



export default class DetalleGuardarCodigoHTML extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            resultado: []
            , resultados: []
            , resultadoAE: []
            , resultadototales: []
            , ListaResultados: []
            , ListaResultadosDEL: []
            , dTotalRegistros: 0
            , dUsuario: ""
            , Ocultar: "true"
            , Oculto: "true"
            , dRazonSocial: ""
            , dPalabraExacta: ""
            , visibleEdit: false
            , dmID: ""
            , dmURL: ""
            , dmCodigoHTML: ""
            , dmTIPO: ""
            , dContarRegistros: ""
            , OcultarBoton: ""
        }

        this.fnGuadarHTML = this.fnGuadarHTML.bind(this);
    }

    fnGuadarHTML = () => {

        var vUsuario = this.state.dUsuario;
        var vURL = document.getElementById("FAD_URL").value;
        var vTipoDescripcion = document.getElementById("FAD_TIPO").value;
        var vCodigoHTML = document.getElementById("FAD_CodigoHTML").value;
        // var dCodigoHTML =   document.getElementById("FAD_CodigoHTML").value;
        // var vCodigoHTML = FN_DEVOLVER_HTML_ENCODE(dCodigoHTML);

        // var bytes = utf8.encode(dCodigoHTML);
        // var vCodigoHTML = base64.encode(bytes);

        //var vCodigoHTML =   this.functionencodeCredential(dCodigoHTML);
        // var dddddasf = this.b64_to_utf8(dCodigoHTML);
        // var fsf = this.utf8_to_b64(dddddasf);

        // var textohtml355455333 = this.function_encode(vCodigoHTML);

        if (vURL == "") {
            alert("Debe ingresar un nombre para la URL");
            return;
        }

        if (window.confirm("Esta seguro de guardar el registro?")) {

            const url = `${API_URL}Comunes/OpcionAdministradorGuardarCodigoHTML`;

            const spinner = document.getElementById("spinner");
            spinner.removeAttribute('hidden');

            axios.post(url,
                {
                    NombreReporte: vURL
                    , TextoHtml: vCodigoHTML
                    , Tipo: vTipoDescripcion
                    , Usuario: vUsuario
                }
                , { headers: { 'Accept': 'application/json' } })
                .then((datos) => {
                    this.setState({
                        resultado: datos.data.vResult
                    });

                    if (this.state.resultado.length > 0) {
                        var sCodigoError = this.state.resultado[0].CODIGO_ERROR;
                        var sMensajaError = this.state.resultado[0].MENSAJE_ERROR;
                        alert(sMensajaError);
                        document.getElementById("FAD_CodigoHTML").value = "";
                        this.fnListarHTML();
                    }
                    else {
                        alert("Ocurrio un error...");
                    }

                    spinner.setAttribute('hidden', '');
                })
                .catch(function (error) {
                    spinner.setAttribute('hidden', '');
                    alert('Error de comunicación: ' + error);
                });
        }
    }


    fnOpenModalEdit(pID, pURL, pCodigoHTML, pTIPO) {

        var vCodigoHTML = FN_DEVOLVER_HTML_DECODE(pCodigoHTML);

        //var vCodigoHTML = this.functiondecodeCredential(pCodigoHTML);
        // let buff = new Buffer(pCodigoHTML);
        // let base64data = buff.toString('base64');
        //         var ByresDecode = utf8.decode(base64data);
        //         var vCodigoHTML = base64.decode(ByresDecode);
        //         var vCodigoHTML2 = base64.decode(vCodigoHTML);

        this.setState({
            visibleEdit: true
            , dmID: pID
            , dmURL: pURL
            , dmCodigoHTML: vCodigoHTML
            , dmTIPO: pTIPO
            , OcultarTabla: true
        });
    }


    functionencodeCredential(input) {
        const SALT = 'anyString';
        const PREPENDING_STR = 'encode';

        if (input // if the input exists
            && typeof input === 'string' // and it's a string
        ) {
            const newInput = `${input}${SALT}`; // add salt to the input
            const utf8Bytes = utf8.encode(newInput); // utf8 encode it
            const encoded = base64.encode(utf8Bytes); // base64 encode it
            return `${PREPENDING_STR}${encoded}`; // add a prepending string
        }
        return input;
    }

    functiondecodeCredential(input) {
        const SALT = 'anyString';
        const PREPENDING_STR = 'encode';

        if (input // if the input exists
            && typeof input === 'string' // and it's a string
            && input.startsWith(PREPENDING_STR) === true // and it's encoded yet
        ) {
            const newInput = input.replace(PREPENDING_STR, ''); // remove the prepending string
            const utf8Bytes = base64.decode(newInput); // base64 decode it
            const output = utf8.decode(utf8Bytes); // utf8 decode it
            return output.replace(SALT, '');
        }
        return input;
    }


    utf8_to_b64(str) {
        return window.btoa(unescape(encodeURIComponent(str)));
    }

    b64_to_utf8(str) {
        return decodeURIComponent(escape(window.atob(str)));
    }

    function_encode(str) {
        var buf = [];

        for (var i = str.length - 1; i >= 0; i--) {
            buf.unshift(['MM', str[i].charCodeAt(), ';'].join(''));
        }

        return buf.join('');
    }


    function_decode(str) {
        return str.replace(/MM(\d+);/g, function (match, dec) {
            return String.fromCharCode(dec);
        });
    }

    fnListarHTML() {

        this.state.resultados = [];
        var vTipoDescripcion = document.getElementById("FAD_TIPO").value;

        const url = `${API_URL}Comunes?TipoConsulta=EjecutarAdministradorCodigoHtmlListar&DESCRIPCION=` + vTipoDescripcion;

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    resultados: data.vResult
                });

                if (this.state.resultados.length == 0)
                    alert("No se encontraron registros...");
                else {
                    var vContarRegistros = this.state.resultados.length;
                    this.setState({ dContarRegistros: vContarRegistros });

                    if (vContarRegistros == 2) {
                        this.setState({ OcultarBoton: "true" });
                    }
                    else { this.setState({ OcultarBoton: "" }); }

                    this.setState({ Ocultar: "" });
                }

                spinner.setAttribute('hidden', '');

            }).catch(error => {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación con el Backend');
            });
    }


    componentDidMount() {

        document.body.className = "hold-transition sidebar-mini layout-fixed";
        var datosSession = FN_RECUPERA_TOKEN();

        if (datosSession.rol != "ADMIN") {
            window.location.href = '/noTieneAcceso';
        }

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
            this.setState({ dUsuario: datosSession.username });

            var vUSUARIO = datosSession.username;
            var vCODIGO_OPCION = "MODULO_ADMINITRADOR";
            var vCODIGO_PAGINA = "ADM_GUARDAR_HTML";
            var vCODIGO_SUBPAGINA = "";

            //Google Analytics
            var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
            //ReactGA.initialize('UA-8757140-5');
            ReactGA.initialize(CodigoGoogleAnalytics);
            ReactGA.pageview(window.location.pathname + window.location.search + vUSUARIO);

            FN_GENERA_AUDITORIA(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);

            setTimeout(function () {
                /* Ponga todo su código aquí, que desea ejecutar después de un tiempo de retraso. */
                /* alert("La alerta se muestra después de 5 segundos de retraso.") */
            }, 5000);

            fnRegistrarAuditoriaGlobal(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);

            setTimeout(function () {
                /* Ponga todo su código aquí, que desea ejecutar después de un tiempo de retraso. */
                /* alert("La alerta se muestra después de 5 segundos de retraso.") */
            }, 2000);

            this.fnListarHTML();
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


    fnHandleChange = (e) => {
        this.setState({
            dmCodigoHTML: e.target.value
        });
    }

    fnOnChangeTXT = (e) => {
        this.setState({
            dmURL: e.target.value
        });
    }

    fnChangeSELECT = (e) => {
        this.setState({
            dmTIPO: e.target.value
        });
    }

    fncloseModalEdit() {
        this.setState({
            visibleEdit: false
        });
    }

    fnEliminarHTML(pID, pURL, pCodigoHTML, pTIPO) {

        var vUsuario = this.state.dUsuario;

        if (window.confirm("Esta seguro de eliminar el registro?")) {
            const url = `${API_URL}Comunes?TipoConsulta=EjecutarAdministradorEliminarCodigoHTML&CODIGO=` + pID + `&USUARIO=` + vUsuario + `&URL=` + pURL + `&DESCRIPCION=` + pTIPO;

            const spinner = document.getElementById("spinner");
            spinner.removeAttribute('hidden');

            axios.get(url).then(res => res.data)
                .then((data) => {
                    this.setState({
                        ListaResultadosDEL: data.vResult
                    });

                    if (this.state.ListaResultadosDEL.length > 0) {
                        var sCodigoError = this.state.ListaResultadosDEL[0].CODIGO_ERROR;
                        var sMensajaError = this.state.ListaResultadosDEL[0].MENSAJE_ERROR;
                        alert(sMensajaError);
                        this.fnListarHTML();
                    }
                    else {
                        alert("No se pudo eliminar...");
                    }

                    spinner.setAttribute('hidden', '');

                }).catch(error => {
                    spinner.setAttribute('hidden', '');
                    alert('Error de comunicación: ' + error);
                });

        }
    }


    fnActualizarHTML() {

        var vUsuario = this.state.dUsuario;

        var vCODIGO = document.getElementById("ID_URL_MOD").value;
        var vURL = document.getElementById("FAD_URL_MOD").value;

        // var dCodigoHTML = document.getElementById("FAD_CodigoHTML_MOD").value;
        // var vCodigoHTML = FN_DEVOLVER_HTML_ENCODE(dCodigoHTML);

        var vCodigoHTML = document.getElementById("FAD_CodigoHTML_MOD").value;
        var vTipoDescripcion = document.getElementById("FAD_TIPO_MOD").value;

        if (window.confirm("Esta seguro de realizar la actualización?")) {

            const url = `${API_URL}Comunes/OpcionAdministradorActualizarCodigoHTML`;

            const spinner = document.getElementById("spinner");
            spinner.removeAttribute('hidden');

            axios.post(url,
                {
                    Codigo: vCODIGO
                    , NombreReporte: vURL
                    , TextoHtml: vCodigoHTML
                    , Tipo: vTipoDescripcion
                    , Usuario: vUsuario
                }
                , { headers: { 'Accept': 'application/json' } })
                .then((datos) => {
                    this.setState({
                        ListaResultados: datos.data.vResult
                    });

                    if (this.state.ListaResultados.length > 0) {
                        var sCodigoError = this.state.ListaResultados[0].CODIGO_ERROR;
                        var sMensajaError = this.state.ListaResultados[0].MENSAJE_ERROR;
                        alert(sMensajaError);
                        document.getElementById("FAD_CodigoHTML").value = "";
                        this.fnListarHTML();
                    }
                    else {
                        alert("Ocurrio un error...");
                    }

                    spinner.setAttribute('hidden', '');
                })
                .catch(function (error) {
                    spinner.setAttribute('hidden', '');
                    alert('Error de comunicación: ' + error);
                });
        }
    }

    render() {

        return (

            <React.Fragment>
                <HeaderReportesB></HeaderReportesB>
                <MenuLateral></MenuLateral>

                <section>
                    <Modal visible={this.state.visibleEdit} width="950" height="750" align="center" effect="fadeInUp" onClickAway={() => this.fncloseModalEdit()}>
                        <div >
                            <br></br>
                            <h3 align="center" style={{ color: 'red', fontWeight: 'bold', fontSize: '15px' }}>EDITAR CODIGO HTML</h3>
                            <br></br>

                            <div className="form-row">
                                <label className="col-sm-3 col-form-label"><span className="label-red">REPORTE :</span></label>
                                <div className="col-sm-4">
                                    <input style={{ width: '400px' }} name="FAD_URL_MOD" className="form-control" value={this.state.dmURL} onChange={this.fnOnChangeTXT} id="FAD_URL_MOD" placeholder="" />
                                </div>
                            </div>

                            <div className="form-row" hidden={this.state.Oculto}>
                                <input id="ID_URL_MOD" name="ID_URL_MOD" className="form-control" value={this.state.dmID} placeholder="" />
                            </div>

                            <br></br>

                            <div className="form-row">
                                <label className="col-sm-3 col-form-label"><span className="label-red"> HTML :</span></label>
                                <div className="col-sm-4">
                                    <textarea id="FAD_CodigoHTML_MOD" placeholder="Ingrese html" name="FAD_CodigoHTML_MOD" value={this.state.dmCodigoHTML} onChange={this.fnHandleChange} rows={20} cols={80} />
                                </div>
                            </div>

                            <div className="form-row">
                                <label className="col-sm-3 col-form-label"><span className="label-red">TIPO :</span></label>
                                <div class="col-md-4">
                                    <div class="form-group">
                                        <select id="FAD_TIPO_MOD" disabled="true" value={this.state.dmTIPO} onChange={this.fnChangeSELECT} className="custom-select">
                                            <option value="BASE_DATOS">Suscripción Base de Datos</option>
                                            <option value="INTELIGENCIA_NEGOCIOS">Inteligencia de Negocios</option>
                                        </select>
                                    </div>
                                </div>
                            </div>
                            <br></br>
                            <table align="center">
                                <div className="form-row" style={{ padding: '10' }} >
                                    <button style={{ borderRadius: '100px', fontWeight: 'bold', color: 'white', borderColor: 'red', width: '150px', backgroundColor: 'red' }} type="button" id="FAD_actualizarEstado" onClick={() => this.fnActualizarHTML()} >Actualizar HTML</button>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                    <button style={{ borderRadius: '100px', fontWeight: 'bold', color: 'white', borderColor: 'red', width: '150px', backgroundColor: 'red' }} type="button" id="FAD_cerrarModal" onClick={() => this.fncloseModalEdit()} >Cerrar</button>
                                </div>
                            </table>


                        </div>
                    </Modal>
                </section>



                <section style={NP1ESTILOS} className="content-wrapper">
                    <div className="content-header">
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    <h1 className="m-0 text-dark">Administración de Usuarios</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Administración</li>
                                        <li className="breadcrumb-item active">Guardar codigo HTML</li>
                                    </ol>
                                </div>
                            </div>
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    <a style={{ fontSize: '16px' }}>Guardar codigo HTML</a>
                                </div>
                            </div>
                        </div>
                    </div>
                    <section className="content">
                        <div className="container-fluid">

                            <Filtro />

                            <br></br>
                            <form>

                                <div className="centered-form-row" >

                                    <div className="form-group text-center" hidden={this.state.OcultarBoton}>
                                        <button type="button" className="btn btn-danger" id="FPB_guardar" onClick={() => this.fnGuadarHTML()} >Guardar</button>
                                    </div>

                                </div>

                                <hr />

                                {/* <div id="divHTML" style={{ overflow:'auto', height:'400px', width:'100%'}} > */}
                                <table id="tblHTML" style={{ width: '1100px', marginLeft: 'auto', marginRight: 'auto' }} className="table table-bordered">
                                    <thead>
                                        <tr key="">
                                            <th scope="col">#</th>
                                            <th scope="col">REPORTE</th>
                                            {/* <th scope="col">CODIGO HTML</th> */}
                                            <th scope="col">TIPO</th>
                                            <th scope="col">FECHA Y HORA DE ULTIMA ACTUALIZACION</th>
                                            <th scope="col">&nbsp;</th>
                                            <th scope="col">&nbsp;</th>
                                        </tr>
                                    </thead>
                                    <tbody>

                                        {this.state.resultados.map(resu =>
                                            <tr key={resu.INDICE}>
                                                <td className="">{resu.INDICE}</td>
                                                <td className="">{resu.URL}</td>
                                                {/* <td className="">{resu.RUTA}</td>    */}
                                                <td className="">{resu.TIPO}</td>
                                                <td className="">{resu.FECHA}</td>
                                                <td className="table_td_right"> <Link onClick={() => this.fnOpenModalEdit(`${resu.INDICE}`, `${resu.URL}`, `${resu.RUTA}`, `${resu.TIPO}`)}  >{resu.LinkUPDATE}</Link></td>
                                                <td className="table_td_right"> <Link onClick={() => this.fnEliminarHTML(`${resu.INDICE}`, `${resu.URL}`, `${resu.RUTA}`, `${resu.TIPO}`)}  >Eliminar</Link></td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                                {/* </div>  */}

                                <br />
                                <br />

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
















