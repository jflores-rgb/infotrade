import React from 'react';
import FooterSesion from '../Comunes/FooterSesion';
import HeaderReportesB from '../Comunes/HeaderReportesB';
import MenuLateral from '../Comunes/MenuLateral';
import { fnRegistrarAuditoria, fnObtenerIp } from '../Utils/helpers';
import { NM2ESTILOS, GOOGLE_ANALYTICS_CODE } from '../../Constantes';
import axios from 'axios';
import { API_URL, FN_RECUPERA_TOKEN } from '../../Constantes';
import $ from "jquery";
import ReactGA from 'react-ga';
import {getUrlPagina} from '../Utils/helpers';

export default class BaseDatosN extends React.Component {

	constructor(props) {
		super(props);
		this.state = {
			categorias: [],
			fuentes: [],
            menus: {},
            titulos: {},
            titulo: "",
            subtitulo: "",			
		}
	}

	componentDidMount() {
		document.body.className = "hold-transition sidebar-mini layout-fixed";
		var datosSession = FN_RECUPERA_TOKEN();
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

		const urlDatos = `${API_URL}fuente/obtener/asignados?usuario=${datosSession.username}`;
		const spinner = document.getElementById("spinner");
		spinner.removeAttribute('hidden');
		
		axios.get(urlDatos).then(resF => resF.data)
			.then((dataF) => {
				let categorias = [];

				dataF.forEach(function (element) {
					let categoria = categorias.find(x => x.IdCategoria == element.IdCategoria);
					if (categoria == null){
						categorias.push({ IdCategoria: element.IdCategoria, Nombre: element.Categoria })
					}
				});

				this.setState({ categorias, fuentes: dataF });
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
    
		const currentPage = getUrlPagina();

        axios.post(url, { Codigo: "Etiquetas" }, { headers: { 'Accept': 'application/json' } })
            .then((result) => {
				const titulos = JSON.parse(result.data.vResult.VALOR).PaginasTitulos;
                this.setState({
                  	menus: JSON.parse(result.data.vResult.VALOR).Menus,
                  	titulos,
                    titulo: titulos[currentPage].titulo,
                    subtitulo: titulos[currentPage].subtitulo,
                });
                fnRegistrarAuditoria(this.state.menus.lblSuscripcionBaseDatos, this.state.menus.lblSuscripcionBaseDatos, "INGRESO", "");
                spinner.setAttribute('hidden', '');
            })
            .catch(function (error) {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });
    }

	fnAbrirLink(url, tipo, base){
		window.open(url, "_blank");

		let link = {
			BaseDatos: base,
			Url: url,
			Accion: tipo == 1 ? "Ver base de datos" : "Ver tutorial"
		};
		
		fnRegistrarAuditoria(this.state.menus.lblSuscripcionBaseDatos, this.state.menus.lblSuscripcionBaseDatos, "ENLACE", link);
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
											const fuentesDeCategoria = this.state.fuentes.filter(f => f.IdCategoria == cat.IdCategoria);
											const totalItems = fuentesDeCategoria.length;

											return (
												<div key={index} style={{ marginBottom: '16px' }}>
													<p style={{
														fontSize: '13px',
														fontWeight: '600',
														color: '#6c757d',
														letterSpacing: '0.05em',
														margin: '0 0 6px 4px',
													}}>{cat.Nombre}</p>
													{fuentesDeCategoria.map((fue, i) => {
														const esPrimero = i === 0;
														const esUltimo = i === totalItems - 1;
														const esUnico = totalItems === 1;

														const itemStyle = {
															...baseItemStyle,
															borderTop: esPrimero ? '1px solid #e0e0e0' : 'none',
															borderRadius: esUnico
																? '6px'
																: esPrimero
																	? '6px 6px 0 0'
																	: esUltimo
																		? '0 0 6px 6px'
																		: '0',
														};

														return (
															<a
																key={i}
																onClick={() => this.fnAbrirLink(fue.Url, 1, fue.Nombre)}
																style={itemStyle}
																className="menu-list-item"
															>
																<span>{fue.Nombre}</span>
																<i className="fas fa-arrow-right menu-arrow" style={{ fontSize: '14px', color: '#212529' }}></i>
															</a>
														);
													})}
												</div>
											);
										})}
									</div>
								</div>
								<div className="col d-none d-md-block"></div>
							</div>
						</div>
					</section>
				</div>
				<FooterSesion showDisclaimer={false}></FooterSesion>
				<div hidden id="spinner">
					<span id="div_mensaje_spinner" className="div_comentario_spinner"></span>
				</div>
			</React.Fragment>
		)
	}
}