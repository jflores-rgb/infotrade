import React from 'react';
import $ from "jquery";
import { FN_RECUPERA_TOKEN, FN_BORRAR_TOKEN, FN_BORRAR_AUDITORIA, FN_BORRAR_DATOS_FECH_ACT, FN_BORRAR_DATOS_MONTOS_GRAFICOS_ESTADISTICOS, FNB_CONTS_SESSION } from '../../Constantes';
import Modal from 'react-awesome-modal';
import axios from 'axios';

class HeaderSesion extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            modalLicencia: false,
            modalFuentes: false,
            fuentes: []
        }
        this.fnCerrarSesion = this.fnCerrarSesion.bind(this);
    }

    fnCerrarSesion(){
        FN_BORRAR_TOKEN();
        FN_BORRAR_AUDITORIA('S');
        FN_BORRAR_DATOS_FECH_ACT('S');
        FN_BORRAR_DATOS_MONTOS_GRAFICOS_ESTADISTICOS('S');
        FNB_CONTS_SESSION('','','');
        window.location.href = '/login';
    }

    componentDidMount() {
        var datosSession = FN_RECUPERA_TOKEN();
        if (datosSession != null){
            $("#session_usuario_login").html(datosSession.name);
            if(datosSession.authenticationtype == 'E'){
                $("#datos-perfil").show();
            }
            else if(datosSession.authenticationtype == "I"){
                // Solo cargar fuentes si el usuario tiene registro en Infotrade (codigoUsuario no vacío).
                // Usuarios internos autenticados solo por AD no tienen acceso a fuentes privadas.
                if(datosSession.codigoUsuario && datosSession.codigoUsuario !== ""){
                    this.fnListarFuentes();
                }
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
                console.error("Error de comunicación:", error);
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
                console.error("Error de comunicación:", error);
            });
    }

    fnListarFuentes = () => {
        const url = `${API_URL}fuente/listar`;
        axios.post(url, 
                {
                    "Estado": "",
                    "Categoria": "",
                    "Tipo": "PRIVADO"
                }
                , { headers: { 'Accept': 'application/json' } })
            .then((data) => {
                if(data.data.Fuentes != null){
                    let newFuentes = [];

                    data.data.Fuentes.forEach(fuente => {
                        let fuent = {
                        value: fuente.IdFuente,
                        label: fuente.Nombre
                        };

                        newFuentes.push(fuent);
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
                // Si fuente/listar falla (ej. usuario interno sin registro),
                // no interrumpir al usuario con un alert — solo dejar el combo vacío.
                console.warn("fnListarFuentes:", error);
                this.setState({ fuentes: [] });
            });
    }

    render() {
        return (
            <React.Fragment>
                <link rel="stylesheet" href="css/adminlte/css/adminlte.min.css" />
                <link rel="stylesheet" href="css/customB.css?" />
                <link rel="stylesheet" href="css/mainB.css?" />

                <div className="wrapper">
                    <nav className="main-header navbar navbar-expand navbar-gris navbar-light">
                        <ul className="navbar-nav">
                            <li className="nav-item nav-item-pushmenu">
                                <a className="nav-link" data-widget="pushmenu" href="#"><i className="fas fa-bars"></i></a>
                            </li>
                        </ul>
                        <ul className="navbar-nav ml-auto">
                            <li className="mt-2" id="session_usuario_login">                           
                            </li>

                            <li id="datos-perfil" style={{display: 'none'}}>
                                <a  href="/perfilDatos" className="nav-link" style={{paddingRight: '5px'}}  data-toggle="tooltip"  data-placement="bottom">
                                    <i className="fas fa-user fa-lg"></i>
                                </a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link boton_logout" title="Cerrar sesión" onClick={this.fnCerrarSesion}>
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

export default HeaderSesion;