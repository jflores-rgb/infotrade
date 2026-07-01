import React, { Component } from 'react';
import axios from 'axios';
import { API_URL, MESES } from '../../Constantes';

export default class FiltroExportacionDetEmpExpPorEmp extends React.Component {

    constructor() {
        super();
        this.state = {
            anios: []
            , meses: []
            , valoresURL: [{
                RucURL: ""
                , RazonSocialURL: ""
                , AnioURL: ""
                , MesInicialURL: ""
                , MesFinalURL: ""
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

        // const VALORES_URL = [
        //     {
        //           pRuc: this.props.ValoresURL.RucURL
        //         , pRazonSocial: this.props.ValoresURL.RazonSocialURL
        //         , pAnio: this.props.ValoresURL.AnioURL
        //         , pMesInicial: this.props.ValoresURL.MesInicialURL
        //         , pMesFin: this.props.ValoresURL.MesFinalURL
        //     }];

        this.setState({
            meses: MESES
            // , valoresURL: VALORES_URL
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
                                    <label className="col-sm-3 col-form-label"><span className="label-red">AÑO:</span></label>
                                    <div className="col-sm-9">
                                        <select name="FPB_anioinicio" id="FPB_anioinicio" value={this.props.paramsUrl.filtro_anio} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select"  >
                                            {this.state.anios.map(anio => <option key={anio.INDICE} value={anio.VALOR}>{anio.TEXTO}</option>)}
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
                                    <label className="col-sm-3 col-form-label"><span className="label-red">INICIO:</span></label>
                                    <div className="col-sm-9">
                                        <select name="FPB_mesinicio" id="FPB_mesinicio" value={this.props.paramsUrl.filtro_mesinicio} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select">
                                            {this.state.meses.map(mesi => <option key={mesi.INDICE} value={mesi.VALOR}>{mesi.TEXTO}</option>)}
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
                                    <label className="col-sm-3 col-form-label"><span className="label-red">FIN:&nbsp;&nbsp;</span></label>
                                    <div className="col-sm-9">
                                        <select name="FPB_mesfin" id="FPB_mesfin" value={this.props.paramsUrl.filtro_mesfin} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                            {this.state.meses.map(mesf => <option key={mesf.INDICE} value={mesf.VALOR}>{mesf.TEXTO}</option>)}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* <div className="col-md-3">
                            <div className="row">
                                <div className="col-sm-12">
                                    <div className="form-group row">
                                        <label className="col-sm-6 col-form-label"><span className="label-red">ORDENADOR POR</span></label>
                                        <input defaultValue="1" id="FPB_paginacion" />
                                        <div className="col-sm-5">
                                        <select name="FPB_orden" id="FPB_orden" className="custom-select" >
                                         <option value="ValorFOB" >Valor FOB</option>
                                            <option value="Pais" >País</option>
                                    </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div> */}

                </div>

                {/* <div className="row">
                    <div className="col-sm-12">
                        <div className="form-group mt-2">
                       
                      
                            <div className="form-row">
                          
                                <label className="col-sm-2 col-form-label"><span className="label-red">ORDENADO POR</span></label>
                                <div className="col-sm-1">
                                    <select name="FPB_condicion1" id="FPB_condicion1" className="custom-select" >
                                    <option value="ValorFOB" >Valor FOB</option>
                                            <option value="Pais" >País</option>
                                    </select>
                                </div>
                          
                             
                            </div>

                        </div>
                    </div>
                </div> */}


                {/* 
                    <div className="row">
                        <div className="col-sm-12">
                        <div className="form-group form-row">
                        
                              
    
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
                    </div> */}


            </React.Fragment>
        )
    }
}