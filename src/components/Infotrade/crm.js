import React, { Component } from 'react';
import FooterSesion from '../Comunes/FooterSesion';
import HeaderHerramientas from '../Comunes/HeaderHerramientas';
import NavHerramientas from '../Comunes/NavHerramientas';
import { API_URL, FN_RECUPERA_TOKEN } from '../../Constantes';
import $ from "jquery";


export default class Crm extends React.Component {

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
                    <section className="page-content page-crm">
                        <div className="container-fluid">
                            <figure className="page-figure">
                                <img src="resources/img/page-crm.png" alt="CRM B2B" />
                            </figure>
                            <div className="row">
                                <div className="col-9 bg-crm">
                                    <div className="row align-items-center">
                                        <div className="col-2">
                                            <NavHerramientas></NavHerramientas>
                                        </div>
                                        <div className="col-7">
                                            <h1 className="page-title">CRM B2B</h1>
                                            <p>Ten acceso a todos tus contactos y logra registrar su información relevante en nuestra bitácora.</p>
                                            <ul className="page-buttons">
                                                <li><a href="#"><span className="icon-mundo fa-lg"></span> Exportadores <i className="fas fa-arrow-right fa-lg"></i></a></li>
                                                <li><a href="#"><span className="icon-mundo fa-lg"></span> Compradores <i className="fas fa-arrow-right fa-lg"></i></a></li>
                                                <li><a href="#"><span className="icon-mundo fa-lg"></span> Entidades Públicas <i className="fas fa-arrow-right fa-lg"></i></a></li>
                                                <li><a href="#"><span className="icon-mundo fa-lg"></span> Diagnóstico Empresarial <i className="fas fa-arrow-right fa-lg"></i></a></li>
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
