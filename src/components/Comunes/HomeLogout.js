import React from 'react';
import Footer from '../Comunes/Footer';
import HeaderLogout from '../Comunes/HeaderLogout';
import axios from 'axios';
import $ from "jquery";
import { API_URL, FN_GENERA_TOKEN, GOOGLE_ANALYTICS_CODE } from '../../Constantes';
import ReactGA from "react-ga";

class HomeLogout extends React.Component {
    constructor(props) {
        super(props);
        this.state ={   
            textos: {}         
        }
        this.fnLogin = this.fnLogin.bind(this);
        this.fnCerrarPopup = this.fnCerrarPopup.bind(this);
    }
   
    fnCerrarPopup(){
        $('.alert').hide();
    }

    async componentDidMount() {
        let codigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
        
        ReactGA.initialize(codigoGoogleAnalytics);
        ReactGA.pageview(window.location.pathname);
        await this.fnObtenerTextos();
    }

    fnLogin(){
        $("#InputUsuario").val($("#InputUsuario").val().trim());
        $("#InputContrasenia").val($("#InputContrasenia").val().trim());

        var vEmail = $("#InputUsuario").val();
        var vPassword = $("#InputContrasenia").val();

        $("#spn_alertas_login").html("");
        $('.alert').hide();
 
        if(vEmail == ""){
            $("#spn_alertas_login").html($("#spn_alertas_login").html() + "<li>Debe ingresar su usuario o correo electrónico</li>");
        }

        if(vPassword == ""){
            $("#spn_alertas_login").html($("#spn_alertas_login").html() + "<li>Debe ingresar su contraseña</li>");
        }

        if ($("#spn_alertas_login").html() !="" ){
            $('.alert-warning').show();
            return;
        }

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
            
            if (data.data.CodigoRetorno != 0){
                spinner.setAttribute('hidden', '');
            }
                        
            if (data.data.CodigoRetorno == 0){
                if(data.data.Usuario.AUTENTICACION == "E" || data.data.Usuario.AUTENTICACION == "I"){
                    $('.alert-success').show();
                    FN_GENERA_TOKEN(data.data.Usuario.CorreoElectronico, data.data.Usuario.Nombre, data.data.Usuario.AUTENTICACION, data.data.Usuario.ROL, data.data.Usuario.CodigoUsuario);
                    $("#spn_sucess_login").html("Bienvenido(a) " + data.data.Usuario.Nombre + ", ahora puedes ingresar a las opciones del INFOTRADE.");
                    setTimeout(function(){ 
                        window.location.href = '/estadisticas';
                    }, 2000);
                }                            
            } else if (data.data.CodigoRetorno == 1){
                $("#spn_alertas_login").html(data.data.MensajeError);
                $('.alert-warning').show();
            } else if (data.data.CodigoRetorno == 2){
                $("#spn_error_login").html(data.data.MensajeError);
                $('.alert-danger').show();
            }       
        })
        .catch(function (error) {
            alert('Error de comunicación');
        });
    }

    async fnObtenerTextos() {
		const url = `${API_URL}Comunes/ObtenerParametro`;
		const spinner = document.getElementById("spinner");
		spinner.removeAttribute('hidden');
	
		axios.post(url,
            {
                Codigo: "Etiquetas",
            }
            , { headers: { 'Accept': 'application/json' } })
        .then((result) => {
            this.setState({
                textos: JSON.parse(result.data.vResult.VALOR).PaginaPrincipal
            });

            spinner.setAttribute('hidden', '');
        })
        .catch(function (error) {
            spinner.setAttribute('hidden', '');
            alert('Error de comunicación: ' + error);
        });
    }

    render() {
        return (
            <React.Fragment>
                <HeaderLogout></HeaderLogout> 
                <section className="Intro" id="intro" style={{background: "url(../img/bg-home.webp)", backgroundRepeat: "no-repeat", backgroundSize: "cover"}}>
                    <div className="Intro-bg"></div>
                    <div className="container">
                        <div className="row justify-content-center">
                            <div className="col-12">
                                <h1 style={{ color:'white'}} className="Intro-title">{this.state.textos.lblInformacion}</h1>
                                <p style={{ color:'white', textAlign:'justify'}} className="Intro-description">{this.state.textos.lblEncuentre}</p>
                                <p style={{ color:'white' , textAlign:'justify'}}  className="Intro-description">{this.state.textos.lblFuncionario}</p>
                                <a href="registro" className="btn btn-danger">Solicitar Acceso</a>
                            </div>
                        </div>
                    </div>
                </section>
                {/* INICIO - DASHBOARD   */}
                <section className="content">
                    <div className="container">
                        <div className="row justify-content-center">
                            <div className="col-12 col-lg-6">
                                <div className="content-cards dashboard">
                                    <figure className="content-image">
                                        <img className="img-fluid"src="img/01-dashboard.webp" width="265" height="250" alt="Inicia una presentación o conversación de negocios mostrando los indicadores más indispensables."/>
                                    </figure>
                                    <img className="content-icon" src="img/icon-dashboard-color.webp" alt="Dashboard" />
                                    <div className="content-info">
                                        <h2 className="content-title">Dashboard</h2>
                                        <p className="content-description">Inicia una presentación o conversación de negocios mostrando los indicadores más indispensables.</p>
                                    </div>							
                                </div>	
                            </div>
                            <div className="col-12 col-lg-6">
                                <div className="content-cards reportes">
                                    <figure className="content-image">
                                        <img className="img-fluid"src="img/02-reportes.webp" width="265" height="250" alt="Mejores Reportes con información detallada"/>
                                    </figure>
                                    <img className="content-icon" src="img/icon-reporte-color.webp" alt="Reportes"/>
                                    <div className="content-info">
                                        <h2 className="content-title">Reportes</h2>
                                        <p className="content-description">Toda la información útil y actualizada para que concretes ese gran negocio.</p>
                                    </div>							
                                </div>	
                            </div>
                            <div className="col-12 col-lg-6">
                                <div className="content-cards bd">
                                    <figure className="content-image">
                                        <img className="img-fluid"src="img/03-bases-datos.webp" width="265" height="250" alt="Obtén acceso a data importante sobre estudios y análisis de productos y servicios de todo el mundo, realizados por empresas líderes en investigación de mercado."/>
                                    </figure>
                                    <img className="content-icon" src="img/icon-bd-color.webp" alt="Suscríbete a las Bases de Datos"/>
                                    <div className="content-info">
                                        <h2 className="content-title">Suscríbete a las Bases de Datos</h2>
                                        <p className="content-description">Obtén acceso a data importante sobre estudios y análisis de productos y servicios de todo el mundo, realizados por empresas líderes en investigación de mercado.</p>
                                    </div>							
                                </div>	
                            </div>
                            <div className="col-12 col-lg-6">
                                <div className="content-cards negocios">
                                    <figure className="content-image">
                                        <img className="img-fluid"src="img/05-inteligencia-negocios.webp" width="265" height="250" alt="Te conectamos a Match y Rutex, para que tengas acceso a la información de los eventos y capacitaciones que les interesa a tus contactos."/>
                                    </figure>
                                    <img className="content-icon" src="img/icon-negocios-color.webp" alt="Inteligencia de Negocios"/>
                                    <div className="content-info">
                                        <h2 className="content-title">Inteligencia de Negocios</h2>
                                        <p className="content-description">Descubre los retos que tenemos en el sector exportador, accede a dashboards elaborados por nuestros especialistas.</p>
                                    </div>							
                                </div>	
                            </div>
                        </div>
                    </div>
                </section>
                {/* FIN - DASHBOARD   */}

                {/* INICIO SESION  */}
                <section className="Sesion">
                    <div className="container">
                        <div className="row justify-content-center align-items-center">
                            <div className="col-12 col-md col-lg-5 order-last order-md-first">
                                <h3 className="Sesion-title" style={{fontFamily:'BreePeru_Regular', color:'#fff'}}>{this.state.textos.lblFuncionario2}</h3>
                                <a className="btn btn-danger" href="registro">Solicitar Acceso</a>
                            </div>
                            <div className="col-12 col-md col-lg-5">
                                <div id="div_alertas">
                                    <div className="alert alert-warning oculto" role="alert">
                                        <button type="button" onClick={this.fnCerrarPopup} className="close" data-dismiss="alert" aria-label="Close"><span aria-hidden="true">&times;</span></button>
                                        <strong></strong> Corregir los siguientes datos para poder iniciar sesión.
                                        <br />
                                        <span id="spn_alertas_login"></span>
                                    </div>
                                    <div className="alert alert-danger oculto " role="alert">
                                        <button type="button" onClick={this.fnCerrarPopup} className="close" data-dismiss="alert" aria-label="Close"><span aria-hidden="true">&times;</span></button>
                                        <strong>Error </strong>
                                        <span id="spn_error_login"> Error </span>
                                    </div>
                                    <div className="alert alert-success oculto" role="alert">
                                        <button type="button" onClick={this.fnCerrarPopup} className="close" data-dismiss="alert" aria-label="Close"><span aria-hidden="true">&times;</span></button>
                                        <strong></strong> <br />
                                        <span id="spn_sucess_login"></span>
                                    </div>
                                </div>
                                <form className="form">
                                    <p className="form-title" style={{fontFamily:'BreePeru_Regular', color:'#fff'}}>Iniciar Sesión</p>
                                    <div className="form-group">
                                        <label className="sr-only">Usuario</label>
                                        <input id="InputUsuario" type="text" className="form-control form-control-lg input-user" placeholder="Correo electrónico" required />
                                    </div>
                                    <div className="form-group">
                                        <label className="sr-only">Contraseña</label>
                                        <input id="InputContrasenia" type="password" className="form-control form-control-lg input-password" placeholder="Contraseña" required />
                                    </div>
                                    <button type='button' style={{color:'#212529'}} className="btn btn-lg btn-outline-light btn-block" onClick={this.fnLogin}>Iniciar Sesión</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </section>
                {/* FIN - SESION   */}
                <Footer></Footer>
                <div hidden id="spinner"></div>
            </React.Fragment>
        )
    }
}

export default HomeLogout;