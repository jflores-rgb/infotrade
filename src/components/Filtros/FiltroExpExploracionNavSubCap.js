import React, { Component } from 'react';
import axios from 'axios';
import { API_URL, MESES, PERIODO } from '../../Constantes';
import Autocomplete from 'react-autocomplete';
import { MoviesData, renderDataValue } from '../../DataAutocomplete';
import FiltroUbigeoFiscal from '../Filtros/FiltroUbigeoFiscal';

export default class FiltroExpExploracionNavSubCap extends React.Component {

    constructor() {
        super();
        this.state = {
            anios: []
            , meses: []
            , periodo: []
            , Pais: []
            , Bloque: []
            , Continente: []
            , departamento: []
            , option: 'Pais'
            , place: 'Ingrese Pais'
            , DataValue: ''
            , valoresURL: [{
                CodigoPaisURL: ""
                , CapituloURL: ""
                , AnioURL: ""
                , MesInicialURL: ""
                , MesFinURL: ""
            }]
        }
    }


    componentDidMount() {
        const url = `${API_URL}Comunes?TIPOCONSULTA=EjecutarCargaAnios`;
        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    anios: data.vResult
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });

        this.fnPaisListar();

        this.fnDepartamentoListar();
        const VALORES_URL = [
            {
                pCodigoPais: this.props.ValoresURL.CodigoPaisURL
                , pCapitulo: this.props.ValoresURL.CapituloURL
                , pAnio: this.props.ValoresURL.AnioURL
                , pMesInicial: this.props.ValoresURL.MesInicialURL
                , pMesFin: this.props.ValoresURL.MesFinURL
            }];

        this.setState({
            meses: MESES,
            periodo: PERIODO,
            valoresURL: VALORES_URL
        });
    }


    fnPaisListar = () => {
        var url = `${API_URL}Comunes?TIPOCONSULTA=EjecutarPais`;
        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    Pais: data.vResult
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });
    }


    fnChangeControl(e) {
        const VALORES_URL = [
            {
                pCodigoPais: (e.target.id == "REG_Pais" ? e.target.value : this.state.valoresURL[0].pCodigoPais)
                , pAnio: (e.target.id == "FPB_anioinicio" ? e.target.value : this.state.valoresURL[0].pAnio)
                , pMesInicial: (e.target.id == "FPB_mesinicio" ? e.target.value : this.state.valoresURL[0].pMesInicial)
                , pMesFin: (e.target.id == "FPB_mesfin" ? e.target.value : this.state.valoresURL[0].pMesFin)
            }
        ];
        this.setState({
            valoresURL: VALORES_URL
        });
    }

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
                            <label className="col-sm-3 col-form-label"><span className="label-red">PAIS:</span></label>
                            <div className="col-sm-9">
                                <select name="REG_Pais" id="REG_Pais" className="custom-select" value={this.props.paramsUrl.filtro_pais} onChange={(e) => this.props.fnChangeControl(e)} >
                                    <option value="00">Seleccione un Pais</option>
                                    {this.state.Pais.map(paises => <option key={paises.VALOR} value={paises.VALOR} >{paises.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">AÑO:</span></label>
                            <div className="col-sm-9">
                                <select name="FPB_anioinicio" id="FPB_anioinicio" className="custom-select" value={this.props.paramsUrl.filtro_anio} onChange={(e) => this.props.fnChangeControl(e)} >
                                    {this.state.anios.map(anio => <option key={anio.VALOR} value={anio.VALOR}>{anio.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">INICIO:</span></label>
                            <div className="col-sm-9">
                                <select name="FPB_mesinicio" id="FPB_mesinicio" className="custom-select" value={this.props.paramsUrl.filtro_mesinicio} onChange={(e) => this.props.fnChangeControl(e)}>
                                    {this.state.meses.map(mes => <option key={mes.VALOR} value={mes.VALOR}>{mes.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">FIN:&nbsp;&nbsp;</span></label>
                            <div className="col-sm-9">
                                <select name="FPB_mesfin" id="FPB_mesfin" className="custom-select" value={this.props.paramsUrl.filtro_mesfin} onChange={(e) => this.props.fnChangeControl(e)} >
                                    {this.state.meses.map(mes => <option key={mes.VALOR} value={mes.VALOR}>{mes.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">UBIGEO FISCAL</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_valorDEP" id="FIL_valorDEP" value={this.props.paramsUrl.filtro_ubigeo} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {departamento.map(item => <option key={item.CODIGO_DEPARTAMENTO} value={item.CODIGO_DEPARTAMENTO}>{item.DEPARTAMENTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div> */}

                </div>
            </React.Fragment>
        )
    }
}