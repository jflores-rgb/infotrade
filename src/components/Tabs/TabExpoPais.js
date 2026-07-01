import React, { Component } from 'react';
import axios from 'axios';
import { } from '../../Constantes';

export default class TabExpoPais extends React.Component {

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
                        <li className="nav-item" onClick={() => this.fnCambiarTab('expExploracionPaisSearch')}>
                            <a className={`nav-link ${this.props.paramsUrl.filtro_page_path == 'expExploracionPaisSearch' ? 'active' : ''}`}  >Exploración</a>
                        </li>
                        <li className="nav-item" onClick={() => this.fnCambiarTab('detRankingPais')}>
                            <a className={`nav-link ${(this.props.paramsUrl.filtro_page_path == 'detRankingPais'
                                || this.props.paramsUrl.filtro_page_path == 'detRankingPaisAgrupadoContinente') ? 'active' : ''}`}  >Ranking</a>
                        </li>
                        <li className="nav-item" onClick={() => this.fnCambiarTab('detEvolucionPais')}>
                            <a className={`nav-link ${this.props.paramsUrl.filtro_page_path == 'detEvolucionPais' ? 'active' : ''}`}  >Evolución</a>
                        </li>
                        <li className="nav-item" onClick={() => this.fnCambiarTab('detNuevasPais')}>
                            <a className={`nav-link ${this.props.paramsUrl.filtro_page_path == 'detNuevasPais' ? 'active' : ''}`}  >Nuevas</a>
                        </li>
                    </ul>
                </div>
            </React.Fragment>

        )
    }
}