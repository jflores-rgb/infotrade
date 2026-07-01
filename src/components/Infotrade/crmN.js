import HeaderHerramientas from '../Comunes/HeaderHerramientas';
import NavHerramientas from '../Comunes/NavHerramientas';
import React, { Component } from 'react';
import FooterSesion from '../Comunes/FooterSesion';
import { EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, NM2ESTILOS } from '../../Constantes';
import HeaderReportes from '../Comunes/HeaderReportes';
import MenuLateral from '../Comunes/MenuLateral';
import axios from 'axios';
import { API_URL, FN_RECUPERA_TOKEN } from '../../Constantes';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import $ from "jquery";

export default class CrmN extends React.Component {

  componentDidMount() {

    // document.body.className = "page";
    document.body.className = "hold-transition sidebar-mini layout-fixed";
    var datosSession = FN_RECUPERA_TOKEN();

    var vUSUARIO = datosSession.username;
    var vCODIGO_OPCION = "CRMB2B";
    var vCODIGO_PAGINA = "";
    var vCODIGO_SUBPAGINA = "";

    if (datosSession == null) {
      const spinner = document.getElementById("spinner");
      spinner.removeAttribute('hidden');
      $("#div_mensaje_spinner").html("Sesión expirada, por favor vuelva a ingresar sus credenciales");
      setTimeout(function () {
        window.location.href = '/login';
      }, 2000);
    }

    this.fnRegistrarAuditoria(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);

    setTimeout(function () {
      //Ponga todo su código aquí, que desea ejecutar después de un tiempo de retraso.
      //alert("La alerta se muestra después de 5 segundos de retraso.")
    }, 5000);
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

  render() {
    return (
      <React.Fragment>

        <link rel="stylesheet" href="css/adminlte/css/adminlte.min.css" />
        <link rel="stylesheet" href="css/customM.css?" />
        <link rel="stylesheet" href="css/mainM.css?" />

        <HeaderReportes></HeaderReportes>
        <MenuLateral></MenuLateral>
        {/* <HeaderHerramientas></HeaderHerramientas> */}

        <div class="content-wrapper page">
          <section class="page-content ">
            <div class="container-fluid">
              <figure class="page-figure">
                <img src="img/page-crm.png" alt="CRM B2B" />
              </figure>
              <div class="row">
                <div class="col-12 col-sm-10 col-md-9 col-lg-9 page-bg">
                  <div class="row align-items-center">
                    <div class="col-1"></div>
                    <div class="col-12 col-sm col-lg-7">
                      <h1 style={NM2ESTILOS} class="page-title">CRM B2B</h1>
                      <p>Ten acceso a todos tus contactos y logra registrar su información relevante en nuestra bitácora.</p>
                      <ul class="page-buttons">
                        <li><a style={NM2ESTILOS} target="_blank" href="https://b2b.promperu.gob.pe/Home/Buscador?ficha=2"><span class="icon-mundo fa-lg"></span> Exportadores <i class="fas fa-arrow-right fa-lg"></i></a></li>
                        <li><a style={NM2ESTILOS} target="_blank" href="https://b2b.promperu.gob.pe/Home/Buscador?ficha=1"><span class="icon-mundo fa-lg"></span> Compradores <i class="fas fa-arrow-right fa-lg"></i></a></li>
                        <li><a style={NM2ESTILOS} target="_blank" href="https://app.powerbi.com/view?r=eyJrIjoiZjFlYTNkNjktNWFlZi00ZmI5LWE0OTktOWZmNjE2NDhkZGI3IiwidCI6Ijk2YTM3OTA5LTljOTktNDAyNS05NWE1LTlmMDgwNWY1M2QyOCIsImMiOjR9"><span class="icon-mundo fa-lg"></span> Diagnóstico Empresarial <i class="fas fa-arrow-right fa-lg"></i></a></li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* <main>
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
                </main> */}



        <FooterSesion></FooterSesion>

        <div hidden id="spinner">
          <span id="div_mensaje_spinner" className="div_comentario_spinner">
          </span>
        </div>

      </React.Fragment >

    )
  }

}
