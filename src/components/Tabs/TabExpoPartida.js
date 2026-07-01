import React, { Component } from 'react';
import axios from 'axios';
import { } from '../../Constantes';

export default class TabExpoPartida extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            focus: ''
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
                        <li className="nav-item" onClick={() => this.fnCambiarTab('expExploracionPartSearch')}>
                            <a className={`nav-link ${this.props.paramsUrl.filtro_page_path == 'expExploracionPartSearch' ? 'active' : ''}`}  >Exploración</a>
                        </li>
                        <li className="nav-item" onClick={() => this.fnCambiarTab('detRankingPartida')}>
                            <a className={`nav-link ${(this.props.paramsUrl.filtro_page_path == 'detRankingPartida'
                                || this.props.paramsUrl.filtro_page_path == 'detRankingPartidaAgrupadoBloque'
                                || this.props.paramsUrl.filtro_page_path == 'detRankingPartidaAgrupadoContinente') ? 'active' : ''}`}  >Ranking</a>
                        </li>
                        <li className="nav-item" onClick={() => this.fnCambiarTab('detEvolucionPartida')}>
                            <a className={`nav-link ${this.props.paramsUrl.filtro_page_path == 'detEvolucionPartida' ? 'active' : ''}`}  >Evolución</a>
                        </li>
                        <li className="nav-item" onClick={() => this.fnCambiarTab('detNuevasPartida')}>
                            <a className={`nav-link ${this.props.paramsUrl.filtro_page_path == 'detNuevasPartida' ? 'active' : ''}`}  >Nuevas</a>
                        </li>
                    </ul>
                </div>
            </React.Fragment>

        )
    }
}