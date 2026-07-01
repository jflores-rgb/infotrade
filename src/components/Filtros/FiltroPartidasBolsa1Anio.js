import React, { Component } from 'react';
import axios from 'axios';
import { API_URL, MESES } from '../../Constantes';

export default class Filtropartidasbolsa1anio extends React.Component {

    constructor() {
        super();
        this.state = {
            anios: []
            , meses: []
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

        this.setState({
            meses: MESES
        });
    }

    render() {

        return (

            <React.Fragment>


                <div className="row">
                    <div className="col-md-3">
                        <div className="row">
                            <div className="col-sm-9">
                                <div className="form-group row">
                                    <label className="col-sm-3 col-form-label"><span className="label-red">Año:</span></label>
                                    <div className="col-sm-9">
                                        <select name="FPB_anioinicio" id="FPB_anioinicio" className="custom-select" >
                                            {this.state.anios.map(anio => <option key={anio.VALOR} value={anio.VALOR}>{anio.TEXTO}</option>)}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="row">
                            <div className="col-sm-9">
                                <div className="form-group row">
                                    <label className="col-sm-3 col-form-label"><span className="label-red">Inicio:</span></label>
                                    <div className="col-sm-9">
                                        <select name="FPB_mesinicio" id="FPB_mesinicio" className="custom-select">
                                            {this.state.meses.map(mes => <option key={mes.VALOR} value={mes.VALOR}>{mes.TEXTO}</option>)}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-md-3">
                        <div className="row">
                            <div className="col-sm-9">
                                <div className="form-group row">
                                    <label className="col-sm-3 col-form-label"><span className="label-red">Fin&nbsp;&nbsp;</span></label>
                                    <div className="col-sm-9">
                                        <select name="FPB_mesfin" id="FPB_mesfin" className="custom-select" >
                                            {this.state.meses.map(mes => <option key={mes.VALOR} value={mes.VALOR}>{mes.TEXTO}</option>)}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="row">
                    <div className="col-sm-12">
                        <div className="form-group mt-2">
                            {/* <label htmlFor="formGroupExampleInput2"><span className="label-red">Descripción de productos</span></label> */}
                            <label htmlFor="formGroupExampleInput2"><span style={{'fontSize': '15px'}}> Descripción de productos </span></label>
                            <div className="form-row">
                                <div className="col-sm-4">
                                    <input name="FPB_descripcionproducto0" className="form-control" id="FPB_descripcionproducto0" placeholder="producto 1" />
                                </div>
                                <div className="col-sm-2">
                                    <select name="FPB_condicion1" id="FPB_condicion1" className="custom-select" >
                                        <option value="OR" >OR</option>
                                        <option value="AND" >AND</option>
                                    </select>
                                </div>
                                <div className="col-sm-4">
                                    <input name="FPB_descripcionproducto1" className="form-control" id="FPB_descripcionproducto1" placeholder="producto 2" />
                                </div>
                                <div className="col-sm-2">
                                    <select name="FPB_condicion2" id="FPB_condicion2" className="custom-select" >
                                        <option value="OR" >OR</option>
                                        <option value="AND" >AND</option>
                                    </select>
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="col-sm-4">
                                <input name="FPB_descripcionproducto2" className="form-control" id="FPB_descripcionproducto2" placeholder="producto 3" />
                                </div>
                                <div className="col-sm-2">
                                <select name="FPB_condicion3" id="FPB_condicion3" className="custom-select" >
                                    <option value="OR" >OR</option>
                                    <option value="AND" >AND</option>
                                </select>
                                </div>
                                <div className="col-sm-4">
                                <input name="FPB_descripcionproducto3" className="form-control" id="FPB_descripcionproducto3" placeholder="producto 4" />
                                </div>
                                <div className="col-sm-2">
                                <div className="custom-control custom-checkbox">
                                <input name="FPB_palabraexacta" id="FPB_palabraexacta" type="checkbox" className="custom-control-input" />
                                <label className="custom-control-label" htmlFor="FPB_palabraexacta">Palabra exacta</label>
                        </div>
                                
                                </div> 
                            </div>
                        </div>
                    </div>
                </div>
 
                <div className="row">
                    <div className="col-sm-12">
                    <div className="form-group form-row">
                            {/* <label className="col-sm-1 col-form-label"><span className="label-red">Partidas</span></label> */}
                            <label className="col-sm-1 col-form-label">Partidas</label>
                            <div className="col-sm-6">
                                <input name="FPB_partidas" id="FPB_partidas" className="form-control" placeholder="ingrese las partidas separadas por comas" />
                            </div>

                            <div className="col-sm-2">
                      <div className="form-group">
                        <div className="custom-control custom-checkbox">
                        <input type="radio" value="I" name="FPB_partidasincluir" id="FPB_partidasincluir" className="custom-control-input" defaultChecked />
                                    <label className="custom-control-label" htmlFor="FPB_partidasincluir">Incluir partidas</label>
                        </div>
                      </div>
                    </div>

                    <div className="col-sm-3">
                      <div className="form-group">
                        <div className="custom-control custom-checkbox">
                        <input type="radio" value="N" name="FPB_partidasincluir" id="FPB_partidasNOincluir" className="custom-control-input"/>
                                <label className="custom-control-label" htmlFor="FPB_partidasNOincluir">No Incluir partidas</label>

                                <input defaultValue="1" id="FPB_paginacion" />
                        </div>
                      </div>
                    </div>
 
                        </div>
                    </div>
                </div>
 
            </React.Fragment>
        )
    }
}