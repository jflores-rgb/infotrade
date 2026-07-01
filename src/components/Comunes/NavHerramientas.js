import React, { Component } from 'react';

class NavHerramientas extends React.Component {

    render() {
        return (
            <React.Fragment>
                <div className="nav">
                    <a className="btn btn-link active" href="crm" role="button"><i className="fas fa-chart-bar fa-2x"></i></a>
                    <a className="btn btn-link" href="plataforma" role="button"><i className="fas fa-tools fa-2x"></i></a>
                    <a className="btn btn-link" href="administrador" role="button"><i className="fas fa-user-cog fa-2x"></i></a>
                    <a className="btn btn-link" href="base-datos" role="button"><i className="fas fa-database fa-2x"></i></a>
                </div>
            </React.Fragment>
        )
    }
}

export default NavHerramientas;
