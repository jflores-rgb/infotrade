import React, { Component } from 'react';
import axios from 'axios';
import { } from '../../Constantes';

export default class TabExpoEmpresa extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            focus: 'Exploracion'
        }
    }

    componentDidMount() {
    }


    fnCambiarTab = (type) => {
        this.props.history(type, { search: '' });
    }
    render() {
        return (
            <React.Fragment>
                <div className='content-header'>
                    <ul className="nav nav-tabs">
                        <li className="nav-item" onClick={() => this.fnCambiarTab('expExploracionPorEmpresas')}>
                            <a className={`nav-link ${this.props.paramsUrl.filtro_page_path == 'expExploracionPorEmpresas' ? 'active' : ''}`}  >Exploración</a>
                        </li>
                        <li className="nav-item" onClick={() => this.fnCambiarTab('detRankingEmpresa')}>
                            <a className={`nav-link ${(this.props.paramsUrl.filtro_page_path == 'detRankingEmpresa' ||
                                this.props.paramsUrl.filtro_page_path == 'detRankingEmpresaAgrupadoBloque' ||
                                this.props.paramsUrl.filtro_page_path == 'detRankingEmpresaAgrupadoContinente'
                            ) ? 'active' : ''}`}  >Ranking</a>
                        </li>
                        <li className="nav-item" onClick={() => this.fnCambiarTab('detEvolucionEmpresa')}>
                            <a className={`nav-link ${this.props.paramsUrl.filtro_page_path == 'detEvolucionEmpresa' ? 'active' : ''}`}  >Evolución</a>
                        </li>
                        <li className="nav-item" onClick={() => this.fnCambiarTab('detNuevasEmpresa')}>
                            <a className={`nav-link ${this.props.paramsUrl.filtro_page_path == 'detNuevasEmpresa' ? 'active' : ''}`}  >Nuevas</a>
                        </li>
                    </ul>
                </div>
            </React.Fragment>

        )
    }
}