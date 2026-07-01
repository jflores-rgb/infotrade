import React, { Component } from 'react';
import axios from 'axios';
import { API_URL, MESES, PERIODO } from '../../Constantes';
import Autocomplete from 'react-autocomplete';
import { MoviesData, renderDataValue } from '../../DataAutocomplete';
import FiltroUbigeo from '../Filtros/FiltroUbigeo';

export default class FiltroExportacionEmpExpPorEmp extends React.Component {

    constructor() {
        super();
        this.state = {
            anios: []
            , meses: []
            , periodo: []
            , Pais: []
            , Bloque: []
            , Continente: []
            , option: 'Pais'
            , place: 'Ingrese Pais'
            , DataValue: ''
        }
    }


    Changegender = (e) => {
        this.setState({
            option: e.target.value
        })
        this.setState({ DataValue: "" });

        if (e.target.value == "Pais")
            this.setState({ place: "Ingrese Pais" });

        if (e.target.value == "Bloque")
            this.setState({ place: "Ingrese Bloque" });

        if (e.target.value == "Continente")
            this.setState({ place: "Ingrese Continente" });
    }

    evento = (e) => {

        var sss = e.DataValue;
        document.getElementById("FEP_DataValue").value = sss;
        this.setState({ DataValue: sss });

        // this.props.fnChangeControlAutoComplete(sss)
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
        // this.fnContinenteListar();
        // this.fnBloqueListar();

        this.setState({
            meses: MESES,
            periodo: PERIODO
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
        this.fnBloqueListar();
    }

    fnBloqueListar = () => {
        var url = `${API_URL}Comunes?TIPOCONSULTA=EjecutarBloque`;
        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    Bloque: data.vResult
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });
        this.fnContinenteListar();
    }


    fnContinenteListar = () => {
        var url = `${API_URL}Comunes?TIPOCONSULTA=EjecutarContinente`;
        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    Continente: data.vResult
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });
    }




    render() {

        return (

            <React.Fragment>
                <div className="row">
                    <div className="col-sm-4">
                        <div class="form-group form-row">
                            <div className="col-sm-5 custom-control custom-radio col-form-label">
                                <input type="radio" id="FEE_RadioPais" value="Pais" checked={this.props.paramsUrl.filtro_opcion == "Pais"} onChange={(e) => this.props.fnChangeControl(e)} />&nbsp;&nbsp;País&nbsp;&nbsp;
                                <input type="radio" id="FEE_RadioBloque" value="Bloque" checked={this.props.paramsUrl.filtro_opcion == "Bloque"} onChange={(e) => this.props.fnChangeControl(e)} />&nbsp;&nbsp;Bloque&nbsp;&nbsp;
                                <input type="radio" id="FEE_RadioContinente" value="Continente" checked={this.props.paramsUrl.filtro_opcion == "Continente"} onChange={(e) => this.props.fnChangeControl(e)} />&nbsp;&nbsp;Continente

                                <input type="hidden" defaultValue="" id="FEE_Radio" />
                            </div>
                            <div className="col-sm-7">
                                <div className="autocomplete-wrapper w-100">
                                    <Autocomplete
                                        value={this.props.paramsUrl.filtro_opcion_data}
                                        items={(this.props.paramsUrl.filtro_opcion == "Pais") ? this.state.Pais : (this.props.paramsUrl.filtro_opcion == "Bloque") ? this.state.Bloque : this.state.Continente}

                                        placeholder={this.state.place}
                                        getItemValue={item => item.TEXTO}
                                        shouldItemRender={renderDataValue}
                                        renderMenu={item => (
                                            <div className="dropdown">
                                                {item}
                                            </div>
                                        )}
                                        renderItem={(item, isHighlighted) =>
                                            <div key={item.VALOR} className={`item ${isHighlighted ? 'selected-item' : ''}`}>
                                                {item.TEXTO}
                                            </div>
                                        }
                                        onChange={(event, DataValue) => this.props.fnChangeControlAutoComplete({ DataValue })}
                                        onSelect={DataValue => this.props.fnChangeControlAutoComplete({ DataValue })} />
                                </div>

                            </div>
                            <input defaultValue="" id="FEP_DataValue" hidden={true} />
                        </div>
                    </div>

                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-5 col-form-label"><span className="label-red">AÑO:</span></label>
                            <div className="col-sm-7">
                                <select name="FPB_anioinicio" id="FPB_anioinicio" className="custom-select" value={this.props.paramsUrl.filtro_anio} onChange={(e) => this.props.fnChangeControl(e)} >
                                    {this.state.anios.map(anio => <option key={anio.VALOR} value={anio.VALOR}>{anio.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">PERIODO:</span></label>
                            <div className="col-sm-9">
                                <select name="FPB_periodo" id="FPB_periodo" className="custom-select" value={this.props.paramsUrl.filtro_periodo} onChange={(e) => this.props.fnChangeControl(e)} >
                                    {this.state.periodo.map(periodo => <option key={periodo.VALOR} value={periodo.VALOR}>{periodo.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                    {/* <FiltroUbigeo paramsUrl={this.props.paramsUrl} fnChangeControl={this.props.fnChangeControl} /> */}
                </div>
            </React.Fragment>
        )
    }
}