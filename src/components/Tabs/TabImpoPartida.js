import React, { Component } from 'react';
import axios from 'axios';
import { } from '../../Constantes';

export default class TabImpoPartida extends React.Component {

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
                        <li className="nav-item" onClick={() => this.fnCambiarTab('detImpRankingPart')}>
                            <a className={`nav-link ${(this.props.paramsUrl.filtro_page_path == 'detImpRankingPart' ||
                                this.props.paramsUrl.filtro_page_path == 'detImpRankingPartAgrupadoBloque' ||
                                this.props.paramsUrl.filtro_page_path == 'detImpRankingPartAgrupadoContinente') ? 'active' : ''}`}  >Ranking</a>
                        </li>
                        <li className="nav-item" onClick={() => this.fnCambiarTab('detImpEvolucionPart')}>
                            <a className={`nav-link ${this.props.paramsUrl.filtro_page_path == 'detImpEvolucionPart' ? 'active' : ''}`}  >Evolución</a>
                        </li>
                    </ul>
                </div>
            </React.Fragment>

        )
    }
}