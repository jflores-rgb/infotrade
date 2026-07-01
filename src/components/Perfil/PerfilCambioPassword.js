import React, { Component } from 'react';
import HeaderReportesB from '../Comunes/HeaderReportesB';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, NP1ESTILOS, API_URL, FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, FN_GENERA_AUDITORIA, FN_VALIDAR_CONTRASENIA_SEGURA } from '../../Constantes';
import FooterSesion from '../Comunes/FooterSesion';
import MenuLateralPerfil from '../Comunes/MenuLateralPerfil';
import axios from 'axios';
import ReactGA from "react-ga";
import $ from "jquery"

export class PerfilCambioPassword extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            form: {
                password: '',
                newPassword: '',
                newConfPassword: ''
            }
        };
    }

    componentDidMount() {
        document.body.className = "hold-transition sidebar-mini layout-fixed";

        var datosSession = FN_RECUPERA_TOKEN();

        if (datosSession == null) {
            alert("Sesión expirada, por favor vuelva a ingresar sus credenciales");
            window.location.href = "/login";
        } else {

            if (datosSession.rol != "PERFIL_USUARIO_EXTERNO") {
                window.location.href = "/noTieneAcceso";
            }

            var vUSUARIO = datosSession.username;
            var vCODIGO_OPCION = "CAMBIO_PASSWORD_PERFIL";
            var vCODIGO_PAGINA = "CAMBIO_PASSWORD_PERFIL";
            var vCODIGO_SUBPAGINA = "";

            var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
            ReactGA.initialize(CodigoGoogleAnalytics);
            ReactGA.pageview(
                window.location.pathname + window.location.search + vUSUARIO
            );
            FN_GENERA_AUDITORIA(
                vUSUARIO,
                vCODIGO_OPCION,
                vCODIGO_PAGINA,
                vCODIGO_SUBPAGINA
            );

            this.fnRegistrarAuditoriaGlobal(
                vUSUARIO,
                vCODIGO_OPCION,
                vCODIGO_PAGINA,
                vCODIGO_SUBPAGINA
            );
        }

    }

    fnCambiarPassword = async () => {

        let vPassword = this.state.form.password;
        let vNewPassword = this.state.form.newPassword;
        let vNewConfPassword = this.state.form.newConfPassword;
        let correo = FN_RECUPERA_TOKEN().username;

        $("#spn_alertas_cambioContrasenia").html("");
        $('.alert').hide();

        if (vPassword == "" || vNewPassword == "") {
            if (vPassword == "") {
                $("#spn_alertas_cambioContrasenia").html($("#spn_alertas_cambioContrasenia").html() + "<li>La contraseña actual no puede estar vacía.</li>");
            } else {
                let flagPassword = await this.fnValidarPassword();
                if (!flagPassword) {
                    $("#spn_alertas_cambioContrasenia").html($("#spn_alertas_cambioContrasenia").html() + "<li>La contraseña actual es incorrecto.</li>");
                }
            }
            if (vNewPassword == "") {
                $("#spn_alertas_cambioContrasenia").html($("#spn_alertas_cambioContrasenia").html() + "<li>La nueva contraseña no puede estar vacía.</li>");
            }

        } else {
            if (!FN_VALIDAR_CONTRASENIA_SEGURA(vNewPassword)) {
                $("#spn_alertas_cambioContrasenia").html($("#spn_alertas_cambioContrasenia").html() + "<li>La contraseña no cuenta con los estándares de seguridad permitidos.</li>");
            } else {
                if (vNewPassword != vNewConfPassword) {
                    $("#spn_alertas_cambioContrasenia").html($("#spn_alertas_cambioContrasenia").html() + "<li>Las contraseñas no concuerdan.</li>");
                }
            }
        }

        if ($("#spn_alertas_cambioContrasenia").html() != "") {
            $('.alert-warning').show();
            return;
        }

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        const url = `${API_URL}UserPerfil/UsuarioExternoCambiarContraseniaPerfil`;

        axios.post(url,
            {
                "Email": correo
                , "Password": vPassword
                , "NewPassword": vNewPassword
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((data) => {
                this.fnLimpiarForm();
                spinner.setAttribute('hidden', '');

                if (data.data.vResult == 1) {
                    $('.alert-success').show();

                    setTimeout(() => {
                        $('.alert-success').hide();
                    }, 2500);
                } else {
                    $("#spn_alertas_cambioContrasenia").html($("#spn_alertas_cambioContrasenia").html() + "<li>La contraseña actual ingresada es incorrecta.</li>");
                    $('.alert-warning').show();
                }

            })
            .catch(function (error) {
                console.log(error);
                alert('Error de comunicación');
            });
    }

    fnValidarPassword = async () => {
        console.log("aaaaaaaaad");
        let result = false;

        let correo = FN_RECUPERA_TOKEN().username;
        let vPassword = this.state.form.password;

        const url = `${API_URL}UserPerfil/ValidarPasswordEqualUsuarioPerfil?correo=${correo}&password=${vPassword}`;

        await axios.get(url)
            .then((data) => {
                console.log(data);
                result = data.data.vResult;
            })
            .catch(function (error) {
                console.log(error);
                alert('Error de comunicación');
            });

        return result;

    }

    fnLimpiarForm = () => {
        let form = {
            password: '',
            newPassword: '',
            newConfPassword: ''
        };

        this.setState({ form: form });
    }

    fnMostrarPassword01 = (target) => {
        let cambio = document.getElementById("password01");

        if (cambio.type == "password") {
            cambio.type = "text";
            $('#icon-password-01').removeClass('fa fa-eye-slash').addClass('fa fa-eye');
        } else {
            cambio.type = "password";
            $('#icon-password-01').removeClass('fa fa-eye').addClass('fa fa-eye-slash');
        }
    }

    fnMostrarPassword02 = (target) => {
        let cambio = document.getElementById("password02");

        if (cambio.type == "password") {
            cambio.type = "text";
            $('#icon-password-02').removeClass('fa fa-eye-slash').addClass('fa fa-eye');
        } else {
            cambio.type = "password";
            $('#icon-password-02').removeClass('fa fa-eye').addClass('fa fa-eye-slash');
        }
    }

    fnMostrarPassword03 = (target) => {
        let cambio = document.getElementById("password03");

        if (cambio.type == "password") {
            cambio.type = "text";
            $('#icon-password-03').removeClass('fa fa-eye-slash').addClass('fa fa-eye');
        } else {
            cambio.type = "password";
            $('#icon-password-03').removeClass('fa fa-eye').addClass('fa fa-eye-slash');
        }
    }

    render() {
        return (
            <React.Fragment>
                <HeaderReportesB />
                <MenuLateralPerfil />

                <section style={NP1ESTILOS} className="content-wrapper">

                    <div id="div_alertas">
                        <div className="alert alert-warning oculto" role="alert">
                            <button type="button" onClick={this.fnCerrarPopup} className="close" data-dismiss="alert" aria-label="Close"><span aria-hidden="true">&times;</span></button>
                            <strong>Alerta!</strong> Corregir los siguientes datos para poder proceder con el cambio de contraseña:
                            <br />
                            <span id="spn_alertas_cambioContrasenia"></span>
                        </div>
                        <div className="alert alert-danger oculto " role="alert">
                            <button type="button" onClick={this.fnCerrarPopup} className="close" data-dismiss="alert" aria-label="Close"><span aria-hidden="true">&times;</span></button>
                            <strong>Error!</strong>
                            <span id="spn_error_registro"> Error </span>
                        </div>
                        <div className="alert alert-success oculto " role="alert">
                            <button type="button" onClick={this.fnCerrarPopup} className="close" data-dismiss="alert" aria-label="Close"><span aria-hidden="true">&times;</span></button>
                            <strong>Satisfactorio!</strong> Se cambió la contraseña correctamente.
                        </div>
                    </div>

                    <div className="content-header" style={{ padding: "15px 0.5rem" }}>
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    <h1 className="m-0 text-dark">Cambiar Contraseña</h1>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <br></br>
                        <div
                            className="form-row"
                            style={{ marginLeft: "20px", marginRight: "20px" }}
                        >
                            <div className="col-6">
                                <div className="form-group">
                                    <label>Contraseña Actual</label>
                                    <div class="input-group mb-3">
                                        <input type="password" id="password01" class="form-control" placeholder="Ingrese su contraseña actual"
                                            value={this.state.form.password}
                                            onChange={(e) =>
                                                this.setState({
                                                    form: {
                                                        ...this.state.form,
                                                        password: e.target.value
                                                    }
                                                })
                                            }
                                        />
                                        <div class="input-group-prepend">
                                            <a class="input-group-text" href={null} onClick={(e) => this.fnMostrarPassword01(e.target)}><i id="icon-password-01" class="fa fa-eye-slash"></i></a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="form-row" style={{ marginLeft: "20px", marginRight: "20px" }}>
                            <div className="col-6">
                                <div className="form-group">
                                    <label>Nueva Contraseña</label>
                                    <div class="input-group mb-3">
                                        <input type="password" id="password02" class="form-control" placeholder="Ingrese su nueva contraseña"
                                            value={this.state.form.newPassword}
                                            onChange={(e) =>
                                                this.setState({
                                                    form: {
                                                        ...this.state.form,
                                                        newPassword: e.target.value
                                                    }
                                                })
                                            }
                                        />
                                        <div class="input-group-prepend">
                                            <a class="input-group-text" href={null} onClick={(e) => this.fnMostrarPassword02(e.target)}><i id="icon-password-02" class="fa fa-eye-slash"></i></a>
                                        </div>
                                    </div>
                                    <small className="form-text text-muted">Usar un mínimo de 8 caracteres e incluir al menos un número y una mayúscula.</small>
                                </div>
                            </div>
                            <div className="col-6">
                                <div className="form-group">
                                    <label>Confirmar nueva Contraseña</label>
                                    <div class="input-group mb-3">
                                        <input type="password" id="password03" class="form-control" placeholder="Confirme su nueva contraseña"
                                            value={this.state.form.newConfPassword}
                                            onChange={(e) =>
                                                this.setState({
                                                    form: {
                                                        ...this.state.form,
                                                        newConfPassword: e.target.value
                                                    }
                                                })
                                            }
                                        />
                                        <div class="input-group-prepend">
                                            <a class="input-group-text" href={null} onClick={(e) => this.fnMostrarPassword03(e.target)}><i id="icon-password-03" class="fa fa-eye-slash"></i></a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="form-row" style={{ marginTop: "20px" }}>
                            <div className="col">
                                <div className="form-group" style={{ textAlign: "center" }}>
                                    <button
                                        style={{
                                            fontWeight: "bold",
                                            color: "black",
                                            borderColor: "white",
                                            width: "150px",
                                            backgroundColor: "white",
                                        }}
                                        type="button"
                                        onClick={() => this.fnLimpiarForm()}
                                    >
                                        Limpiar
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
                                        onClick={() => {
                                            this.fnCambiarPassword()
                                        }}
                                    >
                                        Guardar
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
                <FooterSesion />
                <div hidden id="spinner">
                    <span id="div_mensaje_spinner" className="div_comentario_spinner">
                    </span>
                </div>
            </React.Fragment>
        );
    }
}