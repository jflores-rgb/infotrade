import React, { Component } from 'react';

class HeaderLogout extends React.Component {

    render() {
        return (
            <React.Fragment>
                <header className="Header">
                    <div className="container-fluid">
                        <div className="row">
                            <div className="col-12">
                                <nav className="navbar navbar-expand navbar-dark">

                                    <a className="navbar-brand" href="infotrade"><img src="img/logo-prom-peru002.webp" alt="" /> Info<span >trade</span></a>
                                    <button className="navbar-toggler" type="button" data-toggle="collapse" data-target="#nav" aria-controls="nav" aria-expanded="false" aria-label="Toggle navigation" >
                                        <span className="navbar-toggler-icon"></span>
                                    </button>
                                    <div className="collapse navbar-collapse" id="nav">
                                        <ul className="navbar-nav ml-auto">
                                            <li className="nav-item d-none d-sm-block">
                                                <a href="registro">Solicitar Acceso</a>
                                            </li>
                                            <li className="nav-item">
                                                <a href="login">Iniciar Sesión</a>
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

export default HeaderLogout;
