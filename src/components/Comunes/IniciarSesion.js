import React from 'react';
import Footer from '../Comunes/Footer';
import HeaderRegistro from '../Comunes/HeaderRegistro';
import axios from 'axios';
import $ from "jquery";
import { FN_GENERA_MENSAJES, API_URL, FN_GENERA_TOKEN, FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, FN_VALIDAR_EMAIL } from '../../Constantes';
import ReactGA from "react-ga";

export default class IniciarSesion extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            DatosFechaActualizada: []
            , DatosMontosGraficosEstadisticos: []
        }
        this.fnLogin = this.fnLogin.bind(this);
        this.fnCerrarPopup = this.fnCerrarPopup.bind(this);
    }

    fnCerrarPopup() {
        $('.alert').hide();
    }

    async fnObtenerParametroMsgGeneralReporte() {
        const url = `${API_URL}Comunes/ObtenerParametroMensajeGeneralReporte`;

        axios.post(url
            , { headers: { 'Accept': 'application/json' } })
            .then((data) => {
                FN_GENERA_MENSAJES(data.data.vResult.VALOR);
            })
            .catch(function (error) {
                console.log(error);
                alert('Error de comunicación');
            });
    }

    fnLogin() {
        $("#InputUsuario").val($("#InputUsuario").val().trim());
        $("#InputContrasenia").val($("#InputContrasenia").val().trim());

        var vEmail = $("#InputUsuario").val();
        var vPassword = $("#InputContrasenia").val();

        $("#spn_alertas_login").html("");
        $('.alert').hide();

        if (vEmail == "") {
            $("#spn_alertas_login").html($("#spn_alertas_login").html() + "<li>Debe ingresar su correo electrónico</li>");
        }

        if(vEmail != "" && !FN_VALIDAR_EMAIL(vEmail)){
            $("#spn_alertas_login").html($("#spn_alertas_login").html() + "<li>El correo electrónico no tiene el formato correcto</li>");
        }

        if (vPassword == "") {
            $("#spn_alertas_login").html($("#spn_alertas_login").html() + "<li>Debe ingresar su contraseña</li>");
        }

        if ($("#spn_alertas_login").html() != "") {
            $('.alert-warning').show();
            return;
        }

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        const url = `${API_URL}user/validate`;
        axios.post(url,
            {
                "Login": vEmail
                , "Contrasenia": vPassword
            }
            , { headers: { 'Accept': 'application/json' } })
        .then((data) => {

            // Ocultar spinner siempre, independiente del resultado
            spinner.setAttribute('hidden', '');

            if (data.data.CodigoRetorno == 0) {
                const usuarioResp = data.data.Usuario;
                const dominiosInternos = ["@promperu.gob.pe", "@promperuext.pe"];
                const loginEmail = vEmail.toLowerCase();

                console.log('[DEBUG] validate response:', JSON.stringify(data.data));
                console.log('[DEBUG] usuarioResp:', JSON.stringify(usuarioResp));

                let autenticacion = usuarioResp && usuarioResp.AUTENTICACION;
                let nombre        = usuarioResp && usuarioResp.Nombre;
                let apellido      = usuarioResp && usuarioResp.Apellido;
                let correo        = usuarioResp && usuarioResp.CorreoElectronico;
                let rol           = usuarioResp && usuarioResp.ROL;
                let codigoUsuario = usuarioResp && usuarioResp.CodigoUsuario;
                let flagPowerBI   = usuarioResp ? usuarioResp.FlagPowerBI : 0;
                let flagFuentes   = usuarioResp ? usuarioResp.FlagFuentes : 0;

                console.log('[DEBUG] autenticacion:', autenticacion, '| !autenticacion:', !autenticacion);

                if (!autenticacion) {
                    const esInterno = dominiosInternos.some(d => loginEmail.endsWith(d));
                    console.log('[DEBUG] esInterno:', esInterno);
                    autenticacion = esInterno ? "I" : "E";
                    nombre        = nombre || loginEmail;
                    apellido      = apellido || "";
                    correo        = correo || loginEmail;
                    rol           = rol || (esInterno ? "PERFIL_USUARIO_INTERNO" : "");
                    codigoUsuario = codigoUsuario || "";

                    // Usuario institucional sin registro en BD: crear registro automáticamente
                    if (esInterno) {
                        console.log('[DEBUG] llamando RegistrarUsuario con:', loginEmail);
                        const urlRegistro = `${API_URL}user/RegistrarUsuario`;
                        axios.post(urlRegistro,
                            {
                                "CorreoElectronico": loginEmail,
                                "Contrasenia": "",
                                "Nombre": loginEmail,
                                "Apellido": "",
                                "TipoDocumento": "",
                                "NumeroDocumento": "",
                                "Sexo": "",
                                "CodigoPais": "",
                                "CodigoDepartamento": "",
                                "CodigoProvincia": "",
                                "CodigoDistrito": "",
                                "Organizacion": "",
                                "TipoOrganizacion": "",
                                "Autenticacion": "I",
                                "EntidadId": "",
                                "Ubicacion": ""
                            },
                            { headers: { 'Accept': 'application/json' } })
                        .then(function (resp) {
                            console.log('[DEBUG] RegistrarUsuario response:', JSON.stringify(resp.data));
                        })
                        .catch(function (error) {
                            console.error('[DEBUG] Error RegistrarUsuario:', error);
                        });
                    }
                }

                if (autenticacion == "E" || autenticacion == "I") {
                    $('.alert-success').show();
                    const nombreCompleto = apellido
                        ? nombre + ' ' + apellido
                        : nombre;
                    FN_GENERA_TOKEN(correo, nombreCompleto, autenticacion, rol, codigoUsuario);
                    $("#spn_sucess_login").html("Bienvenido(a) " + nombre + ", ahora puedes ingresar a las opciones del INFOTRADE.");

                    sessionStorage.setItem('sessionFlags', JSON.stringify({
                        FlagPowerBI: flagPowerBI, FlagFuentes: flagFuentes
                    }));
                    setTimeout(function () {
                        window.location.href = '/estadisticas';
                    }, 2000);
                } else {
                    $("#spn_error_login").html("No se pudo determinar el tipo de usuario. Intente nuevamente.");
                    $('.alert-danger').show();
                }
            } else if (data.data.CodigoRetorno == 3) {
                $("#spn_alertas_login").html(data.data.MensajeError);
                $('.alert-warning').show();
            }
            else if (data.data.CodigoRetorno == 1) {
                $("#spn_alertas_login").html(data.data.MensajeError);
                $('.alert-warning').show();
                // setTimeout(() => {
                //     window.location.href = '/registro';
                // }, 5000);
            }
            else if (data.data.CodigoRetorno == 2) {
                $("#spn_alertas_login").html(data.data.MensajeError);
                $('.alert-warning').show();
            }
            else if (data.data.CodigoRetorno == 4) {
                $("#spn_error_login").html(data.data.MensajeError);
                $('.alert-danger').show();
            }

        })
        .catch(function (error) {
            alert('Error de comunicación');
            spinner.setAttribute('hidden', '');
        });
    }

    async componentDidMount() {
        document.body.id = "sesion";
        if (FN_RECUPERA_TOKEN() != null) {
            window.location.href = "/estadisticas";
        }

        // let codigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
                
        // ReactGA.initialize(codigoGoogleAnalytics);
        // ReactGA.pageview(window.location.pathname);

        await this.fnObtenerParametroMsgGeneralReporte();
    }

    render() {
        return (
            <React.Fragment>
                <HeaderRegistro></HeaderRegistro>
                <main>
                    <section className="Sesion">
                        <div className="container">
                            <div className="row justify-content-center">
                                <div className="col-12 col-sm-10 col-md-8 col-lg-6">
                                    <div id="div_alertas">
                                        <div className="alert alert-warning oculto" role="alert">
                                            <strong></strong> Correo electrónico o contraseña incorrectos.
                                            <br />
                                            <span id="spn_alertas_login"></span>
                                        </div>
                                        <div className="alert alert-danger oculto " role="alert">
                                            <strong>Error </strong>
                                            <span id="spn_error_login"> Error </span>
                                        </div>
                                        <div className="alert alert-success oculto" role="alert">
                                            <strong>Acceso autorizado</strong> <br />
                                            <span id="spn_sucess_login"></span>
                                        </div>
                                    </div>

                                    <form className="form">
                                        <p className="form-title" style={{ fontFamily: 'BreePeru_Regular', color: "#333" }} ><strong >Iniciar sesión</strong></p>
                                        <div className="form-group">
                                            <label className="sr-only">Usuario</label>
                                            <input type="text" id="InputUsuario" className="form-control form-control-lg input-user" placeholder="Correo electrónico" />
                                        </div>
                                        <div className="form-group">
                                            <label className="sr-only">Contraseña</label>
                                            <input type="password" id="InputContrasenia" className="form-control form-control-lg input-password" placeholder="Contraseña" />
                                        </div>
                                        {/* <a className="btn btn-lg btn-outline-light btn-block" onClick={this.fnLogin}>Iniciar Sesión</a> */}
                                        <button type='button' className="btn btn-lg btn-outline-light btn-block" onClick={this.fnLogin}>Iniciar sesión</button>
                                        <br />
                                        <div className="form-group form-check">
                                            <a href="recuperarContrasenia" style={{ color: "#333" }} >¿Olvidó su contraseña?</a>
                                            &emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;&emsp;
                                            <a href="registro" style={{ color: "#333" }} >Crear cuenta</a>
                                        </div>
                                    </form>

                                </div>
                            </div>
                        </div>
                    </section>
                </main>
                <Footer></Footer>

                <div hidden id="spinner"></div>


                <script src="resources/js/jquery-3.3.1.slim.min.js"></script>
                <script src="resources/js/popper.min.js"></script>
                <script src="resources/js/bootstrap-4.3.1/js/bootstrap.min.js"></script>

                <script src="resources/js/jquery.js"></script>
                <script src="resources/js/sticky.js"></script>
                <script src="resources/js/sticky-init.js"></script>
                <script src="resources/js/scrolling.js"></script>

            </React.Fragment>

        )
    }
}