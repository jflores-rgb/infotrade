import React, { Component } from 'react';
import Footer from '../Comunes/Footer';
import HeaderRegistro from '../Comunes/HeaderRegistro';
import axios from 'axios';
import $ from "jquery";
import { API_URL, CODIGO_PASE } from '../../Constantes';

class seguimientoPaseInfotrade extends React.Component {

    constructor(props) {
        super(props);
        this.state = {

        }
    }

    componentDidMount() {

        const Script01 = document.createElement("script");
        Script01.src = "js/jquery-3.3.1.slim.min.js";
        Script01.async = true;
        document.body.appendChild(Script01);

        const Script02 = document.createElement("script");
        Script02.src = "js/popper.min.js";
        Script02.async = true;
        document.body.appendChild(Script02);

        const Script03 = document.createElement("script");
        Script03.src = "js/bootstrap-4.3.1/js/bootstrap.min.js";
        Script03.async = true;
        document.body.appendChild(Script03);

        const Script04 = document.createElement("script");
        Script04.src = "js/jquery.js";
        Script04.async = true;
        document.body.appendChild(Script04);

        const Script05 = document.createElement("script");
        Script05.src = "js/sticky.js";
        Script05.async = true;
        document.body.appendChild(Script05);

        const Script06 = document.createElement("script");
        Script06.src = "js/sticky-init.js";
        Script06.async = true;
        document.body.appendChild(Script06);

        const Script07 = document.createElement("script");
        Script07.src = "js/scrolling.js";
        Script07.async = true;
        document.body.appendChild(Script07);

        // $("#inputCorreoElectronico").val("");
        // $("#inputContrasenia").val("");
        // $("#inputContrasenia2").val("");
        // $("#inputNroDocumento").val("");

        document.body.className = "page";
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

                        <p class="form-title"><strong style={{fontSize: '37px'}}>SEGUIMIENTO DE PASES - INFOTRADE</strong></p>
                        {/* <p style={{fontSize: '16px'}} class="form-title">(Usuarios externos)</p> */}
                        <p style={{fontSize: '16px'}} class="form-title">Pase {CODIGO_PASE}</p>
                        <br></br>
                        {/* <p style={{fontSize: '16px'}} class="form-title">Para consultas y reportar un problema contáctanos a infotrade@promperu.gob.pe</p> */}
                        {/* <p style={{fontSize: '16px'}} class="form-title">Estimado usuario escribir al correo infotrade@promperu.gob.pe</p> */}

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

export default seguimientoPaseInfotrade;
