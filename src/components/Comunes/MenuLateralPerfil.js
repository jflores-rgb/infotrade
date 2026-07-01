import React, { Component } from 'react';
import { FN_RECUPERA_TOKEN } from '../../Constantes';

class MenuLateralPerfil extends React.Component {

  constructor(props) {
    super(props);
    this.state = {
      dRolUsuario: ""
    }
  }

  componentDidMount() {
    var datosSession = FN_RECUPERA_TOKEN();
    if (datosSession != null) {
      this.setState({ dRolUsuario: datosSession.rol });
    }

  }

  render() {

    var sRolUsuario = this.state.dRolUsuario;

    return (
      <React.Fragment>
        <link rel="stylesheet" href="css/customB.css?" />

        <aside className="main-sidebar sidebar-dark-primary elevation-4">

          <br></br>
          <figure>
            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
            <img className="img-fluid" src="img/logo-prom-peru002.png" alt="Prom Perú" />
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
                  <a href="/perfilDatos" className="nav-link icono-user-perfil">Datos de Usuario</a>
                </li>

                <li className="nav-item menu-icono">
                  <a href="/perfilCambiarPassword" className="nav-link icono-password-perfil">Cambiar contraseña</a>
                </li>
              </ul>
            </nav>

          </div>
        </aside>
      </React.Fragment>
    )
  }
}

export default MenuLateralPerfil;
