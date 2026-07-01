import React, { Component } from 'react';
import Footer from '../Comunes/Footer';
import HeaderRegistro from '../Comunes/HeaderRegistro';
import axios from 'axios';
import $ from "jquery";
import { API_URL, FN_SOLO_NUMEROS, FN_VALIDAR_EMAIL, FN_VALIDAR_CONTRASENIA_SEGURA, CONFIGURACION_UBIGEO_DEPARTAMENTO_DEFECTO, CONFIGURACION_UBIGEO_PROVINCIA_DEFECTO, CONFIGURACION_UBIGEO_DISTRITO_DEFECTO, CONFIGURACION_PAIS_DEFECTO, CONFIGURACION_UBIGEO_SIN_UBIGEO_DEPARTAMENTO, CONFIGURACION_UBIGEO_SIN_UBIGEO_PROVINCIA, CONFIGURACION_UBIGEO_SIN_UBIGEO_DISTRITO, CODIGO_PARAMETRO } from '../../Constantes';

class politicas extends React.Component {

  constructor(props) {
    super(props);
    this.state = {

    }
  }

  listarTerminos = () => {
    const url = `${API_URL}Comunes/ListarParametroPlantilla`;
    const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');
        
        axios.post(url,
        {
          Codigo: CODIGO_PARAMETRO.POLITICAS_PRIVACIDAD,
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

    document.body.id = "registro";

    this.listarTerminos();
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
                <div id="divTerminos"></div>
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

export default politicas;
