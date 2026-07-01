import React, { Component } from 'react';
import axios from 'axios';
import { API_URL, MESES, SECTOR, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_ANIO, NBTN1ESTILOS, NBTN2ESTILOS } from '../../Constantes';
import Modal from 'react-awesome-modal';

export default class FiltroExpEvolucionSectorCustom extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            anios1: []
            , anios2: []
            , meses1: []
            , meses2: []
            , Empresa: []
            , sector: []
            , departamento: []
            , NroDocEmpresa: ""
            , RazonSocialEmpresa: ""
            , Pais: "US"
            , AnioInicial: "1994"
            , AnioFinal: "2020"
            , MesInicial: "01"
            , MesFinal: "03"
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
        });

        this.fnDepartamentoListar();
    }

    // fnChangeSector(e) {
    //     this.setState({
    //         codigoSector: e.target.value
    //     });
    // }

    // fnChangeAnio1(e) {
    //     this.setState({
    //         AnioInicial: e.target.value
    //     });
    //     // this.props.fnChangeAnioInicio(e);
    // }

    // fnChangeAnio2(e) {
    //     this.setState({
    //         AnioFinal: e.target.value
    //     });
    //     // this.props.fnChangeAnioFin(e);
    // }

    fnDepartamentoListar = () => {
        var url = `${API_URL}Comunes?TIPOCONSULTA=EjecutarDepartamento`;
        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    departamento: [{ CODIGO_DEPARTAMENTO: "00", DEPARTAMENTO: "TODOS LOS DEPARTAMENTOS" }, ...data.vResult]
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });
    }

    render() {
        const { departamento } = this.state;

        return (
            <React.Fragment>


                <div className="row">

                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">AÑO INICIAL:</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_anioinicio" id="FIL_anioinicio" value={this.props.paramsUrl.filtro_anioinicio} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {this.state.anios1.map(anio => <option key={anio.VALOR} value={anio.VALOR}>{anio.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">AÑO FINAL:</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_aniofin" id="FIL_aniofin" value={this.props.paramsUrl.filtro_aniofin} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {this.state.anios2.map(anio => <option key={anio.VALOR} value={anio.VALOR}>{anio.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">SECTOR:</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_sector" id="FIL_sector" value={this.props.paramsUrl.filtro_sector} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {this.state.sector.map(sector => <option key={sector.VALOR} value={sector.VALOR} >{sector.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">UBIGEO FISCAL:</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_valorDEP" id="FIL_valorDEP" value={this.props.paramsUrl.filtro_ubigeo} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {departamento.map(item => <option key={item.CODIGO_DEPARTAMENTO} value={item.CODIGO_DEPARTAMENTO}>{item.DEPARTAMENTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                </div>




            </React.Fragment>

        )
    }
}