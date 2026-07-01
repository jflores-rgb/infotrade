import React, { Component } from 'react';
import Footer from '../Comunes/Footer';
import HeaderRegistro from '../Comunes/HeaderRegistro';
import axios from 'axios';
import $ from "jquery";
import { API_URL, FN_SOLO_NUMEROS, FN_VALIDAR_EMAIL, FN_VALIDAR_CONTRASENIA_SEGURA, CONFIGURACION_UBIGEO_DEPARTAMENTO_DEFECTO, CONFIGURACION_UBIGEO_PROVINCIA_DEFECTO, CONFIGURACION_UBIGEO_DISTRITO_DEFECTO, CONFIGURACION_PAIS_DEFECTO, GOOGLE_ANALYTICS_CODE } from '../../Constantes';
import ReactGA from "react-ga";

class CambioContrasenia extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            departamentos: []
            , provincias: []
            , distritos: []
            , valoresURL: [{
                pPais: CONFIGURACION_PAIS_DEFECTO
                , pDepartamento: CONFIGURACION_UBIGEO_DEPARTAMENTO_DEFECTO
                , pProvincia: CONFIGURACION_UBIGEO_PROVINCIA_DEFECTO
                , pDistrito: CONFIGURACION_UBIGEO_DISTRITO_DEFECTO
            }]

        }
        this.fnSoloNumeros = this.fnSoloNumeros.bind(this);
        this.fnCambiarContrasenia = this.fnCambiarContrasenia.bind(this);
        this.fnCerrarPopup = this.fnCerrarPopup.bind(this);
    }

    componentDidMount() {
        let codigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
                
        ReactGA.initialize(codigoGoogleAnalytics);
        ReactGA.pageview(window.location.pathname);

        document.getElementById("inputCorreoElectronico").value = "";
        document.getElementById("inputContrasenia").value = "";
        document.getElementById("inputContrasenia2").value = "";
        document.getElementById("inputNroDocumento").value = "";

        document.body.id = "registro";
    }

    fnSoloNumeros(e) {
        return FN_SOLO_NUMEROS(e);
    }

    fnCerrarPopup() {
        $('.alert').hide();
    }

    fnCambiarContrasenia(e) {

        // $("#inputCorreoElectronico").val($("#inputCorreoElectronico").val().trim());
        // $("#inputContrasenia").val($("#inputContrasenia").val());
        // $("#inputContrasenia2").val($("#inputContrasenia2").val());
        // $("#inputNroDocumento").val($("#inputNroDocumento").val().trim());

        var vEmail = $("#inputCorreoElectronico").val();
        var vPassword = $("#inputContrasenia").val();
        var vPassword2 = $("#inputContrasenia2").val();
        var vNroDocumento = $("#inputNroDocumento").val();
        var vTipoDocumento = $("#selectTipoDocumento").val();

        $("#spn_alertas_cambioContrasenia").html("");
        $('.alert').hide();

        if (!FN_VALIDAR_EMAIL(vEmail)) {
            $("#spn_alertas_cambioContrasenia").html($("#spn_alertas_cambioContrasenia").html() + "<li>Debe ingresar un correo electrónico válido.</li>");
        }

        if (vPassword == "" || vPassword2 == "") {
            $("#spn_alertas_cambioContrasenia").html($("#spn_alertas_cambioContrasenia").html() + "<li>La contraseña no puede estar vacía.</li>");
        } else {
            if (!FN_VALIDAR_CONTRASENIA_SEGURA(vPassword)) {
                $("#spn_alertas_cambioContrasenia").html($("#spn_alertas_cambioContrasenia").html() + "<li>La contraseña no cuenta con los estándares de seguridad permitidos.</li>");
            } else {
                if (vPassword != vPassword2) {
                    $("#spn_alertas_cambioContrasenia").html($("#spn_alertas_cambioContrasenia").html() + "<li>Las contraseñas no concuerdan.</li>");
                }
            }
        }

        if (vTipoDocumento == "") {
            $("#spn_alertas_cambioContrasenia").html($("#spn_alertas_cambioContrasenia").html() + "<li>Debe seleccionar el tipo de documento</li>");
        }

        if (vNroDocumento == "") {
            $("#spn_alertas_cambioContrasenia").html($("#spn_alertas_cambioContrasenia").html() + "<li>Debe ingresar su número de documento</li>");
        }

        if ($("#spn_alertas_cambioContrasenia").html() != "" ) {
            $('.alert-warning').show();
            return;
        }

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        const url = `${API_URL}user/UsuarioExternoCambiarContrasenia`;

        axios.post(url,
            {
                  "CorreoElectronico":  vEmail
                , "Contrasenia":        vPassword
                , "TipoDocumento":      vTipoDocumento
                , "NumeroDocumento":    vNroDocumento
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((data) => {

                spinner.setAttribute('hidden', '');

                if (data.data.CODIGO_ERROR == "0") {
                    $('.alert-success').show();
                    setTimeout(function () {
                        window.location.href = '/login';
                    }, 2000);
                } else if (data.data.CODIGO_ERROR == "1" || data.data.CODIGO_ERROR == "2" || data.data.CODIGO_ERROR == "3") {
                    $("#spn_alertas_cambioContrasenia").html(data.data.MENSAJE_ERROR);
                    $('.alert-warning').show();
                } else if (data.data.CODIGO_ERROR == "4") {
                    $("#spn_error_registro").html(data.data.MENSAJE_ERROR);
                    $('.alert-danger').show();
                }

            })
            .catch(function (error) {
                console.log(error);
                alert('Error de comunicación');
            });
    }

    render() {

        return (
            <React.Fragment>
                <HeaderRegistro></HeaderRegistro>
                <main>
                    <section class="Sesion">
                        <div class="container">
                            <div class="row justify-content-center">
                                <div class="col-12 col-md-11 col-lg-9">

                                                <div id="div_alertas">
                                                    <div  className="alert alert-warning oculto" role="alert">
                                                        <button type="button" onClick={this.fnCerrarPopup} className="close" data-dismiss="alert" aria-label="Close"><span aria-hidden="true">&times;</span></button>
                                                        <strong>Alerta!</strong> Corregir los siguientes datos para poder proceder con su registro:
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
                                                        <strong>Satisfactorio!</strong> Se cambio la contraseña correctamente, ahora puede ingresar al Portal INFOTRADE con su nueva contraseña.
                                                        </div>
                                                </div>


                                    <form class="form">

                                    <p class="form-title"><strong style={{fontSize: '37px'}}>Cambio de contraseña</strong></p>
                                    <p style={{fontSize: '16px'}} class="form-title">(Usuarios externos)</p>

                                    <br></br>
                                    <div class="datos-generales">
                                        
                                            <div class="form-group">
                                                <label for="lblCorreoElectronico" style={{ fontSize: '17px', fontFamily:'Verdana'}}>Ingrese correo electronico :&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</label>
                                                <label>
                                                <input type="text" style={{ width:'400px' }} id="inputCorreoElectronico" class="form-control" placeholder="Correo Electrónico" required autofocus />
                                                </label>
                                            </div>


                                            
                                        <div class="form-row">
                                            <div class="col-md-12">
                                                <div class="form-group">
                                                <label for="lblTipoDocumento" style={{ fontSize: '17px', fontFamily:'Verdana'}}>Seleccione tipo de documento :</label>
                                                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                <label>
                                                    <select id="selectTipoDocumento" style={{ width:'250px' }} class="custom-select">
                                                                    <option value="" defaultValue>Tipo de Documento</option>
                                                                    <option value="DNI">D.N.I.</option>
                                                                    <option value="CE">Carnet de Extranjería</option>
                                                                    <option value="PAS">Pasaporte</option>
                                                    </select>
                                                </label>
                                                </div>
                                            </div>
                                        </div>


                                        <div class="form-row">
                                            <div class="col-md-12">
                                                <div class="form-group">
                                                    <label for="lblNroDocumento" style={{ fontSize: '17px', fontFamily:'Verdana'}}>Ingrese Nro. de documento :</label>
                                                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                    <label>
                                                    <input type="text" id="inputNroDocumento" style={{ width:'250px' }}  class="form-control" maxLength="10" onKeyDown={event => this.fnSoloNumeros(event)} placeholder="Ingrese Nro. de Documento" />
                                                    </label>
                                                </div>
                                            </div>
                                        </div>


                                            <div class="form-group">
                                                <label for="lblContrasenia" style={{ fontSize: '17px', fontFamily:'Verdana'}}>Ingrese nueva contraseña :&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</label>
                                                <label>
                                                <input type="password" style={{ width:'400px' }} id="inputContrasenia" class="form-control" placeholder="" required/>
                                                </label>              
                                                <small style={{ fontSize: '10.5px', fontFamily:'Verdana'}}class="form-text text-muted">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Usar un mínimo de 8 carácteres e incluir al menos un número y una mayúscula.</small>
                                            </div>


                                            <div class="form-group">
                                                <label for="lblContrasenia2" style={{ fontSize: '17px', fontFamily:'Verdana'}}>Confirmar nueva contraseña :&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;</label>
                                                <label>
                                                <input type="password" style={{ width:'400px' }} id="inputContrasenia2" class="form-control" placeholder="" required/>
                                                </label>
                                                
                                            </div>
                                    </div>
                                                <br></br>
                                    
                                            <div class="form-row">
                                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                            <button class="btn btn-lg btn-outline-light btn-block" style={{ width:'400px' }} onClick={this.fnCambiarContrasenia} type="button" >Cambiar contraseña</button>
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

export default CambioContrasenia;
