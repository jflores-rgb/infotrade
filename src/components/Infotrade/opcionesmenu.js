import React from 'react';
import { withRouter } from "react-router-dom";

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
import {getUrlPagina} from '../Utils/helpers';

class Opcionesmenu extends React.Component {
    constructor(props) {
        super(props);
        const currentPage=getUrlPagina();
        this.state = {
            tab: currentPage,
            titulos: {},
            titulo: "",
            subtitulo: "",
            categorias: [], 
            inteligencias: [],
            menus: {}
        }
    }

    componentDidUpdate(prevProps) {
        if (prevProps.tab !== this.props.tab) {
            
            const datosSession = FN_RECUPERA_TOKEN();
            if (this.props.tab !="estadisticas" && datosSession.autenticacion != "I") {
                    window.location.href = '/noTieneAcceso';
            }

            const spinner = document.getElementById("spinner");
            spinner.removeAttribute('hidden');

            this.setState(
                {   titulo: this.state.titulos[this.props.tab].titulo ,
                    subtitulo: this.state.titulos[this.props.tab].subtitulo 
                }
            );

            const urlCategorias = `${API_URL}inteligencia/listar/categoria`;
            axios.post(urlCategorias, {
                "Menu": this.props.tab,
                "Estado": "1",
                "Tipo": datosSession.authenticationtype === "I" ? "PRIVADO" : "PÚBLICO"
            })
            .then(response => response.data)
            .then((cate) => {
                const categoriasXMenu = cate.Categorias.filter((categoria) => categoria.Menu === this.props.tab);
                this.setState({ categorias: categoriasXMenu });

                const urlInteligencia = `${API_URL}inteligencia/listar`;
                axios.post(urlInteligencia, {
                    "Categoria": "",
                    "Estado": "1",
                    "Tipo": ""
                })
                .then(responseI => responseI.data)
                .then((inte) => {
                    this.setState({ inteligencias: inte.Inteligencias });
                })
                .catch(error => {
                    console.error("Error en Opciones del menú:", error);
                    spinner.setAttribute('hidden', '');
                    console.error('Error de comunicación con el Backend');
                });

                spinner.setAttribute('hidden', '');
            })
            .catch(error => {
                console.error("Error en categorías:", error);
                spinner.setAttribute('hidden', '');
                console.error('Error de comunicación con el Backend');
            });

            this.fnObtenerTextos(this.props.tab);
            fnObtenerIp();
        }
    }

    componentDidMount() {
        document.body.className = "hold-transition sidebar-mini layout-fixed";
        var datosSession = FN_RECUPERA_TOKEN();
        if (datosSession == null) {
            alert("Sesión expirada, por favor vuelva a ingresar sus credenciales");
            window.location.href = "/login";
        }
        
        var vUSUARIO = datosSession.username;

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
                "Menu": this.props.tab,
                "Estado": "1",
                "Tipo": datosSession.authenticationtype === "I" ? "PRIVADO" : "PÚBLICO"
            })
            .then(response => response.data)
            .then((cate) => {

                const categoriasXMenu = cate.Categorias.filter((categoria) => categoria.Menu === this.props.tab);
                this.setState({
                    categorias: categoriasXMenu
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
                        console.error('Error inteligencia/listar:', error);
                    });

                spinner.setAttribute('hidden', '');

            }).catch(error => {
                spinner.setAttribute('hidden', '');
                console.error('Error inteligencia/listar/categoria:', error);
            });

        this.fnObtenerTextos();
        fnObtenerIp();
    }

    fnObtenerTextos(tabOverride) {
        const url = `${API_URL}Comunes/ObtenerParametro`;
        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');
       
        const currentTab = tabOverride || this.props.tab || this.state.tab;
        let titulos = {};
        let titulo="";
        let subtitulo="";

        axios.post(url,
            {
                Codigo: "Etiquetas",
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((result) => {
                titulos = JSON.parse(result.data.vResult.VALOR).PaginasTitulos
                titulo = titulos[currentTab].titulo
                subtitulo = titulos[currentTab].subtitulo
                
                this.setState({
                    menus: JSON.parse(result.data.vResult.VALOR).Menus,
                    titulos: titulos,
                    titulo: titulo,
                    subtitulo: subtitulo,                
                });
    
                fnRegistrarAuditoria(this.state.menus.lblInteligenciaNegocio, this.state.menus.lblInteligenciaNegocio, "INGRESO", "");
                spinner.setAttribute('hidden', '');
            })
            .catch(function (error) {
                spinner.setAttribute('hidden', '');
                console.error('Error ObtenerParametro:', error);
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
        const baseItemStyle = {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '14px 20px',
            backgroundColor: '#ffffff',
            borderLeft: '1px solid #e0e0e0',
            borderRight: '1px solid #e0e0e0',
            borderBottom: '1px solid #e0e0e0',
            cursor: 'pointer',
            textDecoration: 'none',
            color: '#212529',
            fontSize: '15px',
            transition: 'background-color 0.15s ease',
        };

        return (
            <React.Fragment>
                <link rel="stylesheet" href="css/adminlte/css/adminlte.min.css" />
                <link rel="stylesheet" href="css/customM.css?" />
                <link rel="stylesheet" href="css/mainM.css?" />
                <style>{`
                    .menu-list-item:hover { background-color: #f5f5f5 !important; }
                    .menu-list-item:hover .menu-arrow { transform: translateX(3px); }
                    .menu-arrow { transition: transform 0.15s ease; display: inline-block; }
                `}</style>
                <HeaderReportesB></HeaderReportesB>
                <MenuLateral></MenuLateral>

                <div className="content-wrapper page">
                    <section className="page-content">
                        <div className="container-fluid page-bg">
                            <div className="row align-items-start" style={{ marginRight: '0px', paddingBottom: '5%' }}>
                                <div className="col-12 col-md-8 col-xl-7">
                                    <h1 style={NM2ESTILOS} className="page-title">{this.state.titulo}</h1>
                                    <input type='hidden' id='ip-machine' />
                                    <p style={{ marginBottom: '24px' }}>{this.state.subtitulo}</p>

                                    <div id="menu-bd">
                                        {this.state.categorias.map((cat, index) => {
                                            const tieneLink = cat.Link && cat.Link.trim() !== "";
                                            const itemStyle = {
                                                ...baseItemStyle,
                                                borderTop: '1px solid #e0e0e0',
                                                borderRadius: '6px',
                                            };

                                            return (
                                                <div key={index} style={{ marginBottom: '2px' }}>
                                                    <a
                                                        key={`cat-${index}`}
                                                        href={tieneLink ? cat.Link : undefined}
                                                        target={tieneLink ? cat.LinkTarget : undefined}
                                                        style={itemStyle}
                                                        className="menu-list-item"
                                                        onClick={!tieneLink ? (e) => e.preventDefault() : undefined}
                                                    >
                                                        <span>{cat.Nombre}</span>
                                                        <i className="fas fa-arrow-right menu-arrow" style={{ fontSize: '14px', color: '#212529' }}></i>
                                                    </a>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>
                                <div className="col d-none d-md-block">
                                    <figure>
                                        <img className="img-fluid" src={`img/${this.props.tab}.png`} alt={this.props.tab} style={{ width: '200px' }} />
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

            </React.Fragment>
        )
    }
}

export default withRouter(Opcionesmenu)