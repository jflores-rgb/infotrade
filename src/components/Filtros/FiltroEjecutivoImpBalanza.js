import React, { Component } from 'react';
import axios from 'axios';
import { API_URL, MESES, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_ANIO, NADM1ESTILOS } from '../../Constantes';

export default class FiltroEjecutivoImpBalanza extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
              anios1: []
            , anios2: []
            , meses1: []
            , meses2: []
            , Paises: []
            , Pais: "00"
            , AnioInicial: "2020"
            , MesInicial: "01"
            , MesFinal: "01"
            , option: 'Partida' 
        }

        
    }

    componentDidMount() {
        const url = `${API_URL}Comunes?TIPOCONSULTA=EjecutarCargaAnios`;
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


    fnChangeAnio1(e) {
        this.setState({
            AnioInicial: e.target.value
        });
    }

    fnChangeAnio2(e) {
        this.setState({
            AnioFinal: e.target.value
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

    fnChangePais(e) {
        this.setState({
            Pais: e.target.value
        });
    }

    fnCambiarOpcion = (e) => {  
        this.setState({  
            option: e.target.value 
        })  
        this.setState({DataValue: ""});

        if(e.target.value == "Empresa")
        {

        }
 

        if(e.target.value == "Pais")
        {
           
        }

        if(e.target.value == "Partida")
        {
        
        }
    }  

    render() {

        return (
            <React.Fragment>

                <div className="row">
                    <div className="col-sm-12">
                        <div className="form-group mt-2">
                            <div className="form-row">

                            <div>
                            <label className="col-sm-15 col-form-label"><span className="label-red">AÑO :</span></label>
                            </div>

                            <div className="col-sm-2">
                                <select name="FIL_anioinicio" id="FIL_anioinicio" value={this.state.AnioInicial} onChange={this.fnChangeAnio1.bind(this)} className="custom-select" >
                                    {this.state.anios1.map(anio => <option key={anio.VALOR} value={anio.VALOR}>{anio.TEXTO}</option>)}
                                </select>
                            </div>

                                <div className="col-sm-0">
                                </div>
                                <div className="col-sm-0">
                                </div>
                                <div className="col-sm-0">
                                </div>
                                <div className="col-sm-0">
                                </div>

                            {/* <div>
                            <label className="col-sm-15 col-form-label"><span className="label-red">AÑO 2</span></label>
                            </div> */}

                            {/* <div className="col-sm-1">
                                <select name="FIL_aniofin" id="FIL_aniofin" value={this.state.AnioFinal} onChange={this.fnChangeAnio2.bind(this)} className="custom-select" >
                                    {this.state.anios2.map(anio => <option key={anio.VALOR} value={anio.VALOR}>{anio.TEXTO}</option>)}
                                </select>
                            </div> */}

                            <div className="col-sm-0">
                            </div>
                            <div className="col-sm-0">
                            </div>
                            <div className="col-sm-0">
                            </div>
                            <div className="col-sm-0">
                            </div>

                            <div>
                            <label className="col-sm-15 col-form-label"><span className="label-red">MES INICIO :</span></label>
                            </div>
                            <div className="col-sm-2">
                                <select name="FIL_mesinicio" id="FIL_mesinicio" value={this.state.MesInicial} onChange={this.fnChangeMes1.bind(this)} className="custom-select" >
                                    {this.state.meses1.map(mes => <option key={mes.VALOR} value={mes.VALOR} >{mes.TEXTO}</option>)}
                                </select>
                            </div>

                            <div className="col-sm-0">
                            </div>
                            <div className="col-sm-0">
                            </div>
                            <div className="col-sm-0">
                            </div>
                            <div className="col-sm-0">
                            </div>

                            <div>
                            <label className="col-sm-15 col-form-label"><span className="label-red">MES FIN :</span></label>
                            </div>
                            <div className="col-sm-2">
                                <select name="FIL_mesfin" id="FIL_mesfin" value={this.state.MesFinal} onChange={this.fnChangeMes2.bind(this)} className="custom-select" >
                                    {this.state.meses2.map(mes => <option key={mes.VALOR} value={mes.VALOR} >{mes.TEXTO}</option>)}
                                </select>
                            </div>

                            </div>
                        </div>
                    </div>
                </div>

                
                <div className="row">
                        <div className="col-md-4">
                            <div className="row">
                                <div className="col-sm-12">
                                    <div className="form-group row">
                                        <label className="col-sm-4 col-form-label"><span className="label-red">PAIS :</span></label>
                                        <div className="col-sm-8">
                                            <select name="FIL_Pais" id="FIL_Pais" className="custom-select" value={this.state.Pais} onChange={this.fnChangePais.bind(this)} >
                                                       <option value="" defaultValue>Todos los paises</option> 
                                                       {this.state.Paises.map(paises => <option key={paises.VALOR} value={paises.VALOR} >{paises.TEXTO}</option>)}
                                            </select>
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