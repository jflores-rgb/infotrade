import React, { Component } from 'react';
import $ from "jquery";
import { API_URL, FN_RECUPERA_TOKEN, FN_BORRAR_TOKEN, FN_BORRAR_AUDITORIA, FN_BORRAR_DATOS_FECH_ACT, FN_BORRAR_DATOS_MONTOS_GRAFICOS_ESTADISTICOS, FNB_CONTS_SESSION } from '../../Constantes';
import Modal from 'react-awesome-modal';
import axios from 'axios';


class HeaderReportes extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            modalLicencia: false,
            modalFuentes: false,
            fuentes: []
        }
        this.fnCerrarSesion = this.fnCerrarSesion.bind(this);
    }

    fnCerrarSesion() {
        FN_BORRAR_TOKEN();
        FN_BORRAR_AUDITORIA('S');
        FN_BORRAR_DATOS_FECH_ACT('S');
        FN_BORRAR_DATOS_MONTOS_GRAFICOS_ESTADISTICOS('S');
        FNB_CONTS_SESSION('', '', '');
        window.location.href = '/login';
    }

    componentDidMount() {

        // const Script01 = document.createElement("script");
        // Script01.src = "js/jquery.js";
        // Script01.async = true;
        // document.body.appendChild(Script01);

        // const Script02 = document.createElement("script");
        // Script02.src = "https://cdn.jsdelivr.net/npm/popper.js@1.16.0/dist/umd/popper.min.js";
        // Script02.integrity ="sha384-Q6E9RHvbIyZFJoft+2mJbHaEWldlvI9IOYy5n3zV9zzTtmI3UksdQRVvoxMfooAo";
        // Script02.crossOrigin="anonymous"
        // Script02.async = true;
        // document.body.appendChild(Script02);

        // const Script03 = document.createElement("script");
        // Script03.src = "https://stackpath.bootstrapcdn.com/bootstrap/4.4.1/js/bootstrap.min.js";
        // Script03.integrity ="sha384-wfSDF2E50Y2D1uUdj0O3uMBJnjuUD4Ih7YwaYd1iqfktj0Uod8GCExl3Og8ifwB6";
        // Script03.crossOrigin="anonymous"
        // Script03.async = true;
        // document.body.appendChild(Script03);

        // const Script04 = document.createElement("script");
        // Script04.src = "js/scrolling.js";
        // Script04.async = true;
        // document.body.appendChild(Script04);



        // const Script05 = document.createElement("script");
        // Script05.src = "css/adminlte/js/adminlte.js";
        // Script05.async = true;
        // document.body.appendChild(Script05);


        // const Script06 = document.createElement("script");
        // Script06.src = "js/plugins/overlayScrollbars/js/jquery.overlayScrollbars.min.js";
        // Script06.async = true;
        // document.body.appendChild(Script06);

        var datosSession = FN_RECUPERA_TOKEN();
        if (datosSession != null) {
            $("#session_usuario_login").html(datosSession.name);
            if (datosSession.authenticationtype == 'E') {
                $("#datos-perfil").show();
            }
            else if(datosSession.authenticationtype == "I"){
                $("#datos-licencia").show();
                $("#datos-fuentes").show();

                this.fnListarFuentes();
            }
        }

    }

    fnOpenModalLicencia() {
        this.setState({
            modalLicencia: true
        });
    }

    cerrarModalLicencia(){
        this.setState({
            modalLicencia: false
        });
    }

    fnSolicitarLicencia(){
        let datosSession = FN_RECUPERA_TOKEN();
        const url = `${API_URL}licencia/EnvioCorreo?usuario=${datosSession.username}`;
        const spinner = document.getElementById("spinner");

        spinner.removeAttribute('hidden');

        axios.get(url)
            .then((data) => {
                this.setState({
                    modalLicencia: false
                });

                alert(data.data.MENSAJE_ERROR);
                spinner.setAttribute('hidden', '');
            })
            .catch((error) => {
                spinner.setAttribute('hidden', '');
                alert("Error de comunicación: " + error);
            });
    }

    fnOpenModalFuentes() {
        this.setState({
            modalFuentes: true
        });
    }

    cerrarModalFuentes(){
        this.setState({
            modalFuentes: false
        });
    }

    fnSolicitarFuentes(){
        let fuente = document.getElementById("cmbLicencia").value;
        if(fuente == null || fuente == ""){
            alert("Debe seleccionar una fuente de información para solicitar sus credenciales");
            return;
        }

        let datosSession = FN_RECUPERA_TOKEN();
        const url = `${API_URL}fuente/EnvioCorreo?usuario=${datosSession.username}&fuenteId=${fuente}`;
        const spinner = document.getElementById("spinner");

        spinner.removeAttribute('hidden');

        axios.get(url)
            .then((data) => {
                this.setState({
                    modalFuentes: false
                });

                alert(data.data.MENSAJE_ERROR);
                spinner.setAttribute('hidden', '');
            })
            .catch((error) => {
                spinner.setAttribute('hidden', '');
                alert("Error de comunicación: " + error);
            });
    }

    fnListarFuentes = () => {
        const datosSession = FN_RECUPERA_TOKEN();
        const url = `${API_URL}fuente/obtener/asignados?usuario=${datosSession.username}`;
        axios.get(url)
            .then((data) => {
                if(data.data != null){
                    let newFuentes = [];

                    data.data.forEach(item => {
                        if(item.Tipo == "PRIVADO"){
                            let fuent = {
                                value: item.IdFuente,
                                label: item.Nombre
                            };
            
                            newFuentes.push(fuent);               
                        }
                    });

                    this.setState({
                        fuentes: newFuentes,
                    });
                }
                else{
                    this.setState({
                        fuentes: [],
                    });
                }
            })
            .catch((error) => {
                alert("Error de comunicación: " + error);
            });
    }

    render() {
        return (
            <React.Fragment>
                <div className="wrapper">
                    <nav className="main-header navbar navbar-expand navbar-gris navbar-light">
                        <ul className="navbar-nav">
                            <li className="nav-item nav-item-pushmenu">
                                <a id="menu-nav" className="nav-link" data-widget="pushmenu" href="#">
                                    <i className="fas fa-bars"></i></a>
                            </li>
                        </ul>
                        <ul className="navbar-nav ml-auto">
                            <li className="mt-2" id="session_usuario_login">
                            </li>
                            <li id="datos-licencia" style={{display: 'none'}}>
                                <a href="#" onClick={() => this.fnOpenModalLicencia()} className="nav-link" style={{paddingRight: '5px'}}  data-toggle="tooltip"  data-placement="bottom" title='Solicitar clave de power BI...'>
                                    <i className="fa fa-key" aria-hidden="true"></i>
                                </a>
                            </li>
                            <li id="datos-fuentes" style={{display: 'none'}}>
                                <a  href="#" onClick={() => this.fnOpenModalFuentes()} className="nav-link" style={{paddingRight: '5px'}}  data-toggle="tooltip"  data-placement="bottom" title='Solicitar clave de fuente de información...'>
                                    <i className="fa fa-database" aria-hidden="true"></i>
                                </a>
                            </li>
                            <li id="datos-perfil" style={{ display: 'none' }}>
                                <a href="/perfilDatos" className="nav-link" style={{ paddingRight: '5px' }} data-toggle="tooltip" data-placement="bottom">
                                    <i className="fas fa-user fa-lg"></i>
                                </a>
                            </li>
                            <li className="nav-item">

                                {/* <a className="nav-link" href="index.html" data-toggle="tooltip" data-placement="bottom" title="Cerra sesión"> */}
                                <a className="nav-link" data-toggle="tooltip" onClick={this.fnCerrarSesion} data-placement="bottom" title="Cerrar sesión">
                                    {/* <a className="nav-link boton_logout" title="Cerrar sesión" onClick={this.fnCerrarSesion}></a>
                            */}
                                    <i className="fas fa-power-off fa-lg"></i>
                                </a>
                            </li>
                        </ul>
                    </nav>

                    <section>
                        <Modal visible={this.state.modalLicencia} width="700" height="135" align="center" effect="fadeInUp" onClickAway={() => this.fnOpenModalLicencia()}>
                            <div className="container">
                                <div>
                                    <br></br>
                                    <h3
                                        align="center"
                                        color=''
                                        style={{
                                        fontWeight: "",
                                        fontSize: "15px",
                                        fontFamily: "Verdana",
                                        }}
                                    >
                                        ¿Está seguro que desea solicitar la clave de su licencia de Power BI?
                                    </h3>
                                    <br></br>
                                    <div>
                                        <table align="center">
                                            <div className='form-row' style={{ padding: '10' }}>
                                                <button
                                                    style={{
                                                        fontWeight: "",
                                                        color: "white",
                                                        borderColor: "red",
                                                        width: "150px",
                                                        backgroundColor: "red",
                                                    }}
                                                    type="button"
                                                    id="btnSolicitarLicencia"
                                                    onClick={() => {
                                                        this.fnSolicitarLicencia();
                                                    }}
                                                >
                                                    Solicitar
                                                </button>
                                                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                <button
                                                    style={{
                                                        fontWeight: "",
                                                        color: "white",
                                                        borderColor: "red",
                                                        width: "150px",
                                                        backgroundColor: "red",
                                                    }}
                                                    type="button"
                                                    id="FAD_cerrarModal"
                                                    onClick={() => this.cerrarModalLicencia()}
                                                >
                                                    Cancelar
                                                </button>
                                            </div>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </Modal>
                    </section>

                    <section>
                        <Modal visible={this.state.modalFuentes} width="700" height="200" align="center" effect="fadeInUp" onClickAway={() => this.fnOpenModalFuentes()}>
                        <div className="container">
                                <div>
                                    <br></br>
                                    <h3
                                        align="center"
                                        color='red'
                                        style={{
                                        fontWeight: "bold",
                                        fontSize: "15px",
                                        fontFamily: "Verdana",
                                        }}
                                    >
                                        SOLICITAR CREDENCIALES A FUENTES DE INFORMACIÓN
                                    </h3>
                                    <br />
                                    <div style={{ display: "flex", justifyContent: "center" }}>
                                        <label className="col-form-label"><span className="label-red">Fuente de información</span></label>
                                        <div className="col-sm-4">
                                            <select id='cmbLicencia' className="form-control" >
                                                <option value="">Seleccione una opción</option>
                                                {this.state.fuentes.map((valor, index) => (
                                                    <option key={index} value={valor.value}>{valor.label}</option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    <br />
                                    <div>
                                        <table align="center">
                                            <div className='form-row' style={{ padding: '10' }}>
                                                <button
                                                    style={{
                                                        fontWeight: "bold",
                                                        color: "white",
                                                        borderColor: "red",
                                                        width: "150px",
                                                        backgroundColor: "red",
                                                    }}
                                                    type="button"
                                                    id="btnSolicitarLicencia"
                                                    onClick={() => {
                                                        this.fnSolicitarFuentes();
                                                    }}
                                                >
                                                    Solicitar
                                                </button>
                                                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                <button
                                                    style={{
                                                        fontWeight: "bold",
                                                        color: "white",
                                                        borderColor: "red",
                                                        width: "150px",
                                                        backgroundColor: "red",
                                                    }}
                                                    type="button"
                                                    id="FAD_cerrarModal"
                                                    onClick={() => this.cerrarModalFuentes()}
                                                >
                                                    Cancelar
                                                </button>
                                            </div>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        </Modal>
                    </section>
                </div>
            </React.Fragment>
        )
    }
}

export default HeaderReportes;
