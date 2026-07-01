import React, { Component } from 'react';
import axios from 'axios';
import { API_URL, MESES, CONDICIONES } from '../../Constantes';

export default class Filtropartidasbolsa1anioxPartida extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            anios: []
            , meses: []
            , condiciones: []
            , valoresURL: [{
                pPartida: ""
                , pAnioInicial: ""
                , pMesInicial: ""
                , pMesFinal: ""
                , pProducto0: ""
                , pCondicion1: ""
                , pProducto1: ""
                , pCondicion2: ""
                , pProducto2: ""
                , pPlabraexacta: false
                , pCondicionpartida: "I"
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

        const VALORES_URL = [
            {
                pPartida: this.props.ValoresURL.partidaURL
                , pMesInicial: this.props.ValoresURL.mesinicioURL
                , pMesFinal: this.props.ValoresURL.mesfinURL
                , pAnioInicial: this.props.ValoresURL.anioinicioURL
                , pProducto0: this.props.ValoresURL.producto0
                , pCondicion1: this.props.ValoresURL.condicion1
                , pProducto1: this.props.ValoresURL.producto1
                , pCondicion2: this.props.ValoresURL.condicion2
                , pProducto2: this.props.ValoresURL.producto2
                , pPlabraexacta: (this.props.ValoresURL.palabraexacta == "N" ? false : true)
                , pCondicionpartida: "I"
            }
        ];
 
        this.setState({
            meses: MESES
            , valoresURL: VALORES_URL
            , condiciones: CONDICIONES
        });

    }

    fnChangeControl(e) {
        const VALORES_URL = [
        { 
            pAnioInicial: (e.target.id == "FPB_anioinicio"?e.target.value : this.state.valoresURL[0].pAnioInicial)
            , pMesInicial: (e.target.id == "FPB_mesinicio"?e.target.value : this.state.valoresURL[0].pMesInicial)
            , pMesFinal: (e.target.id == "FPB_mesfin"?e.target.value : this.state.valoresURL[0].pMesFinal)
            , pCondicion1: (e.target.id == "FPB_condicion1"?e.target.value : this.state.valoresURL[0].pCondicion1)
            , pCondicion2: (e.target.id == "FPB_condicion2"?e.target.value : this.state.valoresURL[0].pCondicion2)
            , pPartida: this.state.valoresURL[0].pPartida
            , pProducto0: this.state.valoresURL[0].pProducto0
            , pProducto1: this.state.valoresURL[0].pProducto1
            , pProducto2: this.state.valoresURL[0].pProducto2
            , pPlabraexacta: (e.target.id == "FPB_palabraexacta" ? e.target.checked : this.state.valoresURL[0].pPlabraexacta)
            , pCondicionpartida: this.state.valoresURL[0].pCondicionpartida
        }
        ];
        this.setState({
             valoresURL: VALORES_URL 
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
                                        <select name="FPB_anioinicio" id="FPB_anioinicio" value={this.state.valoresURL[0].pAnioInicial} onChange={this.fnChangeControl.bind(this)} className="custom-select"  >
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
                                        <select name="FPB_mesinicio" id="FPB_mesinicio" className="custom-select" value={this.state.valoresURL[0].pMesInicial} onChange={this.fnChangeControl.bind(this)} >
                                            {this.state.meses.map(mes => <option key={mes.VALOR} value={mes.VALOR} >{mes.TEXTO}</option>)}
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
                                        <select name="FPB_mesfin" id="FPB_mesfin" value={this.state.valoresURL[0].pMesFinal} className="custom-select" onChange={this.fnChangeControl.bind(this)} >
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
                            <label htmlFor="formGroupExampleInput2"><span className="label-red">Descripción de productos</span></label>
                            <div className="form-row">
                                <div className="col-sm-4">
                                    <input defaultValue={this.state.valoresURL[0].pProducto0} className="form-control" id="FPB_descripcionproducto0" placeholder="producto 1" />
                                </div>
                                <div className="col-sm-2">
                                    <select name="FPB_condicion1" id="FPB_condicion1" className="custom-select" value={this.state.valoresURL[0].pCondicion1} onChange={this.fnChangeControl.bind(this)} >
                                        {this.state.condiciones.map(mes => <option key={mes.VALOR} value={mes.VALOR}>{mes.TEXTO}</option>)}
                                    </select>
                                </div>
                                <div className="col-sm-4">
                                    <input id="FPB_descripcionproducto1" className="form-control" defaultValue={this.state.valoresURL[0].pProducto1} placeholder="producto 2" />
                                </div>
                                <div className="col-sm-2">
                                    <select name="FPB_condicion2" id="FPB_condicion2" className="custom-select" value={this.state.valoresURL[0].pCondicion2} onChange={this.fnChangeControl.bind(this)} >
                                        {this.state.condiciones.map(mes => <option key={mes.VALOR} value={mes.VALOR}>{mes.TEXTO}</option>)}
                                    </select>
                                </div>
                            </div>
                            <div className="form-row">
                                <div className="col-sm-4">
                                    <input id="FPB_descripcionproducto2" className="form-control" defaultValue={this.state.valoresURL[0].pProducto2} placeholder="producto 3" />
                                    <input id="FPB_partida" defaultValue={this.state.valoresURL[0].pPartida} type="text" className="oculto" />
                                    <input type="hidden" defaultValue="1" id="FPB_paginacion" />
                                </div>

                                <div className="col-sm-2">
                                    <div className="custom-control custom-checkbox">
                                        <input name="FPB_palabraexacta" id="FPB_palabraexacta" className="custom-control-input" type="checkbox" checked={this.state.valoresURL[0].pPlabraexacta} onChange={this.fnChangeControl.bind(this)} />
                                        <label className="custom-control-label" htmlFor="FPB_palabraexacta">Palabra exacta</label>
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