import React, { Component } from 'react';
import $ from "jquery";
import { FN_RECUPERA_TOKEN, FN_BORRAR_TOKEN, FN_BORRAR_AUDITORIA, FN_BORRAR_DATOS_FECH_ACT, FN_BORRAR_DATOS_MONTOS_GRAFICOS_ESTADISTICOS, FNB_CONTS_SESSION } from '../../Constantes';

class HeaderSesion extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
        }
        this.fnCerrarSesion = this.fnCerrarSesion.bind(this);
    }

    fnCerrarSesion() {
        FN_BORRAR_TOKEN();
        FN_BORRAR_AUDITORIA('S');
        FN_BORRAR_DATOS_FECH_ACT('S');
        FN_BORRAR_DATOS_MONTOS_GRAFICOS_ESTADISTICOS('S');
        FNB_CONTS_SESSION('','','');
        window.location.href = '/login';
    }

    componentDidMount() {

        var datosSession = FN_RECUPERA_TOKEN();
        if (datosSession != null) {
            $("#session_usuario_login").html(datosSession.name);
            // $("#session_usuario_login").html(datosSession.name + " <span class=\"icon-cerrar-sesion fa-2x\"></span>");
        }

    }

    render() {
        return (
            <React.Fragment> 
                <header className="Header">
                    <div className="container-fluid">
                        <div className="row">
                            <div className="col-12"> 
                                 <nav className="">
                                    <a className="navbar-brand" href="dashboard">Info<span>trade</span></a> 
                                     <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#nav" aria-controls="nav" aria-expanded="false" aria-label="Toggle navigation">
                                        <span className="navbar-toggler-icon"></span>
                                    </button> 
                                     <div className="collapse navbar-collapse" id="nav">
                                        <ul className="navbar-nav ml-auto">
                                            <li className="nav-item">
                                                <a onClick={this.fnCerrarSesion} id="session_usuario_login"></a>
                                            </li>
                                        </ul>
                                    </div> 
                                </nav>
                            </div> 
                        </div>
                    </div>
                </header>


                
            </React.Fragment>
        )
    }
}

export default HeaderSesion;
