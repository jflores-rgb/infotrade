import React from 'react';
import Footer from '../Comunes/Footer';
import HeaderRegistro from '../Comunes/HeaderRegistro';
import axios from 'axios';
import $ from "jquery";
import {
    API_URL, FN_SOLO_NUMEROS, FN_VALIDAR_EMAIL, FN_VALIDAR_CONTRASENIA_SEGURA, CONFIGURACION_UBIGEO_DEPARTAMENTO_DEFECTO,
    CONFIGURACION_UBIGEO_PROVINCIA_DEFECTO, CONFIGURACION_UBIGEO_DISTRITO_DEFECTO, CONFIGURACION_PAIS_DEFECTO, CONFIGURACION_UBIGEO_SIN_UBIGEO_DEPARTAMENTO,
    CONFIGURACION_UBIGEO_SIN_UBIGEO_PROVINCIA, CONFIGURACION_UBIGEO_SIN_UBIGEO_DISTRITO, FN_GENERA_TOKEN, GOOGLE_ANALYTICS_CODE,
    FN_VALIDAR_SOLO_LETRAS_CON_ESPACIO, FN_RECUPERA_TOKEN, CONFIGURACION_ORGANIZACION_DEFECTO_USUARIOS_INTERNOS,
    CONFIGURACION_TIPO_ORGANIZACION_DEFECTO_USUARIOS_INTERNOS
} from '../../Constantes';
import Captcha from "./Captcha";
import ReactGA from "react-ga";

