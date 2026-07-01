import React, { Component } from 'react';
import axios from 'axios';
import { API_URL, MESES, SECTOR, TIPO_PARTIDA, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_ANIO, NBTN1ESTILOS, NBTN2ESTILOS } from '../../Constantes';
import Modal from 'react-awesome-modal';
import FiltroUbigeo from '../Filtros/FiltroUbigeo';

export default class FiltroExpEvolucionPais extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            anios1: []
            , anios2: []
            , meses1: []
            , meses2: []
            , Empresa: []
            , sector: []
            , tipoPartidas: []
            , Paises: []
            , NroDocEmpresa: ""
            , RazonSocialEmpresa: ""
            , Pais: "00"
            , AnioInicial: "1994"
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
                    anios1: data.vResult,
                    anios2: data.vResult
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });

        this.setState({
            meses1: MESES
            , meses2: MESES
            , sector: SECTOR
            , tipoPartidas: TIPO_PARTIDA
            //
            , AnioInicial: this.props.ValoresURL.AnioInicialURL
            , AnioFinal: this.props.ValoresURL.AnioFinalURL
            , MesInicial: this.props.ValoresURL.MesInicialURL
            , MesFinal: this.props.ValoresURL.MesFinalURL
            , TipoPartida: this.props.ValoresURL.TipoPartidaURL
            , Pais: this.props.ValoresURL.CodigoPaisURL
        });


        this.fnPaisListar();
    }

    fnPaisListar = () => {
        var url = `${API_URL}Comunes?TIPOCONSULTA=EjecutarPais`;
        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    Paises: data.vResult
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });
    }

    fnChangePais(e) {
        this.setState({
            Pais: e.target.value
        });
    }

    fnChangeTipoPartida(e) {
        this.setState({
            TipoPartida: e.target.value
        });
    }

    fnChangeAnio1(e) {
        this.setState({
            AnioInicial: e.target.value
        });
        this.props.fnChangeAnioInicio(e);
    }

    fnChangeAnio2(e) {
        this.setState({
            AnioFinal: e.target.value
        });
        this.props.fnChangeAnioFin(e)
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
                            <label className="col-sm-3 col-form-label"><span className="label-red">AÑO INICIAL:</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_anioinicio" id="FIL_anioInicio" value={this.props.paramsUrl.filtro_anioinicio} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {this.state.anios1.map(anio => <option key={anio.VALOR} value={anio.VALOR}>{anio.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">AÑO FINAL:</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_aniofin" id="FIL_anioFin" value={this.props.paramsUrl.filtro_aniofin} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {this.state.anios2.map(anio => <option key={anio.VALOR} value={anio.VALOR}>{anio.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>


                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">MES INICIAL:</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_mesInicio" id="FIL_mesInicio" value={this.props.paramsUrl.filtro_mesinicio} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {this.state.meses1.map(mes1 => <option key={mes1.VALOR} value={mes1.VALOR}>{mes1.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>



                </div>



                <div className="row">

                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">MES FINAL:</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_mesFin" id="FIL_mesFin" value={this.props.paramsUrl.filtro_mesfin} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {this.state.meses2.map(mes2 => <option key={mes2.VALOR} value={mes2.VALOR}>{mes2.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">MERCADO:</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_Pais" id="FIL_Pais" value={this.props.paramsUrl.filtro_pais} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    <option value="" defaultValue>Seleccione un país</option>
                                    {this.state.Paises.map(paises => <option key={paises.VALOR} value={paises.VALOR} >{paises.TEXTO}</option>)}
                                </select>
                            </div>

                        </div>
                    </div>
                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">TIPO DE PARTIDA:</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_tipoPartida" id="FIL_tipoPartida" value={this.props.paramsUrl.filtro_tipo_partida} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {this.state.tipoPartidas.map(tipoPart => <option key={tipoPart.VALOR} value={tipoPart.VALOR}>{tipoPart.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                </div>
                {/* <div className="row">
                    <FiltroUbigeo paramsUrl={this.props.paramsUrl} fnChangeControl={this.props.fnChangeControl} />

                </div> */}

            </React.Fragment>

        )
    }
}