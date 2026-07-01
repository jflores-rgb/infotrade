import React from 'react';
import axios from 'axios';
import { FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, FN_GENERA_AUDITORIA, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_ANIO, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, API_URL, SEPARADOR, FN_FORMATEAR_NUMERO, MOSTRAR_REGISTROS, MOSTRAR_REGISTROS_DEF, NP1ESTILOS, FN_RECUPERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03, FN_FORMATEAR_NUMERO_VAR_FOB } from '../../Constantes';
import HeaderReportesB from '../Comunes/HeaderReportesB';
import FooterSesion from '../Comunes/FooterSesion';
import MenuLateral from '../Comunes/MenuLateral';
//Google Analytics
import ReactGA from 'react-ga';

import ExploracionPartSearch from "./ExploracionPartSearch";
import DetalleRankingPartida from "./DetalleRankingPartida";
import DetalleEvolucionPartida from "./DetalleEvolucionPartida";
import DetalleNuevasPartida from "./DetalleNuevasPartida";

//Google Analytics
var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
//ReactGA.initialize('UA-8757140-5');
// ReactGA.initialize(CodigoGoogleAnalytics);
// ReactGA.pageview(window.location.pathname);

export default class GrupoPartida extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            tabs: "Exploracion",
            url: '',
        }
    }



    componentDidMount() {
        this.setState({
            MostrarRegistros: MOSTRAR_REGISTROS
            , ValorOpcion: MOSTRAR_REGISTROS_DEF
        });
        document.body.className = "hold-transition sidebar-mini layout-fixed";
        var datosSession = FN_RECUPERA_TOKEN();

        if (datosSession == null) {
            alert("Sesión expirada, por favor vuelva a ingresar sus credenciales");
            window.location.href = '/login';
            // const spinner = document.getElementById("spinner");
            // spinner.removeAttribute('hidden');
            // $("#div_mensaje_spinner").html("Sesión expirada, por favor vuelva a ingresar sus credenciales");
            // setTimeout(function () {
            //     window.location.href = '/login';
            // }, 2000);
        }
        else {
            var vUSUARIO = datosSession.username;
            var vCODIGO_OPCION = "REPORTES";
            var vCODIGO_PAGINA = "EXP_NUEVAS_EMPRESA";
            var vCODIGO_SUBPAGINA = "";
            if (window.location.href.split('#').length == 2) {
                this.setState({
                    tabs: window.location.href.split('#')[1]
                })
            }
            this.setState({
                url: decodeURIComponent(this.props.location.search.substring(1))
            })

            // //Google Analytics
            // var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
            // //ReactGA.initialize('UA-8757140-5');
            ReactGA.initialize(CodigoGoogleAnalytics);
            // ReactGA.pageview(window.location.pathname + window.location.search + vUSUARIO);

            // FN_GENERA_AUDITORIA(vUSUARIO,vCODIGO_OPCION,vCODIGO_PAGINA,vCODIGO_SUBPAGINA);

            // this.fnConsultarFiltros("1", "I");

            setTimeout(function () {
                /* Ponga todo su código aquí, que desea ejecutar después de un tiempo de retraso. */
                /* alert("La alerta se muestra después de 5 segundos de retraso.") */
            }, 5000);

            // this.fnRegistrarAuditoria(vUSUARIO,vCODIGO_OPCION,vCODIGO_PAGINA,vCODIGO_SUBPAGINA);
        }
    }

    fnRegistrarAuditoria(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA) {
        const url = `${API_URL}user/RegistrarAuditoria`;

        axios.post(url,
            {
                "UsuarioAuditoria": vUSUARIO
                , "CodigoOpcionAuditoria": vCODIGO_OPCION
                , "CodigoPaginaAuditoria": vCODIGO_PAGINA
                , "CodigoSubPaginaAuditoria": vCODIGO_SUBPAGINA
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((data) => {

                if (data.data.CODIGO_ERROR == "0") {
                    // alert("Auditoria correcta...");
                }
            })
            .catch(function (error) {
                console.log(error);
                alert('Error de comunicación');
            });
    }

    fnCambiarTab = (type) => {
        this.setState({
            tabs: type
        })
        this.fnRetornar(type);
    }

    fnRetornar = (type) => {
        switch (type) {
            case 'Exploracion':
                return <ExploracionPartSearch location={this.props.location} url={this.state.url} />;  //expExploracionPartSearch
            case 'Ranking':
                return <DetalleRankingPartida location={this.props.location} url={this.state.url} />;  //detRankingPartida
            case 'Evolucion':
                return <DetalleEvolucionPartida location={this.props.location} url={this.state.url} />;  //detEvolucionPartida
            case 'Nuevos':
                return <DetalleNuevasPartida location={this.props.location} url={this.state.url} />;  //detNuevasPartida
            default:
                return <ExploracionPartSearch location={this.props.location} url={this.state.url} />;
        }
    }

    render() {
        return (
            <React.Fragment>
                <HeaderReportesB></HeaderReportesB>
                <MenuLateral></MenuLateral>
                <section style={NP1ESTILOS} className="content-wrapper">

                    <div className='content-header'>
                        <h3>paises</h3>
                        <ul className="nav nav-tabs">
                            <li className="nav-item" onClick={() => this.fnCambiarTab('Exploracion')}>
                                <a className={`nav-link ${this.state.tabs == 'Exploracion' ? 'active' : ''}`} href="#Exploracion">Exploración</a>
                            </li>
                            <li className="nav-item" onClick={() => this.fnCambiarTab('Ranking')}>
                                <a className={`nav-link ${this.state.tabs == 'Ranking' ? 'active' : ''}`} href="#Ranking">Ranking</a>
                            </li>
                            <li className="nav-item" onClick={() => this.fnCambiarTab('Evolucion')}>
                                <a className={`nav-link ${this.state.tabs == 'Evolucion' ? 'active' : ''}`} href="#Evolucion">Evolución</a>
                            </li>
                            <li className="nav-item" onClick={() => this.fnCambiarTab('Nuevos')}>
                                <a className={`nav-link ${this.state.tabs == 'Nuevos' ? 'active' : ''}`} href="#Nuevos">Nuevas</a>
                            </li>
                        </ul>
                    </div>
                    <section className="content">
                        {this.fnRetornar(this.state.tabs)}
                    </section>
                </section>


                <FooterSesion></FooterSesion>
                <div hidden id="spinner">
                    <span id="div_mensaje_spinner" className="div_comentario_spinner">
                    </span>
                </div>
            </React.Fragment>

        )
    }

}

