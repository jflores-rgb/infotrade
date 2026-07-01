import React from 'react';
import Footer from '../Comunes/Footer';
import HeaderRegistro from '../Comunes/HeaderRegistro';
import {  GOOGLE_ANALYTICS_CODE } from '../../Constantes';
import ReactGA from "react-ga";

class noTieneAcceso extends React.Component {

    constructor(props) {
        super(props);
        this.state = {

        }
    }

    componentDidMount() {
        let codigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
                
        ReactGA.initialize(codigoGoogleAnalytics);
        ReactGA.pageview(window.location.pathname);

        document.body.id = "registro";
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
                                    <br></br>                    
                                    <form class="form">
                                    <p class="form-title"><strong style={{fontSize: '37px'}}>No tiene Acceso</strong></p>
                                    <br></br>    
                                    <p style={{fontSize: '16px'}} class="form-title">Estimado usuario usted no cuenta con los permisos necesarios para acceder a esta pagina. </p>
                                    <br></br>                       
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

export default noTieneAcceso;