export default class SolicitarAcceso extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            departamentos: []
            , provincias: []
            , distritos: []
            , valoresURL: [{
                pPais: CONFIGURACION_PAIS_DEFECTO
                , pDepartamento:   CONFIGURACION_UBIGEO_DEPARTAMENTO_DEFECTO 
                , pProvincia:  CONFIGURACION_UBIGEO_PROVINCIA_DEFECTO
                , pDistrito:  CONFIGURACION_UBIGEO_DISTRITO_DEFECTO
            }],
            correos: "",
            entidad: [],
            entidadSeleccion: "-1",
            isComplete: false,
            intentos: 0,
            nombres: "",
            apellidos: "",
            email: "",
            isEmail: false,
            isInterno: false,
            isInternoBlocked: false
        }
        this.fnSoloNumeros = this.fnSoloNumeros.bind(this);
        this.fnChangeControl = this.fnChangeControl.bind(this);
        this.fnCargarProvincia = this.fnCargarProvincia.bind(this);
        this.fnCargarDistrito = this.fnCargarDistrito.bind(this);
        this.fnRegistrar = this.fnRegistrar.bind(this);
        this.fnCerrarPopup = this.fnCerrarPopup.bind(this);
    }


    async componentDidMount() {
        if (FN_RECUPERA_TOKEN() != null) {
            window.location.href = "/estadisticas";
        }

        let codigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
                
        ReactGA.initialize(codigoGoogleAnalytics);
        ReactGA.pageview(window.location.pathname);

        var url = `${API_URL}Comunes?TipoConsulta=EjecutarDepartamento`;
        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    departamentos: data.vResult
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });

        await this.fnCargarProvincia(CONFIGURACION_UBIGEO_DEPARTAMENTO_DEFECTO);
        await this.fnCargarDistrito(CONFIGURACION_UBIGEO_PROVINCIA_DEFECTO);
        document.body.id = "registro";
        await this.comboEntidad();
        await this.fnCargarCorreosInternos();
    }

    async fnCargarCorreosInternos() {
        const url = `${API_URL}Comunes/ListarCorreoInternos`;
        axios.post(url, {}
            , { headers: { 'Accept': 'application/json' } })
        .then((data) => {
            this.setState({
                correos: data.data.vResult.VALOR == null ? "" : data.data.vResult.VALOR.toUpperCase().split(';')
            });
        })
        .catch(function (error) {
            console.log(error);
            alert('Error de comunicación con el Backend');
        });
    }

    async fnCargarProvincia(pCodigoDepartamento) {
        const url = `${API_URL}Comunes?TipoConsulta=EjecutarProvincia&CODIGODEPARTAMENTO=` + pCodigoDepartamento;
        axios.get(url).then(res => res.data)
        .then((data) => {
            this.setState({
                provincias: data.vResult
            });
        }).catch(error => {
            alert('Error de comunicación con el Backend');
        });
    }

    async fnCargarDistrito(pCodigoProvincia) {
        if (pCodigoProvincia != "") {
            const url = `${API_URL}Comunes?TipoConsulta=EjecutarDistrito&CODIGOPROVINCIA=` + pCodigoProvincia;
            axios.get(url).then(res => res.data)
                .then((data) => {
                    this.setState({
                        distritos: data.vResult
                    });
                }).catch(error => {
                    alert('Error de comunicación con el Backend');
                });
        } else {
            this.setState({
                distritos: []
            });
        }
    }

    fnChangeControl(e) {
        var vCodigoDepa = "";
        var vCodigoProv = "";
        var vCodigoDist = "";

        if (e.target.id == "REG_pais") {
            if (e.target.value != CONFIGURACION_PAIS_DEFECTO) {
                document.getElementById("REG_departamento").disabled = true;
                document.getElementById("REG_provincia").disabled = true;
                document.getElementById("REG_distrito").disabled = true;
                this.fnCargarProvincia(CONFIGURACION_UBIGEO_SIN_UBIGEO_DEPARTAMENTO);
                this.fnCargarDistrito(CONFIGURACION_UBIGEO_SIN_UBIGEO_PROVINCIA);
                vCodigoDepa = CONFIGURACION_UBIGEO_SIN_UBIGEO_DEPARTAMENTO;
                vCodigoProv = CONFIGURACION_UBIGEO_SIN_UBIGEO_PROVINCIA;
                vCodigoDist = CONFIGURACION_UBIGEO_SIN_UBIGEO_DISTRITO;
            } else {
                this.fnCargarProvincia(CONFIGURACION_UBIGEO_DEPARTAMENTO_DEFECTO);
                this.fnCargarDistrito(CONFIGURACION_UBIGEO_PROVINCIA_DEFECTO);
                document.getElementById("REG_departamento").disabled = false;
                document.getElementById("REG_provincia").disabled = false;
                document.getElementById("REG_distrito").disabled = false;
                vCodigoDepa = CONFIGURACION_UBIGEO_DEPARTAMENTO_DEFECTO;
                vCodigoProv = CONFIGURACION_UBIGEO_PROVINCIA_DEFECTO;
                vCodigoDist = CONFIGURACION_UBIGEO_DISTRITO_DEFECTO;
            }
        }

        if (e.target.id == "REG_departamento") {
            this.fnCargarProvincia(e.target.value);
            this.fnCargarDistrito("");
            vCodigoDepa = e.target.value;
            vCodigoProv = "";
            vCodigoDist = "";
        }

        if (e.target.id == "REG_provincia") {
            this.fnCargarDistrito(document.getElementById("REG_provincia").value);
            vCodigoDepa = this.state.valoresURL[0].pDepartamento;
            vCodigoProv = e.target.value;
            vCodigoDist = "";
        }

        if (e.target.id == "REG_distrito") {
            vCodigoDepa = this.state.valoresURL[0].pDepartamento;
            vCodigoProv = this.state.valoresURL[0].pProvincia;
            vCodigoDist = e.target.value;
        }

        const VALORES_URL = [
            {
                pDepartamento: vCodigoDepa
                , pProvincia: vCodigoProv
                , pDistrito: vCodigoDist
                , pPais: (e.target.id == "REG_pais" ? e.target.value : this.state.valoresURL[0].pPais)
            }
        ];

        this.setState({
            valoresURL: VALORES_URL
        });
    }

    fnSoloNumeros(e) {
        return FN_SOLO_NUMEROS(e);
    }

    fnCerrarPopup() {
        $('.alert').hide();
    }

    fnLogin(email, password) {
        var vEmail = email;
        var vPassword = password;
        const spinner = document.getElementById("spinner");
        const url = `${API_URL}user/validate`;

        spinner.removeAttribute('hidden');
        axios.post(url,
            {
                "Login": vEmail
                , "Contrasenia": vPassword
            }
            , { headers: { 'Accept': 'application/json' } })
        .then((data) => {
            if (data.data.CodigoRetorno != 0) {
                spinner.setAttribute('hidden', '');
            }

            if (data.data.CodigoRetorno == 0) {
                if (data.data.Usuario.AUTENTICACION == "E" || data.data.Usuario.AUTENTICACION == "I") {
                    FN_GENERA_TOKEN(data.data.Usuario.CorreoElectronico, data.data.Usuario.Nombre, data.data.Usuario.AUTENTICACION, data.data.Usuario.ROL, data.data.Usuario.CodigoUsuario);
                    setTimeout(function () {
                        window.location.href = '/estadisticas';
                    }, 2000);
                }
            }
            else if (data.data.CodigoRetorno == 1) {
                $("#spn_alertas_registro").html(data.data.MensajeError);
                $('.alert-warning').show();
            } else if (data.data.CodigoRetorno == 2) {
                $("#spn_error_registro").html(data.data.MensajeError);
                $('.alert-danger').show();
            }

        })
        .catch(function (error) {
            alert('Error de comunicación');
        });
    }

    fnRegistrar(e) {
        // Bloquear registro si el correo pertenece a un dominio institucional de PromPerú
        if (this.state.isInternoBlocked) {
            $("#spn_alertas_registro").html("En caso de ser usuario de PROMPERÚ, utilice los canales oficiales de la institución para recuperar su contraseña. <a href='/login'>Iniciar sesión</a>.");
            $('.alert-warning').show();
            window.location.href = '#div_alertas';
            return;
        }
        $("#inputEmail").val($("#inputEmail").val().trim());
        $("#inputPassword").val($("#inputPassword").val());
        $("#inputPassword2").val($("#inputPassword2").val());
        $("#inputNombre").val($("#inputNombre").val().trim());
        $("#inputApellido").val($("#inputApellido").val().trim());
        $("#inputNroDocumento").val($("#inputNroDocumento").val().trim());
        $("#inputOrganizacion").val($("#inputOrganizacion").val().trim());

        var vEmail = $("#inputEmail").val();
        var vPassword = $("#inputPassword").val();
        var vPassword2 = $("#inputPassword2").val();
        var vNombres = $("#inputNombre").val();
        var vApellidos = $("#inputApellido").val();
        var vNroDocumento = "";
        var vOrganizacion = $("#inputOrganizacion").val();
        var vTipoDocumento = "";
        var vSexo = $("#select_sexo").val();
        var vEntidad = $("#cboEntidad").val();
        var vPais = $("#REG_pais").val();
        var vDepartamento = $("#REG_departamento").val();
        var vProvincia = $("#REG_provincia").val();
        var vDistrito = $("#REG_distrito").val();
        var vTipoOrganizacion = "PÚBLICA";

        $("#spn_alertas_registro").html("");
        $('.alert').hide();
 { /*

        if (!document.querySelector('#flexCheckChecked').checked) {
            $("#spn_alertas_registro").html($("#spn_alertas_registro").html() + "<li>Debe aceptar las políticas de privacidad.</li>");
        } */ }

        if (!FN_VALIDAR_EMAIL(vEmail)) {
            $("#spn_alertas_registro").html($("#spn_alertas_registro").html() + "<li>Debe ingresar un correo electrónico válido</li>");
        }

        if (vPassword == "" || vPassword2 == "") {
            $("#spn_alertas_registro").html($("#spn_alertas_registro").html() + "<li>La contraseña no puede estar vacía.</li>");
        } else {
            if (this.state.isInterno) {
                if (vPassword != vPassword2) {
                    $("#spn_alertas_registro").html($("#spn_alertas_registro").html() + "<li>Las contraseñas no concuerdan.</li>");
                }
            } else if (!FN_VALIDAR_CONTRASENIA_SEGURA(vPassword)) {
                $("#spn_alertas_registro").html($("#spn_alertas_registro").html() + "<li>La contraseña no cumple con los requisitos de seguridad. Debe tener un mínimo de 8 caracteres e incluir al menos un número y una mayúscula.</li>");
            } else {
                if (vPassword != vPassword2) {
                    $("#spn_alertas_registro").html($("#spn_alertas_registro").html() + "<li>Las contraseñas no concuerdan.</li>");
                }
            }
        }
       if (vSexo == "") {
            $("#spn_alertas_registro").html($("#spn_alertas_registro").html() + "<li>Saludo</li>");
        }

        if (vNombres == "") {
            $("#spn_alertas_registro").html($("#spn_alertas_registro").html() + "<li>Nombre</li>");
        }

        if (vApellidos == "") {
            $("#spn_alertas_registro").html($("#spn_alertas_registro").html() + "<li>Apellido</li>");
        }

                     

        if (vDepartamento == "") {
            $("#spn_alertas_registro").html($("#spn_alertas_registro").html() + "<li>Departamento</li>");
        }

        if (vProvincia == "") {
            $("#spn_alertas_registro").html($("#spn_alertas_registro").html() + "<li>Provincia</li>");
        }

        if (vDistrito == "") {
            $("#spn_alertas_registro").html($("#spn_alertas_registro").html() + "<li>Distrito</li>");
        }

        if (vOrganizacion == "") {
            $("#spn_alertas_registro").html($("#spn_alertas_registro").html() + "<li>Nombre de la organización</li>");
        }

        if (vEntidad == "") {
            $("#spn_alertas_registro").html($("#spn_alertas_registro").html() + "<li>Tipo de organización</li>");
        }
    
   {/*}     if (vTipoOrganizacion == "") {
            $("#spn_alertas_registro").html($("#spn_alertas_registro").html() + "<li>Debe seleccionar el tipo de organización</li>");
        } 
*/}



        if ($("#spn_alertas_registro").html() != "") {
            $('.alert-warning').show();
            window.location.href = '#div_alertas';
            return;
        }

        const spinner = document.getElementById("spinner");
        const url = `${API_URL}user/RegistrarUsuario`;
        let ubicacion = $('#REG_departamento').find(":selected").text() + "/" + $('#REG_provincia').find(":selected").text() + "/" + $('#REG_distrito').find(":selected").text();
        
        spinner.removeAttribute('hidden');
        axios.post(url,
            {
                "CorreoElectronico": vEmail
                , "Contrasenia": vPassword
                , "Nombre": vNombres
                , "Apellido": vApellidos
                , "TipoDocumento": vTipoDocumento
                , "NumeroDocumento": vNroDocumento
                , "Sexo": vSexo
                , "CodigoPais": vPais
                , "CodigoDepartamento": vDepartamento
                , "CodigoProvincia": vProvincia
                , "CodigoDistrito": vDistrito
                , "Organizacion": vOrganizacion
                , "TipoOrganizacion": vTipoOrganizacion
                , "EntidadId": vEntidad
                , "Ubicacion": ubicacion,
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((data) => {
                $("#spn_success_registro").html("");
                spinner.setAttribute('hidden', '');

                if (data.data.CodigoRetorno == 0) {

                    if (data.data.TipoUsuario == "E") {
                        $('.alert-success').show();
                        $("#spn_success_registro").html("Su cuenta ha sido creada exitosamente, usted recibirá un correo electrónico de confirmación.");
                        setTimeout(function () {
                            window.location.href = '/login';
                        }, 8000);
                    }
                    if (data.data.TipoUsuario == "I") {
                        $('.alert-success').show();
                        if (this.state.intentos === 0) {
                            $("#spn_success_registro").html("Bienvenido/a " + vNombres, ", ahora puedes ingresar a las opciones de INFOTRADE");
                            window.location.href = '#spn_success_registro';
                        } else {
                            $("#spn_success_registro").html("Satisfactorio. Sus datos bridados fueron registrados correctamente");
                            window.location.href = '#spn_success_registro';
                        }
                        this.setState({
                            intentos: this.state.intentos + 1,
                        })
                        setTimeout(() => {
                            this.fnLogin(vEmail, vPassword);
                        })
                    }

                } else if (data.data.CodigoRetorno == 1) {
                    $("#spn_alertas_registro").html(data.data.MensajeError);
                    $('.alert-warning').show();
                } else if (data.data.CodigoRetorno == 2) {
                    $("#spn_error_registro").html(data.data.MensajeError);
                    $('.alert-danger').show();
                }

            })
            .catch(function (error) {
                console.log(error);
                alert('Error de comunicación');
            });
    }

    fnValidarTipoUusuario(vEmail) {
        const spinner = document.getElementById("spinner");
        const url = `${API_URL}user/TipoUsuario`;
        
        spinner.removeAttribute('hidden');
        axios.post(url,
            {
                CorreoElectronico: vEmail
            }
            , { headers: { 'Accept': 'application/json' } })
        .then((data) => {
            spinner.setAttribute('hidden', '');

            if (data.data.CodigoRetorno == 1) {
                document.getElementById("inputOrganizacion").value = CONFIGURACION_ORGANIZACION_DEFECTO_USUARIOS_INTERNOS;
                document.getElementById("inputOrganizacion").disabled = true;
                document.getElementById("select_tipoorganizacion").value = CONFIGURACION_TIPO_ORGANIZACION_DEFECTO_USUARIOS_INTERNOS;
                document.getElementById("select_tipoorganizacion").disabled = true;
                document.getElementById("REG_pais").disabled = true;
                document.getElementById("REG_departamento").disabled = true;
                document.getElementById("REG_provincia").disabled = true;
                document.getElementById("REG_distrito").disabled = true;

                this.setState({
                    valoresURL: [{
                        pPais: CONFIGURACION_PAIS_DEFECTO
                        , pDepartamento: CONFIGURACION_UBIGEO_DEPARTAMENTO_DEFECTO
                        , pProvincia: CONFIGURACION_UBIGEO_PROVINCIA_DEFECTO
                        , pDistrito: CONFIGURACION_UBIGEO_DISTRITO_DEFECTO
                    }]
                });
            } else {
                document.getElementById("inputOrganizacion").value = "";
                document.getElementById("inputOrganizacion").disabled = false;
                document.getElementById("select_tipoorganizacion").value = "";
                document.getElementById("select_tipoorganizacion").disabled = false;
                document.getElementById("REG_pais").disabled = false;
                document.getElementById("REG_departamento").disabled = false;
                document.getElementById("REG_provincia").disabled = false;
                document.getElementById("REG_distrito").disabled = false;
            }
        })
        .catch(function (error) {
            console.log(error);
            alert('Error de comunicación');
        });
    }

    async comboEntidad() {
        const spinner = document.getElementById("spinner");
        const url = `${API_URL}ModuloAdministrador/ComboEntidad`;
        
        spinner.removeAttribute("hidden");
        axios.post(url)
            .then((res) => res.data)
            .then((data) => {
                this.setState({
                    entidad: data.vResult,
                    isComplete: true,
                });

                spinner.setAttribute("hidden", "");
            })
            .catch((error) => {
                spinner.setAttribute("hidden", "");
                alert("Error de comunicación: " + error);
            });
    };

    fnIngresarNombre = (value) => {
        let validado = FN_VALIDAR_SOLO_LETRAS_CON_ESPACIO(value);
        this.setState({
            nombres: validado,
        });
    }

    fnIngresarApellido = (value) => {
        let validado = FN_VALIDAR_SOLO_LETRAS_CON_ESPACIO(value);
        this.setState({
            apellidos: validado,
        });
    }

    fnIngresarEmail = (value) => {
        let validado = !FN_VALIDAR_EMAIL(value);

        this.setState({
            email: value.trim(),
        });

        if (!FN_VALIDAR_EMAIL(value.trim())) {
            this.setState({
                isEmail: true,
                isInterno: false,
                isInternoBlocked: false
            });
            // Ocultar aviso institucional si el correo no es válido aún
            $('.alert-institucional').hide();
            $('.form-registro').show();
        } else {
            this.fnValidarTipoUusuario(value.trim());

            let input = value.trim().split('@');
            let isInterno = false;
            if (input.length > 1) {
                let email = '@' + input[1].toUpperCase();
                isInterno = this.state.correos === "" ? false : this.state.correos.filter(x => x === email).length > 0;
            }

            this.setState({
                isEmail: false,
                isInterno,
                isInternoBlocked: isInterno
            });

            if (isInterno) {
                // Mostrar aviso inmediato y ocultar el formulario
                $('.alert-institucional').show();
                $('.form-registro').hide();
            } else {
                $('.alert-institucional').hide();
                $('.form-registro').show();
            }
        }
    }

    render() {

        return (
            <React.Fragment>
                <HeaderRegistro></HeaderRegistro>
                <main>
                    <section className="Sesion">
                        <div className="container">
                            <div className="row justify-content-center">
                                <div className="col-12 col-md-11 col-lg-9">
                                    {/* Aviso para funcionarios de PromPerú — visible apenas detecta dominio interno */}
                                    <div className="alert alert-institucional oculto" role="alert" style={{ backgroundColor: '#fff3cd', border: '1px solid #ffc107', borderRadius: '8px', padding: '20px', marginBottom: '20px' }}>
                                        
                                        <p style={{ color: '#856404', marginBottom: '10px' }}>
                                            Utilice sus credenciales de PROMPERÚ para ingresar a Infotrade. 
                                        </p>
                                        <br />
                                        <a href="/login" className="btn" style={{ backgroundColor: '#c0392b', color: 'white', fontWeight: 'bold' }}>
                                            Ir a inicio de sesión
                                        </a>
                                    </div>

                                    <div id="div_alertas" style={this.state.isComplete ? {} : { display: "none" }}>
                                        <div className="alert alert-warning oculto" role="alert">
                                            <strong></strong> 
                                             Completar los siguientes datos:
                                            <br />
                                            <span id="spn_alertas_registro"></span>
                                        </div>
                                        <div className="alert alert-danger oculto " role="alert">
                                            <strong>Error</strong>
                                            <span id="spn_error_registro"> Error </span>
                                        </div>
                                        <div className="alert alert-success oculto " role="alert">
                                            <span id="spn_success_registro"></span>
                                        </div>
                                    </div>
                                    <div className="form-registro">
                                    <form className="form" autoComplete="off">
                                        <p className="form-title" style={{color: "#333"}}><strong >Crear cuenta</strong></p>
                                        <div className="datos-generales">
                                            <p className="form-subtitle" style={{color: "#333"}}>  </p>
                                            <div className="form-group bocadillo">
                                                <label htmlFor={"inputEmail"} className="sr-only">Email address</label>
                                                <input
    type="text"
    value={this.state.email}
    onChange={(e) => this.setState({ email: e.target.value.trim(), isEmail: false, isInternoBlocked: false })}
    onBlur={(e) => this.fnIngresarEmail(e.target.value)}
    id="inputEmail"
    className="form-control"
    placeholder="Correo electrónico"
    required
    autoFocus
/>
                                                <span className={`${this.state.isEmail ? 'tooltipinput' : 'oculto'}`}>El correo electrónico no tiene un formato válido</span>
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor={"inputPassword"} className="sr-only">Password</label>
                                                <input type="password" id="inputPassword" className="form-control noSpace" placeholder="Contraseña" required />
                                                {(this.state.isInterno) ?
                                                    <small className="form-text text-muted">Ingrese la contraseña de red/vpn</small>
                                                    :
                                                    <small className="form-text text-muted">La contraseña debe tener un mínimo de 8 caracteres e incluir al menos un número y una mayúscula.</small>
                                                }
                                            </div>
                                            <div className="form-group">
                                                <label htmlFor={"inputPassword2"} className="sr-only">Password</label>
                                                <input type="password" id="inputPassword2" className="form-control noSpace" placeholder="Confirmar contraseña" required />
                                            </div>
                                        </div>
                                        <p className="form-subtitle" style={{color: "#333"}}>  </p>
                                        <div className="form-row">
                                            <div className="form-group col-md-4">
                                                <label htmlFor={"select_sexo"} className="sr-only"></label>
                                                <select id="select_sexo" className="custom-select">
                                                    <option value={""} defaultValue>Saludo</option>
                                                    <option value="F">Señora</option>
                                                    <option value="M">Señor</option>
                                                </select>
                                            </div>
                                            <div className="col-md-4">
                                                <div className="form-group">
                                                    <input type="text" id="inputNombre" value={this.state.nombres} onChange={(e) => this.fnIngresarNombre(e.target.value)} className="form-control" placeholder="Nombres" />
                                                </div>
                                            </div>
                                            <div className="col-md-4">
                                                <div className="form-group">
                                                    <input type="text" id="inputApellido" value={this.state.apellidos} onChange={(e) => this.fnIngresarApellido(e.target.value)} className="form-control" placeholder="Apellidos" />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="form-row">
                                          { /*
                                             <div className="form-group col-md-3">
                                                <label htmlFor={"select_sexo"} className="sr-only"></label>
                                                <select id="select_sexo" className="custom-select">
                                                    <option value={""} defaultValue>Saludo</option>
                                                    <option value="F">Señora</option>
                                                    <option value="M">Señor</option>
                                                </select>
                                            </div> */ }
{ /*
                                            <div className="form-group col-md-3">
                                                <label htmlFor={"cboEntidad"} className="sr-only"></label>
                                                <select
                                                    id="cboEntidad"
                                                    value={this.state.entidadSeleccion}
                                                    onChange={(e) =>
                                                        this.setState({
                                                            entidadSeleccion: e.target.value,
                                                        })
                                                    }
                                                    className="form-control"
                                                >
                                                    <option value={""}>Tipo de organización-EN</option>
                                                    {this.state.entidad.map((valor, index) => (
                                                        <option key={valor.VALOR} value={valor.VALOR}>
                                                            {valor.TEXTO}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>  */ }
                                            <div className="col-md-4">
                                                <div className="form-group">
                                                    <label htmlFor={"select_tipodocumento"} className="sr-only"></label>
                                                    <select hidden={true} id="select_tipodocumento" className="custom-select">
                                                        <option defaultValue>Tipo de Documento</option>
                                                        <option value="DNI">D.N.I.</option>
                                                        <option value="CE">Carnet de Extranjería</option>
                                                        <option value="PAS">Pasaporte</option>
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="col-md-2">
                                                <div className="form-group">
                                                    <input hidden={true} type="text" id="inputNroDocumento" className="form-control" maxLength="10" onKeyDown={event => this.fnSoloNumeros(event)} placeholder="Nro de Documento" />
                                                </div>
                                            </div>
                                        </div>
                                        <div className="form-row">
                                            <div className="col-md-6 col-lg-3"hidden={true}>
                                                <div className="form-group">
                                                    <label htmlFor={"REG_pais"} className="sr-only"></label>
                                                    <select name="REG_pais" id="REG_pais" className="custom-select" value={this.state.valoresURL[0].pPais} onChange={this.fnChangeControl.bind(this)} >
                                                        <option value="">País de residencia</option>
                                                        <option value="PE">Perú</option>
                                                        <option value="OT">Otro</option>
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="col-md-6 col-lg-4">
                                                <div className="form-group">
                                                    <label htmlFor={"REG_departamento"} className="sr-only"></label>
                                                    <select name="REG_departamento" id="REG_departamento" className="custom-select" value={this.state.valoresURL[0].pDepartamento   } onChange={this.fnChangeControl.bind(this)} required>
                                                        <option value="">Seleccionar departamento</option>
                                                        {this.state.departamentos.map(depa => <option key={depa.CODIGO} value={depa.CODIGO_DEPARTAMENTO} >{depa.DEPARTAMENTO}</option>)}
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="col-md-6 col-lg-4">
                                                <div className="form-group">
                                                    <label htmlFor={"REG_provincia"} className="sr-only"></label>
                                                    <select name="REG_provincia" id="REG_provincia" className="custom-select" value={this.state.valoresURL[0].pProvincia} onChange={this.fnChangeControl.bind(this)} >
                                                        <option value="" selected >Seleccionar provincia</option>
                                                        {this.state.provincias.map(provi => <option key={provi.CODIGO} value={provi.CODIGO_PROVINCIA} >{provi.PROVINCIA}</option>)}
                                                    </select>

                                                </div>
                                            </div>
                                            <div className="col-md-6 col-lg-4">
                                                <div className="form-group">
                                                    <label htmlFor={"REG_distrito"} className="sr-only"></label>
                                                    <select name="REG_distrito" id="REG_distrito" className="custom-select" value={this.state.valoresURL[0].pDistrito} onChange={this.fnChangeControl.bind(this)} >
                                                        <option value="">Seleccionar distrito</option>
                                                        {this.state.distritos.map(distri => <option key={distri.CODIGO} value={distri.CODIGO_DISTRITO} >{distri.DISTRITO}</option>)}
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="form-row">
                                            <div className="col-md-8">
                                                <div className="form-group">
                                                    <input type="text" id="inputOrganizacion" className="form-control" placeholder="Organización" />
                                                </div>
                                            </div>
                                           
                                               <div className="form-group col-md-4">
                                                <label htmlFor={"cboEntidad"} className="sr-only"></label>
                                                <select
                                                    id="cboEntidad"
                                                    value={this.state.entidadSeleccion}
                                                    onChange={(e) =>
                                                        this.setState({
                                                            entidadSeleccion: e.target.value,
                                                        })
                                                    }
                                                    className="form-control"
                                                >
                                                    <option value={""}>Tipo de organización</option>
                                                    {this.state.entidad.map((valor, index) => (
                                                        <option key={valor.VALOR} value={valor.VALOR}>
                                                            {valor.TEXTO}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>
                                             <div className="col-md-3 invisible"  >
                                                <div className="form-group">
                                                    <label htmlFor={"select_tipoorganizacion"} className="sr-only"></label>
                                                    <select id="select_tipoorganizacion" className="custom-select" style={{ height: '45px' }} >
                                                        <option value={""} defaultValue>Tipo de organización</option>
                                                        <option value="PÚBLICA">Pública</option>
                                                        <option value="PRIVADA">Privada</option>
                                                    </select>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="form-check" hidden={true}>
                                            <input className="form-check-input" type="checkbox" value="" id="flexCheckChecked" />
                                            <label className="form-check-label" htmlFor="flexCheckChecked">
                                                <a style={{ color: "black" }} href='/politicas' target="_blank">Acepto el uso de datos personales</a>
                                            </label>
                                        </div>
                                        <br></br>
                                        <div className="form-row">
                                            <button className="btn btn-lg btn-outline-light btn-block" onClick={this.fnRegistrar} type="button" >Crear cuenta</button>
                                        </div>
                                        <div className="form-row">
                                            <div className="col-md-7">
                                            </div>
                                            <div className="col-md-5">
                                                <br />
                                                <Captcha />
                                            </div>
                                        </div>
                                    </form>
                                    </div>{/* /form-registro */}
                                </div>
                            </div>
                        </div>
                    </section>
                </main>
                <Footer></Footer>
                <div hidden id="spinner"></div>
            </React.Fragment>
        )
    }
}