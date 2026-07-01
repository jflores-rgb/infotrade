import React, { Component } from 'react';
import axios from 'axios';
import { API_URL, FNG_CONTS_SESSION, FNR_CONTS_SESSION } from '../../Constantes';

class FooterSesion extends React.Component {
	constructor(props) {
		super(props);
		this.state = {}
	}

	render() {
		return (
			<React.Fragment>
				<footer className="fixed-bottom Footer main-footer footer-principal mt-0">
					{this.props.showDisclaimer !== false && (
						<div className="footer-disclaimer-sunat">
							<div className="container-fluid footer-inner-container">
								<p className="footer-disclaimer-sunat__texto">
									Los datos disponibles en Infotrade se basan en los registros estadísticos suministrados por la Superintendencia Nacional de Aduanas y de Administración Tributaria (SUNAT).
								</p>
							</div>
						</div>
					)}
					<div className="Footer-redes">
						<div className="container-fluid footer-inner-container">
							<div className="row align-items-center justify-content-center">
								<div className="col-12 col-sm-5 col-md-4">
									<figure>
										<img className="img-fluid" src="img/logo-prom-peru002.webp" alt="Prom Perú" />
									</figure>
								</div>
								<div className="col-sm col-md">
									<p>Síganos en</p>
									<ul>
										<li><a target="_blank" href="https://pe.linkedin.com/company/promperu" aria-label='Linkedin'><i className="fab fa-linkedin" style={{verticalAlign: "sub"}}></i></a></li>
										<li><a target="_blank" href="https://www.facebook.com/promperu" aria-label='Facebook'><i className="fab fa-facebook-f" style={{verticalAlign: "sub"}}></i></a></li>
										<li><a target="_blank" href="https://www.youtube.com/promperu" aria-label='Youtube'><i className="fab fa-youtube" style={{verticalAlign: "sub"}}></i></a></li>
										<li><a target="_blank" href="https://twitter.com/promperu" aria-label='X'><i className="fab fa-twitter" style={{verticalAlign: "sub"}}></i></a></li>
									</ul>
								</div>
							</div>
						</div>
					</div>
				</footer>
			</React.Fragment>
		)
	}
}

export default FooterSesion;