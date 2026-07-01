import React from 'react';
import FooterSesion from '../Comunes/FooterSesion';
import HeaderReportesB from '../Comunes/HeaderReportesB';
import MenuLateral from '../Comunes/MenuLateral';
import { FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, API_URL } from '../../Constantes';
import $ from "jquery";
import axios from 'axios';
import ReactGA from 'react-ga';
import { fnRegistrarAuditoria } from '../Utils/helpers';

export default class Dashboard extends React.Component {
  constructor() {
    super();
    this.state = {
      textoReporte: {},
      url: "",
      textoOpcion: ""
    }
  }

  async componentDidMount() {
    var datosSession = FN_RECUPERA_TOKEN();
    if (datosSession == null) {
      const spinner = document.getElementById("spinner");
      spinner.removeAttribute('hidden');
      $("#div_mensaje_spinner").html("Sesión expirada, por favor vuelva a ingresar sus credenciales");
      setTimeout(function () {
        window.location.href = '/login';
      }, 2000);
    } 
    else {
      let codigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
      
      ReactGA.initialize(codigoGoogleAnalytics);
      ReactGA.pageview(window.location.pathname + window.location.search + datosSession.username);
      this.fnObtenerTextos();
      this.fnObtenerUrl();
    }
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
              textoReporte: JSON.parse(result.data.vResult.VALOR).Dashboard,
              textoOpcion: JSON.parse(result.data.vResult.VALOR).Menus
            });

            fnRegistrarAuditoria(this.state.textoOpcion.lblIndicadores, this.state.textoOpcion.lblIndicadores, "INGRESO", "");
            spinner.setAttribute('hidden', '');
        })
        .catch(function (error) {
            spinner.setAttribute('hidden', '');
            alert('Error de comunicación: ' + error);
        });
  }

  fnObtenerUrl() {
    const url = `${API_URL}Comunes/ObtenerParametro`;
    const spinner = document.getElementById("spinner");
    spinner.removeAttribute('hidden');

    axios.post(url,
        {
            Codigo: "UrlDashboard",
        }
        , { headers: { 'Accept': 'application/json' } })
        .then((result) => {
            this.setState({
              url: result.data.vResult.VALOR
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
        <HeaderReportesB></HeaderReportesB>
        <MenuLateral></MenuLateral>
        <div className="content-wrapper">
          <div className="content-header">
            <div className="container-fluid">
              <div className="row mb-2">
                <div className="col-sm-6">
                </div>
                <div style={{ fontSize: '14px' }} className="col-sm-6">
                  <ol className="breadcrumb float-sm-right">
                    <li className="breadcrumb-item"><a href="dashboard">{this.state.textoReporte.lblHome}</a></li>
                    <li className="breadcrumb-item">{this.state.textoReporte.lblIndicador}</li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
          <section className="content">
            <div className="container-fluid">
              <div className="row">
                <iframe 
                  title="Entrada Infotrade" 
                  width="100%" 
                  height="1800" 
                  src={this.state.url}
                  frameBorder="0" 
                  allowFullScreen={true}>
                </iframe>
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