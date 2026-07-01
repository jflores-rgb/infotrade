import React from 'react';
import Footer from '../Comunes/Footer';
import HeaderRegistro from '../Comunes/HeaderRegistro';
import axios from 'axios';
import $ from "jquery";
import { Login, API_URL, FN_SOLO_NUMEROS, FN_VALIDAR_EMAIL, GOOGLE_ANALYTICS_CODE, CONFIGURACION_UBIGEO_DEPARTAMENTO_DEFECTO, 
    CONFIGURACION_UBIGEO_PROVINCIA_DEFECTO, CONFIGURACION_UBIGEO_DISTRITO_DEFECTO, CONFIGURACION_PAIS_DEFECTO,  
    FN_RECUPERA_TOKEN } from '../../Constantes';
import ReactHtmlParser from 'react-html-parser'
import ReactGA from "react-ga";

class RecuperarContrasenia extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            resultado: []
            , departamentos: []
            , provincias: []
            , distritos: []
            , dMensajeError: ""
            , dMensajeSuccess: ""
            , valoresURL: [{
                pPais: CONFIGURACION_PAIS_DEFECTO
                , pDepartamento: CONFIGURACION_UBIGEO_DEPARTAMENTO_DEFECTO
                , pProvincia: CONFIGURACION_UBIGEO_PROVINCIA_DEFECTO
                , pDistrito: CONFIGURACION_UBIGEO_DISTRITO_DEFECTO
            }]

        }
        this.fnSoloNumeros = this.fnSoloNumeros.bind(this);
        this.fnRecuperarContrasenia = this.fnRecuperarContrasenia.bind(this);
        this.fnCerrarPopup = this.fnCerrarPopup.bind(this);
    }

    async componentDidMount() {
        if(FN_RECUPERA_TOKEN() != null) {
            window.location.href = "/estadisticas";
        }

        let codigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
                
        ReactGA.initialize(codigoGoogleAnalytics);
        ReactGA.pageview(window.location.pathname);

        document.getElementById("inputCorreoElectronico").value = "";

        document.body.id = "registro";
    }

    fnSoloNumeros(e) {
        return FN_SOLO_NUMEROS(e);
    }

    fnCerrarPopup() {
        $('.alert').hide();
    }

    fnRecuperarContrasenia(e) {

        // $("#inputCorreoElectronico").val($("#inputCorreoElectronico").val().trim());

        var vEmail = $("#inputCorreoElectronico").val();
        var vTipoEnvio = "1";

        $("#spn_alertas_recuperarContrasenia").html("");
        $('.alert').hide();

        if (!FN_VALIDAR_EMAIL(vEmail)) {
            $("#spn_alertas_recuperarContrasenia").html($("#spn_alertas_recuperarContrasenia").html() + "<li>Debe ingresar un correo electrónico válido.</li>");
        }

        if ($("#spn_alertas_recuperarContrasenia").html() != "") {
            $('.alert-warning').show();
            return;
        }

        const url = `${API_URL}Comunes/EnviarPorCorreo?CORREO=` + vEmail + `&TIPOENVIO=` + vTipoEnvio;

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    resultado: data.vResult
                });

                var vMensajeError = "";
                if (this.state.resultado[0].LOGIN == Login.OkIntero) {
                    vMensajeError = this.state.resultado[0].MENSAJE_ERROR;
                    this.setState({ 
                        dMensajeError: "",
                        dMensajeSuccess: vMensajeError
                    });
                    $('.alert-success').show();
                }
                else if (this.state.resultado[0].LOGIN == Login.OkExterno) {

                    vMensajeError = this.state.resultado[0].MENSAJE_ERROR;
                    this.setState({ 
                        dMensajeError: "",
                        dMensajeSuccess: vMensajeError
                    });
                    $('.alert-success').show();
                }
                else if (this.state.resultado[0].LOGIN == Login.NoExiste) {

                    vMensajeError = this.state.resultado[0].MENSAJE_ERROR;
                    this.setState({ 
                        dMensajeError: vMensajeError,
                        dMensajeSuccess: ""
                    });
                    $('.alert-danger').show();
                    // setTimeout(function () {
                    //     window.location.href = '/registro';
                    // }, 4000);
                }
                else if (this.state.resultado[0].LOGIN == Login.Bloqueado) {

                    vMensajeError = this.state.resultado[0].MENSAJE_ERROR;
                    this.setState({ 
                        dMensajeError: vMensajeError,
                        dMensajeSuccess: ""
                    });
                    $('.alert-danger').show();
                }

                spinner.setAttribute('hidden', '');

            }).catch(error => {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });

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
                                    <div id="div_alertas">
                                        <div className="alert alert-warning oculto" role="alert">
                                            <span id="spn_alertas_recuperarContrasenia"></span>
                                        </div>
                                        <div className="alert alert-danger oculto " role="alert">
                                            {ReactHtmlParser(this.state.dMensajeError)}
                                        </div>
                                        <div className="alert alert-success oculto " role="alert">
                                            {ReactHtmlParser(this.state.dMensajeSuccess)}
                                        </div>
                                    </div>


                                    <form className="form">

                                        <p className="form-title"><strong style={{ fontSize: '37px', fontFamily: 'BreePeru_Regular', color: "#333" }}>Recuperar contraseña</strong></p>

                                        <br></br>
                                        <div className="datos-generales">

                                            <div className="form-group">
                                                <p style={{ fontSize: '16px', color: '#555', marginBottom: '10px' }}>
  Para recuperar la contraseña, ingrese el correo electrónico de su cuenta.</p>
                                                <br />
                                             
                                                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                                                           
                                                <label htmlFor="lblCorreoElectronico" style={{ fontSize: '17px', FontFamily: 'BreePeru_Regular', color: "#333" }}>Correo electrónico &nbsp;&nbsp;</label>
                                                <label>
                                                    <input type="text" style={{ width: '320px' }} id="inputCorreoElectronico" className="form-control" placeholder="Correo electrónico" required autoFocus />
                                                </label>
                                            </div>

                                        </div>
                                        <br></br>

                                        <div className="form-row">
                                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                            <button className="btn btn-lg btn-outline-light btn-block" style={{ width: '400px' }} onClick={this.fnRecuperarContrasenia} type="button" >Recuperar contraseña</button>
                                        </div>

                                    </form>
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

export default RecuperarContrasenia;
