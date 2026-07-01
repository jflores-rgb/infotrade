import React, { Component } from 'react';
import Footer from '../Comunes/Footer';
import HeaderRegistro from '../Comunes/HeaderRegistro';
import axios from 'axios';
import $ from "jquery";
import { API_URL, GOOGLE_ANALYTICS_CODE, CODIGO_PARAMETRO } from '../../Constantes';
import ReactGA from "react-ga";

class terminos extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      textos: {}
    }
  }

  async listarTerminos() {
    const url = `${API_URL}Comunes/ListarParametroPlantilla`;
    const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');
        
        axios.post(url,
        {
          Codigo: CODIGO_PARAMETRO.TERMINOS,
        }
        , { headers: { 'Accept': 'application/json' } })
        .then((result) => {
            
            spinner.setAttribute('hidden', '');            
            document.getElementById("divTerminos").innerHTML = result.data.vResult;
        })
        .catch(function (error) {
            spinner.setAttribute('hidden', '');
            alert('Error de comunicación: ' + error);
        });
      
  };

  async componentDidMount() {
    let codigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
            
    ReactGA.initialize(codigoGoogleAnalytics);
    ReactGA.pageview(window.location.pathname);

    document.body.id = "registro";

    await this.listarTerminos();
    await this.fnObtenerTextos();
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
					textos: JSON.parse(result.data.vResult.VALOR).Terminos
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
        <HeaderRegistro></HeaderRegistro>
        <main>
          {/* <section className="Sesion">
			<div className="container">
				<div className="row justify-content-center">
					<div className="col-12 col-md-11 col-lg-9">

                        
						
					</div>
				</div>
			</div>
		</section> */}

          <section className="terminos">
            <div className="container">
              {/* <div className="row"> */}
              <div className="row justify-content-center">
                <div>{this.state.textos.lblTitulo}
                  <div id="divTerminos"></div>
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

export default terminos;
