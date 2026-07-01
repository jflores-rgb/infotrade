import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, NP1ESTILOS, API_URL, DOMINIO, FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, FN_GENERA_AUDITORIA } from '../../Constantes';
import HeaderReportesB from '../Comunes/HeaderReportesB';
import FooterSesion from '../Comunes/FooterSesion';
import MenuLateralPerfil from '../Comunes/MenuLateralPerfil';
import ReactGA from "react-ga";
import $ from "jquery"

export class PerfilDatosExt extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            usuario: {
                nombres: "",
                apellidos: "",
                organizacion: "",
                tipoOganizacionSeleccion: "-1",
                entidadSeleccion: "-1",
                email: "",
                paisSeleccion: "-1",
                regionSeleccion: "-1",
                provinciaSeleccion: "-1",
                distritoSeleccion: "-1",
                vigencia: "",
                vigenciaInDias: "",
                fechaUltimoAcceso: ""
            },
            usuarioInitial: {
                nombres: "",
                apellidos: "",
                organizacion: "",
                tipoOganizacionSeleccion: "-1",
                entidadSeleccion: "-1",
                email: "",
                paisSeleccion: "-1",
                regionSeleccion: "-1",
                provinciaSeleccion: "-1",
                distritoSeleccion: "-1",
                vigencia: "",
                vigenciaInDias: "",
                fechaUltimoAcceso: ""
            },
            entidad: [],
            pais: [],
            region: [],
            provincia: [],
            distrito: [],
            tipoOganizacion: [],
            estado: [],
        };
    }

    componentDidMount() {

        this.comboEstado();
        this.comboTipoOrganizacion();
        this.comboEntidad();
        this.comboPais();

        document.body.className = "hold-transition sidebar-mini layout-fixed";

        var datosSession = FN_RECUPERA_TOKEN();

        if (datosSession == null) {
            alert("Sesión expirada, por favor vuelva a ingresar sus credenciales");
            window.location.href = "/login";
        } else {

            if (datosSession.rol != "PERFIL_USUARIO_EXTERNO") {
                window.location.href = "/noTieneAcceso";
            }

            this.fnGetUserPerfil();

            var vUSUARIO = datosSession.username;
            var vCODIGO_OPCION = "DATOS_USUARIO_PERFIL";
            var vCODIGO_PAGINA = "DATOS_USUARIO_PERFIL";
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

    // fnRegistrarAuditoria(
    //     vUSUARIO,
    //     vCODIGO_OPCION,
    //     vCODIGO_PAGINA,
    //     vCODIGO_SUBPAGINA
    // ) {
    //     const url = `${API_URL}user/RegistrarAuditoria`;

    //     axios
    //         .post(
    //             url,
    //             {
    //                 UsuarioAuditoria: vUSUARIO,
    //                 CodigoOpcionAuditoria: vCODIGO_OPCION,
    //                 CodigoPaginaAuditoria: vCODIGO_PAGINA,
    //                 CodigoSubPaginaAuditoria: vCODIGO_SUBPAGINA,
    //             },
    //             { headers: { Accept: "application/json" } }
    //         )
    //         .then((data) => {
    //             if (data.data.CODIGO_ERROR == "0") {
    //                 // alert("Auditoria correcta...");
    //             }
    //         })
    //         .catch(function (error) {
    //             console.log(error);
    //             alert("Error de comunicación");
    //         });
    // }

    comboEstado = () => {
        const spinner = document.getElementById("spinner");
        spinner.removeAttribute("hidden");

        const url = `${API_URL}ModuloAdministrador/ConsultarCombo`;

        axios.post(url, {
            codigo: DOMINIO.find((x) => x.TEXTO == "EstadoUsuario").CODIGO
        })
            .then((res) => res.data)
            .then((data) => {
                this.setState({
                    estado: data.vResult,
                });

                spinner.setAttribute("hidden", "");
            })
            .catch((error) => {
                spinner.setAttribute("hidden", "");
                alert("Error de comunicación: " + error);
            });
    };

    comboTipoOrganizacion = () => {
        const spinner = document.getElementById("spinner");
        spinner.removeAttribute("hidden");

        const url = `${API_URL}ModuloAdministrador/ConsultarCombo`;

        axios.post(url, {
            codigo: DOMINIO.find((x) => x.TEXTO == "TipoOrganizacion").CODIGO
        })
            .then((res) => res.data)
            .then((data) => {
                this.setState({
                    tipoOganizacion: data.vResult,
                });

                spinner.setAttribute("hidden", "");
            })
            .catch((error) => {
                spinner.setAttribute("hidden", "");
                alert("Error de comunicación: " + error);
            });
    };

    comboEntidad = () => {
        const spinner = document.getElementById("spinner");
        spinner.removeAttribute("hidden");

        const url = `${API_URL}ModuloAdministrador/ComboEntidad`;

        axios.post(url)
            .then((res) => res.data)
            .then((data) => {
                this.setState({
                    entidad: data.vResult,
                });

                spinner.setAttribute("hidden", "");
            })
            .catch((error) => {
                spinner.setAttribute("hidden", "");
                alert("Error de comunicación: " + error);
            });
    };

    comboPais = () => {
        const spinner = document.getElementById("spinner");
        spinner.removeAttribute("hidden");

        const url = `${API_URL}ModuloAdministrador/ComboPais`;

        axios.post(url)
            .then((res) => res.data)
            .then((data) => {
                this.setState({
                    pais: data.vResult,
                });

                spinner.setAttribute("hidden", "");
            })
            .catch((error) => {
                spinner.setAttribute("hidden", "");
                alert("Error de comunicación: " + error);
            });
    };

    onChangePais = (valor) => {
        this.setState({
            usuario: {
                ...this.state.usuario,
                paisSeleccion: valor
            }

        });

        if (valor == "PE") {
            this.setState({ region: [] }, () => this.comboRegion());
        } else {
            this.setState({ region: [], provincia: [], distrito: [] });
        }
    };

    comboRegion = () => {
        const spinner = document.getElementById("spinner");
        spinner.removeAttribute("hidden");

        const url = `${API_URL}ModuloAdministrador/ComboRegion`;

        axios.post(url)
            .then((res) => res.data)
            .then((data) => {
                this.setState({
                    region: data.vResult,
                });

                spinner.setAttribute("hidden", "");
            })
            .catch((error) => {
                spinner.setAttribute("hidden", "");
                alert("Error de comunicación: " + error);
            });
    };

    onChangeRegion = (valor) => {
        this.setState({
            usuario: {
                ...this.state.usuario,
                regionSeleccion: valor
            }
        });

        if (valor != "-1") {
            this.setState({ provincia: [] }, () => this.comboProvincia());
        } else {
            this.setState({ provincia: [], distrito: [] });
        }
    };

    comboProvincia = () => {
        const spinner = document.getElementById("spinner");
        spinner.removeAttribute("hidden");

        const url = `${API_URL}ModuloAdministrador/ComboProvincia`;

        axios.post(url,
            {
                codigoDepartamento: this.state.usuario.regionSeleccion
            })
            .then((res) => res.data)
            .then((data) => {
                this.setState({
                    provincia: data.vResult,
                });

                spinner.setAttribute("hidden", "");
            })
            .catch((error) => {
                spinner.setAttribute("hidden", "");
                alert("Error de comunicación: " + error);
            });
    };

    onChangeProvincia = (valor) => {
        this.setState({
            usuario: {
                ...this.state.usuario,
                provinciaSeleccion: valor
            }
        });

        if (valor != "-1") {
            this.setState({ distrito: [] }, () => this.comboDistrito());
        } else {
            this.setState({ distrito: [] });
        }
    };

    comboDistrito = () => {
        const spinner = document.getElementById("spinner");
        spinner.removeAttribute("hidden");

        const url = `${API_URL}ModuloAdministrador/ComboDistrito`;

        axios.post(url, {
            codigoProvincia: this.state.usuario.provinciaSeleccion,
        })
            .then((res) => res.data)
            .then((data) => {
                this.setState({
                    distrito: data.vResult,
                });

                spinner.setAttribute("hidden", "");
            })
            .catch((error) => {
                spinner.setAttribute("hidden", "");
                alert("Error de comunicación: " + error);
            });
    };

    limpiarForm = () => {
        let usuario = {
            nombres: "",
            apellidos: "",
            organizacion: "",
            tipoOganizacionSeleccion: "-1",
            entidadSeleccion: "-1",
            email: "",
            paisSeleccion: "-1",
            regionSeleccion: "-1",
            provinciaSeleccion: "-1",
            distritoSeleccion: "-1",
            vigencia: "",
            vigenciaInDias: "",
            fechaUltimoAcceso: ""
        };

        this.setState({
            usuario: usuario
        });
    }

    fnGetUserPerfil = () => {
        let datosSession = FN_RECUPERA_TOKEN();
        let correo = datosSession.username;

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute("hidden");

        const url = `${API_URL}UserPerfil/ObtenerUsuarioPerfil?correo=${correo}`;

        axios.get(url)
            .then((data) => {
                let user = data.data.vResult;

                let usuario = {
                    nombres: user.Nombres,
                    apellidos: user.Apellidos,
                    organizacion: user.Organizacion,
                    tipoOganizacionSeleccion: user.TipoOrganizacion,
                    entidadSeleccion: user.EntidadId,
                    email: user.Correo,
                    paisSeleccion: user.CodigoPais,
                    regionSeleccion: user.CodigoDepartamento,
                    provinciaSeleccion: user.CodigoProvincia,
                    distritoSeleccion: user.CodigoDistrito,
                    vigencia: user.Vigencia,
                    vigenciaInDias: user.DiaRestantes,
                    fechaUltimoAcceso: user.FechaUltimoAcceso
                };

                this.onChangePais(user.CodigoPais);
                this.onChangeRegion(user.CodigoDepartamento);
                this.onChangeProvincia(user.CodigoProvincia);

                this.setState({
                    usuario: usuario,
                    usuarioInitial: usuario
                });

                spinner.setAttribute("hidden", "");
            })
            .catch((error) => {
                spinner.setAttribute("hidden", "");
                alert("Error de comunicación: " + error);
            });
    }

    fnEditarUserPerfil = () => {
        if (!this.fnIsValidateForm()) return;

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute("hidden");

        const url = `${API_URL}UserPerfil/EditarUsuarioPerfil`;

        axios.post(url,
            {
                "Nombres": this.state.usuario.nombres
                , "Apellidos": this.state.usuario.apellidos
                , "Organizacion": this.state.usuario.organizacion
                , "TipoOrganizacion": this.state.usuario.tipoOganizacionSeleccion
                , "EntidadId": this.state.usuario.entidadSeleccion
                , "CodigoPais": this.state.usuario.paisSeleccion
                , "CodigoDepartamento": this.state.usuario.regionSeleccion
                , "CodigoProvincia": this.state.usuario.provinciaSeleccion
                , "CodigoDistrito": this.state.usuario.distritoSeleccion
                , "Correo": FN_RECUPERA_TOKEN().username

            }
            , { headers: { 'Accept': 'application/json' } })
            .then((data) => {
                spinner.setAttribute("hidden", "");
                $('.alert').hide();
                $('.alert-success').show();
                $("#spn_success_registro").html("Datos actualizados con éxito");

                setTimeout(() => {
                    $('.alert').hide();
                }, 2500);
            })
            .catch((error) => {
                spinner.setAttribute("hidden", "");
                alert("Error de comunicación: " + error);
            });
    }

    fnIsValidateForm = () => {
        let user = this.state.usuario;

        $("#spn_alertas_registro").html("");
        $('.alert').hide();

        if (user.nombres == '') {
            $("#spn_alertas_registro").html($("#spn_alertas_registro").html() + "<li>Debe ingresar sus Nombres</li>");
        }
        if (user.apellidos == '') {
            $("#spn_alertas_registro").html($("#spn_alertas_registro").html() + "<li>Debe ingresar sus Apellidos</li>");
        }
        if (user.organizacion == '') {
            $("#spn_alertas_registro").html($("#spn_alertas_registro").html() + "<li>Debe ingresar su organización</li>");
        }
        if (user.tipoOganizacionSeleccion == '-1') {
            $("#spn_alertas_registro").html($("#spn_alertas_registro").html() + "<li>Debe seleccionar el tipo de organización</li>");
        }
        if (user.entidadSeleccion == '-1') {
            $("#spn_alertas_registro").html($("#spn_alertas_registro").html() + "<li>Debe seleccionar una entidad</li>");
        }
        if (user.paisSeleccion == '-1') {
            $("#spn_alertas_registro").html($("#spn_alertas_registro").html() + "<li>Debe seleccionar su país de residencia</li>");
        }

        if (user.paisSeleccion == 'PE') {
            if (user.regionSeleccion == '-1') {
                $("#spn_alertas_registro").html($("#spn_alertas_registro").html() + "<li>Debe seleccionar el departamento</li>");
            }
            if (user.provinciaSeleccion == '-1') {
                $("#spn_alertas_registro").html($("#spn_alertas_registro").html() + "<li>Debe seleccionar la provincia</li>");
            }
            if (user.distritoSeleccion == '-1') {
                $("#spn_alertas_registro").html($("#spn_alertas_registro").html() + "<li>Debe seleccionar el distrito</li>");
            }
        }


        if ($("#spn_alertas_registro").html() != "") {
            $('.alert-warning').show();
            window.location.href = '#div_alertas';
            return false;
        }

        return true;
    }

    fnRevertirCambios = () => {
        let userInitial = this.state.usuarioInitial;

        let user = {
            nombres: userInitial.nombres,
            apellidos: userInitial.apellidos,
            organizacion: userInitial.organizacion,
            tipoOganizacionSeleccion: userInitial.tipoOganizacionSeleccion,
            entidadSeleccion: userInitial.entidadSeleccion,
            email: userInitial.email,
            paisSeleccion: userInitial.paisSeleccion,
            regionSeleccion: userInitial.regionSeleccion,
            provinciaSeleccion: userInitial.provinciaSeleccion,
            distritoSeleccion: userInitial.distritoSeleccion,
            vigencia: userInitial.vigencia,
            vigenciaInDias: userInitial.vigenciaInDias,
            fechaUltimoAcceso: userInitial.fechaUltimoAcceso
        };
        console.log(userInitial.paisSeleccion);
        this.onChangePais(userInitial.paisSeleccion);
        this.onChangeRegion(userInitial.regionSeleccion);
        this.onChangeProvincia(userInitial.provinciaSeleccion);

        this.setState({ usuario: user });
    }

    render() {
        return (
            <React.Fragment>
                <HeaderReportesB />
                <MenuLateralPerfil />
                <section style={NP1ESTILOS} className="content-wrapper">
                    <div className="content-header" style={{ padding: "15px 0.5rem" }}>
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    <h1 className="m-0 text-dark">Datos del Usuario</h1>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div>
                        <br></br>
                        <div id="div_alertas" style={{ display: "block" }}>
                            <div className="alert alert-warning oculto" role="alert">
                                <strong>Alerta!</strong> Corregir los siguientes datos para poder proceder con la actualización de sus datos:
                                <br />
                                <span id="spn_alertas_registro"></span>
                            </div>
                            <div className="alert alert-danger oculto " role="alert">
                                <strong>Error!</strong>
                                <span id="spn_error_registro"> Error </span>
                            </div>
                            <div className="alert alert-success oculto " role="alert">
                                <span id="spn_success_registro"></span>
                            </div>
                        </div>
                        <div
                            className="form-row"
                            style={{ marginLeft: "20px", marginRight: "20px" }}
                        >
                            <div className="col">
                                <div className="form-group">
                                    <label>Nombres</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Ingrese nombre"
                                        value={this.state.usuario.nombres}
                                        onChange={(e) =>
                                            this.setState({
                                                usuario: {
                                                    ...this.state.usuario,
                                                    nombres: e.target.value,
                                                },
                                            })
                                        }
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Organización</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Ingrese Organización"
                                        value={this.state.usuario.organizacion}
                                        onChange={(e) =>
                                            this.setState({
                                                usuario: {
                                                    ...this.state.usuario,
                                                    organizacion: e.target.value,
                                                },
                                            })
                                        }
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Entidad</label>
                                    <select
                                        value={this.state.usuario.entidadSeleccion}
                                        onChange={(e) =>
                                            this.setState({
                                                usuario: {
                                                    ...this.state.usuario,
                                                    entidadSeleccion: e.target.value
                                                }
                                            })
                                        }
                                        className="form-control"
                                    >
                                        <option value={"-1"}>Seleccione una opción</option>
                                        {this.state.entidad.map((valor, index) => (
                                            <option key={valor.VALOR} value={valor.VALOR}>
                                                {valor.TEXTO}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-row">
                                    <div className="col-6">
                                        <div className="form-group">
                                            <label>País</label>
                                            <select
                                                value={this.state.usuario.paisSeleccion}
                                                onChange={(e) => this.onChangePais(e.target.value)}
                                                className="form-control"
                                            >
                                                <option value={"-1"}>Seleccione una opción</option>
                                                {this.state.pais.map((valor, index) => (
                                                    <option key={index} value={valor.VALOR}>
                                                        {valor.TEXTO}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    <div className="col-6">
                                        <div className="form-group">
                                            <label>Región</label>
                                            <select
                                                value={this.state.usuario.regionSeleccion}
                                                onChange={(e) => this.onChangeRegion(e.target.value)}
                                                disabled={
                                                    this.state.usuario.paisSeleccion == "PE" ? false : true
                                                }
                                                className="form-control"
                                            >
                                                <option value={"-1"}>Seleccione una opción</option>
                                                {this.state.region.map((valor, index) => (
                                                    <option key={index} value={valor.VALOR}>
                                                        {valor.TEXTO}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Fecha de último acceso</label>
                                    <input
                                        disabled
                                        type="text"
                                        className="form-control"
                                        value={this.state.usuario.fechaUltimoAcceso}
                                    />
                                </div>
                            </div>
                            <div className="col">
                                <div className="form-group">
                                    <label>Apellidos</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Ingrese apellidos"
                                        value={this.state.usuario.apellidos}
                                        onChange={(e) =>
                                            this.setState({
                                                usuario: {
                                                    ...this.state.usuario,
                                                    apellidos: e.target.value,
                                                },
                                            })
                                        }
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Tipo Organización</label>
                                    <select
                                        value={this.state.usuario.tipoOganizacionSeleccion}
                                        onChange={(e) =>
                                            this.setState({
                                                usuario: {
                                                    ...this.state.usuario,
                                                    tipoOganizacionSeleccion: e.target.value
                                                }
                                            })
                                        }
                                        className="form-control"
                                    >
                                        <option value={"-1"}>Seleccione una opción</option>
                                        {this.state.tipoOganizacion.map((valor, index) => (
                                            <option key={valor.VALOR} value={valor.TEXTO}>
                                                {valor.TEXTO}
                                            </option>
                                        ))}
                                    </select>
                                </div>
                                <div className="form-group">
                                    <label>Correo Electrónico</label>
                                    <input
                                        disabled
                                        type="text"
                                        className="form-control"
                                        placeholder="Ingrese Correo Electrónico"
                                        value={this.state.usuario.email}
                                    />
                                </div>
                                <div className="form-row">
                                    <div className="col-6">
                                        <div className="form-group">
                                            <label>Provincia</label>
                                            <select
                                                value={this.state.usuario.provinciaSeleccion}
                                                onChange={(e) =>
                                                    this.onChangeProvincia(e.target.value)
                                                }
                                                disabled={
                                                    this.state.usuario.paisSeleccion == "PE" &&
                                                        this.state.usuario.regionSeleccion != "-1"
                                                        ? false
                                                        : true
                                                }
                                                className="form-control"
                                            >
                                                <option value={"-1"}>Seleccione una opción</option>
                                                {this.state.provincia.map((valor, index) => (
                                                    <option key={index} value={valor.VALOR}>
                                                        {valor.TEXTO}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                    <div className="col-6">
                                        <div className="form-group">
                                            <label>Distrito</label>
                                            <select
                                                value={this.state.usuario.distritoSeleccion}
                                                onChange={(e) =>
                                                    this.setState({
                                                        //distritoSeleccion: e.target.value,
                                                        usuario: {
                                                            ...this.state.usuario,
                                                            distritoSeleccion: e.target.value,
                                                        },
                                                    })
                                                }
                                                disabled={
                                                    this.state.usuario.paisSeleccion == "PE" &&
                                                        this.state.usuario.regionSeleccion != "-1" &&
                                                        this.state.usuario.provinciaSeleccion != "-1"
                                                        ? false
                                                        : true
                                                }
                                                className="form-control"
                                            >
                                                <option value={"-1"}>Seleccione una opción</option>
                                                {this.state.distrito.map((valor, index) => (
                                                    <option key={index} value={valor.VALOR}>
                                                        {valor.TEXTO}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <label>Vigencia de Accceso (días)</label>
                                    <input
                                        disabled
                                        className="form-control"
                                        value={this.state.usuario.vigenciaInDias}
                                    />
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
                                        onClick={() => this.fnRevertirCambios()}
                                    >
                                        Revertir Cambios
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
                                        id="btnGuardarEditarUsuario"
                                        onClick={() => {
                                            // this.habilitarButtonGuardarUsuario(true);
                                            this.fnEditarUserPerfil();
                                        }}
                                    >
                                        Guardar
                                    </button>
                                </div>
                            </div>
                        </div>
                        <div id="div_alertas" className="oculto">
                            <br />
                            <div className="alert alert-warning" role="alert">
                                <strong>Alerta!</strong> Corregir los siguientes datos:
                                <br />
                                <span id="spn_alertas_registro"></span>
                            </div>
                        </div>
                        <br />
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