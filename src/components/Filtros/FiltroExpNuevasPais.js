import React, { Component } from 'react';
import axios from 'axios';
import { API_URL, MESES, ACTUALIZADO_AL_ANIO, NBTN1ESTILOS, NBTN2ESTILOS } from '../../Constantes';
import Modal from 'react-awesome-modal';

export default class FiltroExpNuevasPais extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            anios1: []
            , meses1: []
            , meses2: []
            , Empresa: []
            , sector: []
            , tipoPartidas: []
            , Paises: []
            , NroDocEmpresa: ""
            , RazonSocialEmpresa: ""
            , Pais: "00"
            , codigoSector: "00"
            , AnioInicial: "2020"
            , AnioFinal: "2020"
            , MesInicial: "01"
            , MesFinal: "01"
            , TipoPartida: "00"
            , visibleModalEmpresa: false
        }
    }

    componentDidMount() {
        const url = `${API_URL}Comunes?TIPOCONSULTA=EjecutarCargaDeAnios`;
        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    anios1: data.vResult
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });

        this.setState({
            meses1: MESES
            , meses2: MESES
        });
    }


    fnChangeAnio1(e) {
        this.setState({
            AnioInicial: e.target.value
        });
    }

    fnChangeMes1(e) {
        this.setState({
            MesInicial: e.target.value
        });
    }

    fnChangeMes2(e) {
        this.setState({
            MesFinal: e.target.value
        });
    }


    render() {

        return (
            <React.Fragment>


                <div className="row">
                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">AÑO :</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_anioinicio" id="FIL_anioInicio" value={this.props.paramsUrl.filtro_anio} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {this.state.anios1.map(anio => <option key={anio.VALOR} value={anio.VALOR}>{anio.TEXTO}</option>)}
                                </select>
                            </div>

                        </div>
                    </div>
                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">MES INICIAL :</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_mesInicio" id="FIL_mesInicio" value={this.props.paramsUrl.filtro_mesinicio} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {this.state.meses1.map(mes1 => <option key={mes1.VALOR} value={mes1.VALOR}>{mes1.TEXTO}</option>)}
                                </select>
                            </div>

                        </div>
                    </div>
                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">MES FINAL :</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_mesFin" id="FIL_mesFin" value={this.props.paramsUrl.filtro_mesfin} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {this.state.meses2.map(mes2 => <option key={mes2.VALOR} value={mes2.VALOR}>{mes2.TEXTO}</option>)}
                                </select>
                            </div>

                        </div>
                    </div>

                </div>


            </React.Fragment>

        )
    }
}