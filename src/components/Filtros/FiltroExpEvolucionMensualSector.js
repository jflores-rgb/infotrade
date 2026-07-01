import React, { Component } from 'react';
import axios from 'axios';
import { API_URL, MESES, SECTOR, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_ANIO, NBTN1ESTILOS, NBTN2ESTILOS } from '../../Constantes';
import Modal from 'react-awesome-modal';

export default class FiltroExpEvolucionMensualSector extends React.Component {


    constructor(props) {
        super(props);
        this.state = {
              anios1: []
            , anios2: []
            , meses1: []
            , meses2: []
            , Empresa: []
            , sector: []
            , NroDocEmpresa: ""
            , RazonSocialEmpresa: ""
            , Pais: "US"
            , AnioInicial: "1994"
            , AnioFinal: "2020"
            , MesInicial: "01"
            , MesFinal: "03"
            , visibleModalEmpresa: false
            , valoresURL: [{
                CodigoSectorURL: ""  
               ,SectorURL: "" 
               ,AnioInicialURL: ""
               ,AnioFinalURL: ""   
           }]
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

            const VALORES_URL = [
                {
                      pCodigoSector: this.props.ValoresURL.CodigoSectorURL
                    , pAnioInicial: this.props.ValoresURL.AnioInicialURL
                    , pAnioFinal: this.props.ValoresURL.AnioFinalURL
                }];

        this.setState({
              meses1: MESES
            , meses2: MESES
            , sector: SECTOR
            , valoresURL: VALORES_URL
        });
    }

    fnChangeControl(e) {
        const VALORES_URL = [
            {
                  pCodigoSector: (e.target.id == "FIL_sector" ? e.target.value : this.state.valoresURL[0].pCodigoSector)            
                , pAnioInicial: (e.target.id == "FIL_anioinicio" ? e.target.value : this.state.valoresURL[0].pAnioInicial)
                , pAnioFinal: (e.target.id == "FIL_aniofin" ? e.target.value : this.state.valoresURL[0].pAnioFinal)              
            }
        ];
        this.setState({
            valoresURL: VALORES_URL
        });
    }

    fnChangeSector(e) {
        this.setState({
            codigoSector: e.target.value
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


    render() {

        return (
            <React.Fragment>
                               

                <div className="row">
                    <div className="col-sm-12">
                        <div className="form-group mt-2">
                            <div className="form-row">
   
                            <div>
                            <label className="col-sm-15 col-form-label"><span className="label-red">AÑO INICIAL:</span></label>
                            </div>

                            <div className="col-sm-1">
                                {/* <select name="FIL_anioinicio" style={{ width:'90px' }} id="FIL_anioinicio" value={this.state.AnioInicial} onChange={this.fnChangeAnio1.bind(this)} className="custom-select" > */}
                                
                                <select name="FIL_anioinicio" style={{ width:'90px' }} id="FIL_anioinicio" value={this.state.valoresURL[0].pAnioInicial} onChange={this.fnChangeControl.bind(this)} className="custom-select" >
                                
                                {/* <select name="FIL_anioinicio" id="FIL_anioinicio" value={this.state.valoresURL[0].pAnio} onChange={this.fnChangeControl.bind(this)} className="custom-select" >
                                    */}
                                    {this.state.anios1.map(anio => <option key={anio.VALOR} value={anio.VALOR}>{anio.TEXTO}</option>)}
                                </select>
                            </div>

                                <div className="col-sm-0">
                                </div>
                                <div className="col-sm-0">
                                </div>
                                <div className="col-sm-0">
                                </div>

                            <div>
                            <label className="col-sm-15 col-form-label"><span className="label-red">AÑO FINAL:</span></label>
                            </div>

                            <div className="col-sm-1">
                                {/* <select name="FIL_aniofin" style={{ width:'90px' }} id="FIL_aniofin" value={this.state.AnioFinal} onChange={this.fnChangeAnio2.bind(this)} className="custom-select" >
                                  */}
                                 
                                <select name="FIL_aniofin" style={{ width:'90px' }} id="FIL_aniofin" value={this.state.valoresURL[0].pAnioFinal} onChange={this.fnChangeControl.bind(this)} className="custom-select" >
                                
                                {/* <select name="FIL_anioinicio" id="FIL_anioinicio" value={this.state.valoresURL[0].pAnio} onChange={this.fnChangeControl.bind(this)} className="custom-select" >
                                    */}
                                 
                                    {this.state.anios2.map(anio => <option key={anio.VALOR} value={anio.VALOR}>{anio.TEXTO}</option>)}
                                </select>
                            </div>

                            <div className="col-sm-0">
                            </div>
                            <div className="col-sm-0">
                            </div>
                            <div className="col-sm-0">
                            </div>

                            <div>
                            <label className="col-sm-15 col-form-label"><span className="label-red">SECTOR:</span></label>
                            </div>
                            <div className="col-sm-2">
                                {/* <select name="FIL_sector" id="FIL_sector" style={{width:'210px'}} value={this.state.codigoSector} onChange={this.fnChangeSector.bind(this)} className="custom-select" > */}
                                   
                                <select name="FIL_sector" id="FIL_sector" style={{width:'210px'}} value={this.state.valoresURL[0].pCodigoSector} onChange={this.fnChangeControl.bind(this)} className="custom-select" >
                                   
                                {/* <select name="FIL_anioinicio" id="FIL_anioinicio" value={this.state.valoresURL[0].pAnio} onChange={this.fnChangeControl.bind(this)} className="custom-select" >
                                    */}
                                   
                                    {this.state.sector.map(sector => <option key={sector.VALOR} value={sector.VALOR} >{sector.TEXTO}</option>)}
                                </select>
                            </div>              
                      
                            </div>
                        </div>
                    </div>
                </div>

       


            </React.Fragment>

        )
    }
}