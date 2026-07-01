import React, { Component } from 'react';
import { API_URL, FN_RECUPERA_TOKEN } from '../../Constantes';
import { NavLink, useLocation  } from "react-router-dom";
import $ from "jquery";
import axios from 'axios';
import Modal from 'react-awesome-modal';

class MenuLateral extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      dRolUsuario: "",
      menus: {},
      ficha: "",
      autenticacion: "",
      // ── Nuevos estados para los modales de acceso ──
      modalLicencia: false,
      // ── Textos del modal Power BI obtenidos desde Parámetros ──
      modalPowerBITitulo: "Recuperación de contraseña de Power ...",
      modalPowerBIDescripcion: "Presione el botón solicitar para recibir la contraseña de Power BI ...",
    }
  }

  componentDidMount() {
    var datosSession = FN_RECUPERA_TOKEN();
    if (datosSession != null) {
      this.setState({ dRolUsuario: datosSession.rol });
      this.setState({ autenticacion: datosSession.authenticationtype });
      this.fnObtenerTextosMenu();
      this.fnObtenerVerFicha();
      this.fnObtenerTextosModalPowerBI();
    }
  }

  fnObtenerTextosMenu() {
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
              menus: JSON.parse(result.data.vResult.VALOR).Menus
            });

            spinner.setAttribute('hidden', '');
        })
        .catch(function (error) {
            spinner.setAttribute('hidden', '');
            alert('Error de comunicación: ' + error);
        });
  }

  fnObtenerVerFicha() {
    const url = `${API_URL}Comunes/ObtenerParametro`;
    const spinner = document.getElementById("spinner");
    spinner.removeAttribute('hidden');

    axios.post(url,
        {
            Codigo: "VerFicha",
        }
        , { headers: { 'Accept': 'application/json' } })
        .then((result) => {
            this.setState({
              ficha: result.data.vResult.VALOR
            });

            spinner.setAttribute('hidden', '');
        })
        .catch(function (error) {
            spinner.setAttribute('hidden', '');
            alert('Error de comunicación: ' + error);
        });
  }

  // ── Modal Power BI ──────────────────────────────────────────────────────────
  // Lee título y bajada desde un parámetro dedicado "ModalPowerBI" (debe ser
  // creado en la tabla de Parámetros, p.ej. desde el módulo Admin /detParametros):
  //   DESCRIPCION → título del modal
  //   VALOR       → bajada / texto descriptivo del modal

  fnObtenerTextosModalPowerBI() {
    const url = `${API_URL}Comunes/ObtenerParametro`;
    axios.post(url,
        { Codigo: "ModalPowerBI" },
        { headers: { 'Accept': 'application/json' } })
        .then((result) => {
            if (result.data && result.data.vResult) {
                this.setState({
                    modalPowerBITitulo: result.data.vResult.DESCRIPCION || this.state.modalPowerBITitulo,
                    modalPowerBIDescripcion: result.data.vResult.VALOR || this.state.modalPowerBIDescripcion,
                });
            }
        })
        .catch(function (error) {
            console.log('No se pudo cargar el parámetro ModalPowerBI:', error);
        });
  }

  fnOpenModalLicencia() {
    this.setState({ modalLicencia: true });
  }

  cerrarModalLicencia() {
    this.setState({ modalLicencia: false });
  }

  fnSolicitarLicencia() {
    let datosSession = FN_RECUPERA_TOKEN();
    const url = `${API_URL}licencia/EnvioCorreo?usuario=${datosSession.username}`;
    const spinner = document.getElementById("spinner");

    spinner.removeAttribute('hidden');

    axios.get(url)
      .then((data) => {
        this.setState({ modalLicencia: false });
        alert(data.data.MENSAJE_ERROR);
        spinner.setAttribute('hidden', '');
      })
      .catch((error) => {
        spinner.setAttribute('hidden', '');
        alert("Error de comunicación: " + error);
      });
  }

  // ── Modal Fuentes de Información ────────────────────────────────────────────

  // ────────────────────────────────────────────────────────────────────────────

  componentDidUpdate() {
    this.opcionActiveMenu();
    this.opcionActiveReportes();
  }

  opcionActiveMenu() {
    const element = $('#navmenu .nav-item.d-lg-block ul a.active');

    if (element.length) {
      const parent = element.parents('.nav-item');
      parent.children(".nav-link").attr("aria-expanded", "true");
      parent.children(".collapse").addClass("show");
    }
  }

  opcionActiveReportes() {
    const location = window.location.pathname;
    const PATH = location == '/detRankingEmpresa' || location == '/detEvolucionEmpresa'|| location == '/detNuevasEmpresa' || location =='/detRankingPais' || location =='/detEvolucionPais'
    || location =='/detNuevasPais' || location =='/detRankingPartida' || location =='/detEvolucionPartida' || location =='/detNuevasPartida' || location =='/detImpEvolucionEmp'
    || location =='/detImpEvolucionPais' || location =='/detImpEvolucionPart' || location =='/detImpEvolucionPais'; 
    if (PATH) {
      $('a[data-target="#sub-menu-desktop"]').attr("aria-expanded", "true");
      $('#sub-menu-desktop').addClass("show");
    }
  }

  render() {

    var sRolUsuario = this.state.dRolUsuario;

    return (
      <React.Fragment>
        <aside className="main-sidebar sidebar-dark-primary elevation-4" style={{height: '100vh', position:'fixed'}}>
          <br></br>
          <figure>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            <img className="img-fluid" src="img/logo-prom-peru002.webp" alt="Prom Perú" />
          </figure>

          <a href="#" className="brand-link">
            &nbsp;&nbsp;
            <span className="brand-text font-weight-light">Infotrade</span>
            <img src="img/favicon.png" />
          </a>

          <div className="sidebar">
            <nav className="mt-2 amazonmenu2" id="navmenu">
              <ul className="nav nav-pills nav-sidebar flex-column">

                <li className="nav-item menu-icono">
                  <NavLink to="/estadisticas" className="nav-link icono-indicadores ">Estadísticas de <br></br>comercio exterior</NavLink>
                </li>

                {this.state.autenticacion === "I" && (
                  <>
                    <li className="nav-item menu-icono">
                      <NavLink to="/empresa" className="nav-link icono-mercado_producto">Empresas <br></br>  </NavLink>
                    </li>
                    <li className="nav-item menu-icono">
                      <NavLink to="/informes" className="nav-link icono-reportes">Informes</NavLink>
                    </li>
                  </>
                )}

                <li className="nav-item menu-icono">
                  <NavLink to="base-datosN" className="nav-link icono-bases-datos msg-wrapper">{this.state.menus.lblSuscripcionBaseDatos}</NavLink>
                </li>

                {/* ── INICIO: Accesos restringidos (solo usuario tipo "I") ── */}
                {/* ── FIN: Accesos restringidos ── */}

                {sRolUsuario === "ADMIN" ? 
                  <>
                    {/* INICIO - SUB MENU DESKTOP ADMINISTRADOR  */}
                    <li className="nav-item menu-icono d-none d-lg-block">
                      <a href="#" data-toggle="collapse" data-target="#sub-menu-param-1" aria-expanded="false" className="nav-link icono-mercado_producto msg-wrapper">{this.state.menus.lblModuloAdministrador}</a>
                      <div className="collapse" id="sub-menu-param-1" data-parent="#navmenu">
                        <ul className="lvl-1">
                          <li>
                            <NavLink style={{ color: 'red', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Verdana' }} to="ModuloAdministrativo">{this.state.menus.lblOpcionUsuario}</NavLink>
                          </li>
                          <li>
                            <NavLink style={{ color: 'red', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Verdana' }} to="detParametros">{this.state.menus.lblOpcionParametros}</NavLink>
                          </li>
                          <li>
                            <NavLink style={{ color: 'red', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Verdana' }} to="mantenimiento-licencias">{this.state.menus.lblOpcionLicencias}</NavLink>
                          </li>
                          <li>
                            <NavLink style={{ color: 'red', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Verdana' }} to="mantenimiento-fuente-de-informacion">{this.state.menus.lblOpcionFuentes}</NavLink>
                          </li>
                          <li>
                            <NavLink style={{ color: 'red', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Verdana' }} to="mantenimiento-categoria-inteligencia" className="msg-wrapper">{this.state.menus.lblOpcionCategoriaInteligencia}</NavLink>
                          </li>
                          <li>
                            <NavLink style={{ color: 'red', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Verdana' }} to="mantenimiento-inteligencia">{this.state.menus.lblOpcionInteligencia}</NavLink>
                          </li>
                        </ul>
                      </div>
                    </li>
                    {/* FIN - SUB MENU DESKTOP ADMINISTRADOR  */}

                    {/* INICIO - SUB MENU MOVIL ADMINISTRADOR  */}
                    <li className="nav-item menu-icono d-lg-none">
                      <a href="" data-toggle="collapse"
                        data-target="#sub-menu-movil-parametro"
                        aria-expanded="true" aria-controls="sub-menu-movil-parametro"
                        className="nav-link icono-reportes">Módulo <br /> Administrador</a>
                      <div id="sub-menu-movil-parametro" className="collapse" data-parent="#navmenu">
                        <ul className="sub-menu-movil">
                          <li>
                            <a style={{ color: 'red', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Verdana' }} href="ModuloAdministrativo">{this.state.menus.lblOpcionUsuario}</a>
                          </li>
                          <li>
                            <a style={{ color: 'red', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Verdana' }} href="detParametros">{this.state.menus.lblOpcionParametros}</a>
                          </li>
                          <li>
                            <a style={{ color: 'red', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Verdana' }} href="mantenimiento-licencias">{this.state.menus.lblOpcionLicencias}</a>
                          </li>
                          <li>
                            <a style={{ color: 'red', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Verdana' }} href="mantenimiento-fuente-de-informacion">{this.state.menus.lblOpcionFuentes}</a>
                          </li>
                          <li>
                            <a style={{ color: 'red', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Verdana' }} href="mantenimiento-categoria-inteligencia" className="msg-wrapper">{this.state.menus.lblOpcionCategoriaInteligencia}</a>
                          </li>
                          <li>
                            <a style={{ color: 'red', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Verdana' }} href="mantenimiento-inteligencia">{this.state.menus.lblOpcionInteligencia}</a>
                          </li>
                        </ul>
                      </div>
                    </li>
                    {/* FIN - SUB MENU MOVIL ADMINISTRADOR  */}
                  </>
                 : ""
                }

              </ul>

              {/* ¿ Olvidó contraseña Power BI - fijado al fondo */}
              {this.state.autenticacion === "I" && (
                <ul className="nav nav-pills nav-sidebar flex-column" style={{ marginTop: 'auto', borderTop: '1px solid rgba(255,255,255,0.2)', paddingTop: '8px' }}>
                  <li className="nav-item menu-icono">
                    <a
                      href="#"
                      onClick={(e) => { e.preventDefault(); this.fnOpenModalLicencia(); }}
                      className="nav-link icono-powerbi"
                    >
                      ¿Olvidó su contraseña <br />de Power BI?
                    </a>
                  </li>
                </ul>
              )}

            </nav>

          </div>
        </aside>

        {/* ── MODAL: Acceso a Power BI ─────────────────────────────────────── */}
        <Modal
          visible={this.state.modalLicencia}
          width="700"
          height="175"
          align="center"
          effect="fadeInUp"
          onClickAway={() => this.cerrarModalLicencia()}
        >
          <div className="container">
            <div>
              <br />
              <h3
                style={{
                  fontWeight: "bold",
                  fontSize: "16px",
                  fontFamily: "Verdana",
                  textAlign: "center",
                  marginBottom: "16px",
                }}
              >
                {this.state.modalPowerBITitulo}
              </h3>
              <h3
                align="center"
                style={{
                  fontWeight: "",
                  fontSize: "15px",
                  fontFamily: "Verdana",
                  color: ""
                }}
              >
                {this.state.modalPowerBIDescripcion}
              </h3>
              <br />
              <div>
                <table align="center">
                  <tbody>
                    <tr>
                      <td>
                        <button
                          style={{
                            fontWeight: "bold",
                            color: "white",
                            border: "none",
                            width: "150px",
                            backgroundColor: "#d80212",
                            borderRadius: "6px",
                            padding: "6px 12px",
                            boxShadow: "none",
                            outline: "none",
                          }}
                          type="button"
                          onClick={() => this.fnSolicitarLicencia()}
                        >
                          Solicitar
                        </button>
                      </td>
                      <td>&nbsp;&nbsp;&nbsp;&nbsp;</td>
                      <td>
                        <button
                          style={{
                            fontWeight: "bold",
                            color: "white",
                            border: "none",
                            width: "150px",
                            backgroundColor: "#878787",
                            borderRadius: "6px",
                            padding: "6px 12px",
                            boxShadow: "none",
                            outline: "none",
                          }}
                          type="button"
                          onClick={() => this.cerrarModalLicencia()}
                        >
                          Cancelar
                        </button>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </Modal>

        <div hidden id="spinner">
          <span id="div_mensaje_spinner" className="div_comentario_spinner"></span>
        </div>
      </React.Fragment>
    )
  }
}

export default MenuLateral;