import React, { Component } from 'react';

class HeaderRegistro extends React.Component {

    render() {
        return (
            <header className="Header">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-12">
                            <nav className="navbar navbar-expand-lg navbar-light">
                                <a style={{ fontFamily:'BreePeru_Regular'}}className="navbar-brand" href="infotrade"><img src="img/logo-prom-peru002.png" alt="" /> Info<span>trade</span></a>
                            </nav>
                        </div>
                    </div>
                </div>
            </header>
        )
    }
}

export default HeaderRegistro;
