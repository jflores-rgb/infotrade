import React, { Component } from 'react';
import FooterSesion from '../Comunes/FooterSesion';
import HeaderHerramientas from '../Comunes/HeaderHerramientas';
import NavHerramientas from '../Comunes/NavHerramientas';
import NavBDSubMenu from '../Comunes/NavBDSubMenu';
import { API_URL, FN_RECUPERA_TOKEN } from '../../Constantes';
import $ from "jquery";

export default class Basedatoscualitativas extends React.Component {

    componentDidMount() {

        document.body.className = "page";
        document.body.id = "base-datos";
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
                    <section className="page-content page-base-datos cualitativas">
                        <div className="container-fluid">
                            <figure className="page-figure">
                                <img src="resources/img/page-base-datos.png" alt="Bases de Datos" />
                            </figure>
                            <div className="row">
                                <div className="col-9 bg-base-datos">
                                    <NavBDSubMenu></NavBDSubMenu>
                                    <div className="row align-items-center">
                                        <div className="col-2">
                                            <NavHerramientas></NavHerramientas>
                                        </div>
                                        <div className="col-7">
                                            <h1 className="page-title">Cualitativas</h1>
                                            <p>Obtén acceso a data importante sobre estudios y análisis de productos y servicios de todo el mundo, realizados por empresas líderes en investigación de mercado.</p>
                                            <ul className="page-buttons">
                                                <li>
                                                    <span>Euromonitor</span>
                                                    <a href="#"><i className="fas fa-arrow-right fa-lg"></i></a>
                                                    <a href="#"><i className="icon-fuentes-especializadas fa-2x"></i></a>
                                                </li>
                                                <li>
                                                    <span>Mintel</span>
                                                    <a href="#"><i className="icon-mundo fa-lg"></i></a>
                                                    <a href="#"><i className="icon-fuentes-especializadas fa-2x"></i></a>
                                                </li>
                                                <li>
                                                    <span>WGSN</span>
                                                    <a href="#"><i className="icon-mundo fa-lg"></i></a>
                                                    <a href="#"><i className="icon-fuentes-especializadas fa-2x"></i></a>
                                                </li>
                                                <li>
                                                    <span>COMTELL Urner Barry</span>
                                                    <a href="#"><i className="icon-mundo fa-lg"></i></a>
                                                    <a href="#"><i className="icon-fuentes-especializadas fa-2x"></i></a>
                                                </li>
                                                <li>
                                                    <span>EMIS</span>
                                                    <a href="#"><i className="icon-mundo fa-lg"></i></a>
                                                    <a href="#"><i className="icon-fuentes-especializadas fa-2x"></i></a>
                                                </li>
                                                <li>
                                                    <span>Seafood Source</span>
                                                    <a href="#"><i className="icon-mundo fa-lg"></i></a>
                                                    <a href="#"><i className="icon-fuentes-especializadas fa-2x"></i></a>
                                                </li>
                                                <li>
                                                    <span>Global MRL</span>
                                                    <a href="#"><i className="icon-mundo fa-lg"></i></a>
                                                    <a href="#"><i className="icon-fuentes-especializadas fa-2x"></i></a>
                                                </li>
                                            </ul>
                                            <a className="btn-back" href="base-datos"><i className="fas fa-arrow-left"></i> Regresar</a>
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
