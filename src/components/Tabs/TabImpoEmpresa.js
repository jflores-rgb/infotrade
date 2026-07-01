import React, { Component } from 'react';
import axios from 'axios';
import { } from '../../Constantes';

export default class TabImpoEmpresa extends React.Component {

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
                        <li className="nav-item" onClick={() => this.fnCambiarTab('detImpRankingEmp')}>
                            <a className={`nav-link ${(this.props.paramsUrl.filtro_page_path == 'detImpRankingEmp'
                                || this.props.paramsUrl.filtro_page_path == 'detImpRankingEmpAgrupadoBloque'
                                || this.props.paramsUrl.filtro_page_path == 'detImpRankingEmpAgrupadoContinente') ? 'active' : ''}`}  >Ranking</a>
                        </li>
                        <li className="nav-item" onClick={() => this.fnCambiarTab('detImpEvolucionEmp')}>
                            <a className={`nav-link ${this.props.paramsUrl.filtro_page_path == 'detImpEvolucionEmp' ? 'active' : ''}`}  >Evolución</a>
                        </li>
                    </ul>
                </div>
            </React.Fragment>

        )
    }
}