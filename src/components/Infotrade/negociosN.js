import React from 'react';
import { NM2ESTILOS, GOOGLE_ANALYTICS_CODE } from '../../Constantes';
import FooterSesion from '../Comunes/FooterSesion';
import ReactHtmlParser from 'react-html-parser'
import HeaderReportesB from '../Comunes/HeaderReportesB';
import MenuLateral from '../Comunes/MenuLateral';
import axios from 'axios';
import { API_URL, FN_RECUPERA_TOKEN } from '../../Constantes';
import $ from "jquery";
import ReactGA from 'react-ga';
import { fnRegistrarAuditoria, fnObtenerIp } from '../Utils/helpers';

export default class negociosN extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            categorias: [], 
            inteligencias: [],
            menus: {}
        }
    }

    componentDidMount() {

        document.body.className = "hold-transition sidebar-mini layout-fixed";
        var datosSession = FN_RECUPERA_TOKEN();

        // if (datosSession.rol != "ADMIN") {
        //     if (datosSession.rol != "PERFIL_USUARIO_INTERNO") {
        //         window.location.href = '/noTieneAcceso';
        //     }
        // }

        var vUSUARIO = datosSession.username;
        var vCODIGO_OPCION = "INTELIGENCIA_NEGOCIOS";
        var vCODIGO_PAGINA = "";
        var vCODIGO_SUBPAGINA = "";

        if (datosSession == null) {
            const spinner = document.getElementById("spinner");
            spinner.removeAttribute('hidden');
            $("#div_mensaje_spinner").html("Sesión expirada, por favor vuelva a ingresar sus credenciales");
            setTimeout(function () {
                window.location.href = '/login';
            }, 2000);
        }

        let codigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
        ReactGA.initialize(codigoGoogleAnalytics);
        ReactGA.pageview(window.location.pathname + window.location.search + vUSUARIO);

        const urlCategorias = `${API_URL}inteligencia/listar/categoria`;
		const spinner = document.getElementById("spinner");
		spinner.removeAttribute('hidden');
		
		axios.post(urlCategorias, 
            {
                "Estado": "1",
                "Tipo": datosSession.authenticationtype == "I" ? "PRIVADO" : "PÚBLICO"
            })
            .then(response => response.data)
			.then((cate) => {
                this.setState({
					categorias: cate.Categorias
				});

                const urlInteligencia = `${API_URL}inteligencia/listar`;

                axios.post(urlInteligencia, 
                    {
                        "Categoria": "",
                        "Estado": "1",
                        "Tipo": ""
                    })
                    .then(responseI => responseI.data)
                    .then((inte) => {
                        this.setState({
                            inteligencias: inte.Inteligencias
                        });
                    }).catch(error => {
                        spinner.setAttribute('hidden', '');
                        alert('Error de comunicación con el Backend');
                    });

				spinner.setAttribute('hidden', '');

			}).catch(error => {
				spinner.setAttribute('hidden', '');
				alert('Error de comunicación con el Backend');
			});

        this.fnObtenerTextos();
        fnObtenerIp();
    }

    fnObtenerTextos() {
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
                  menus: JSON.parse(result.data.vResult.VALOR).Menus
                });
    
                fnRegistrarAuditoria(this.state.menus.lblInteligenciaNegocio, this.state.menus.lblInteligenciaNegocio, "INGRESO", "");
                spinner.setAttribute('hidden', '');
            })
            .catch(function (error) {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });
    }

    fnAbrirLink(url, base){
        window.open(url, "_blank");

        let link = {
            Inteligencia: base,
            Url: url
        };
        
        fnRegistrarAuditoria(this.state.menus.lblInteligenciaNegocio, this.state.menus.lblInteligenciaNegocio, "ENLACE", link);
    }

    render() {
        var sHTML = (
            <React.Fragment> {ReactHtmlParser(this.state.dTEXTOHTML)}
            </React.Fragment>
        );

        return (
            <React.Fragment>
				<link rel="stylesheet" href="css/adminlte/css/adminlte.min.css" />
				<link rel="stylesheet" href="css/customM.css?" />
				<link rel="stylesheet" href="css/mainM.css?" />
                <HeaderReportesB></HeaderReportesB>
                <MenuLateral></MenuLateral>
                {/* <HeaderHerramientas></HeaderHerramientas> */}

                <div className="content-wrapper page">
                    <section className="page-content">
                        <div className="container-fluid page-bg">
                            <div className="row align-items-center" style={{marginRight: "0px"}}>
                                <div className="col-12 col-md-8 col-xl-8">
                                    <h1 style={NM2ESTILOS} className="page-title">Inteligencia de <span style={{ fontSize: '150%' }} >Negocios</span></h1>
                                    <input type='hidden' id='ip-machine' />
                                    <p>Descubre los retos que tenemos en el sector exportador, te invitamos a revisar estos dashboards.</p>
                                    <div className="accordion" id="menu-bd">
                                        {this.state.categorias.map((cat, index) => (
                                            <div key={index}>
                                                <div className="card">
                                                    <ul className="page-buttons">
                                                        <li>
                                                            <a href="" data-toggle="collapse" data-target={`#menu-${index}`} aria-expanded="true" aria-controls={`#menu-${index}`} style={{color: "#007bff"}}>
                                                                <span className="icon-mundo fa-lg"></span>{cat.Nombre}<i className="fas fa-arrow-right fa-lg"></i>
                                                            </a>
                                                        </li>
                                                    </ul>
                                                </div>
                                                {this.state.inteligencias.map((int, i) => {
                                                    if(cat.IdCategoria == int.IdCategoria)
                                                        return 	<div className="card" key={`d-${i}`}>
                                                                    <ul className="nav-sidebar" key={i}>
                                                                        <li key={int.IdInteligencia}>
                                                                            <a onClick={()=> this.fnAbrirLink(int.Url, int.Nombre)} style={{color: "#007bff"}}>
                                                                                <span className="icon-mundo fa-lg"></span> {int.Nombre}  
                                                                            </a>
                                                                        </li>
                                                                    </ul>
                                                                </div>
                                                    })}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="col">
                                    <figure>
                                        <img className="img-fluid" src="img/inteligencia-negocios.png" alt="Inteligencia de Negocios" />
                                    </figure>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>
                <FooterSesion></FooterSesion>
                <div hidden id="spinner">
                    <span id="div_mensaje_spinner" className="div_comentario_spinner">
                    </span>
                </div>

            </React.Fragment >

        )
    }

}
