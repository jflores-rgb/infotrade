import React, { Component } from 'react';
import FooterSesion from '../Comunes/FooterSesion';
import HeaderHerramientas from '../Comunes/HeaderHerramientas';
import NavHerramientas from '../Comunes/NavHerramientas';
import { API_URL, FN_RECUPERA_TOKEN } from '../../Constantes';
import $ from "jquery";

export default class Administrador extends React.Component {

    componentDidMount() {

        document.body.className = "page";
        var datosSession = FN_RECUPERA_TOKEN();
        if (datosSession == null) {
            const spinner = document.getElementById("spinner");
            spinner.removeAttribute('hidden');
            $("#div_mensaje_spinner").html("Sesión expirada, por favor vuelva a ingresar sus credenciales");
            setTimeout(function () {
                window.location.href = '/login';
            }, 2000);
        }
    }

    render() {
        return (
            <React.Fragment>
                <HeaderHerramientas></HeaderHerramientas>
                <main>
                    <section className="page-content page-administrador">
                        <div className="container-fluid">
                            <figure className="page-figure">
                                <img src="resources/img/page-administrador.png" alt="Administrador de Contenidos del Portal" />
                            </figure>
                            <div className="row">
                                <div className="col-9 bg-administrador">
                                    <div className="row align-items-center">
                                        <div className="col-2">
                                            <NavHerramientas></NavHerramientas>
                                        </div>
                                        <div className="col-7">
                                            <h1 className="page-title">Administrador de <span>Contenidos del Portal</span></h1>
                                            <p>Obtén acceso a data importante sobre estudios y análisis de productos y servicios de todo el mundo, realizados por empresas líderes en investigación de mercado.</p>
                                            <ul className="page-buttons">
                                                <li><a href="#"><span className="icon-mundo fa-lg"></span> Portal de Exportaciones e Intex <i className="fas fa-arrow-right fa-lg"></i></a></li>
                                            </ul>
                                            <a className="btn-back" href="dashboard"><i className="fas fa-arrow-left"></i> Regresar</a>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </section>
                </main>
                <FooterSesion></FooterSesion>

                <div hidden id="spinner">
                    <span id="div_mensaje_spinner" className="div_comentario_spinner">
                    </span>
                </div>

            </React.Fragment >

        )
    }

}
