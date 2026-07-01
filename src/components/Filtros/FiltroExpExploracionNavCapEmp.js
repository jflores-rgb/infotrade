import React, { Component } from 'react';
import axios from 'axios';
import { API_URL, MESES, PERIODO } from '../../Constantes';
import Autocomplete from  'react-autocomplete';
import { MoviesData, renderDataValue } from '../../DataAutocomplete';

    export default class FiltroExportacionNavCap extends React.Component {
    
        constructor() {
            super();
            this.state = {
                anios: []
                , meses: []
                , periodo: []
                , Pais: []
                , DataValue: ''
                , valoresURL: [{
                    CodigoPaisURL: "" 
                   ,CapituloURL: "" 
                   ,AnioURL: ""     
                   ,MesInicialURL: ""   
                   ,MesFinURL:""               
               }]
            }
        }
    

        fnSelectEvent = (e) => {  

       var sValue = e.DataValue;
       document.getElementById("FEP_DataValue").value = sValue;
      this.setState({DataValue: sValue});
              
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
            try {
                this.props.fnChangeAnioInicio((e.target.id == "FPB_anioinicio" ? e.target.value : this.state.valoresURL[0].pAnio));
            } catch (error) {}  
        }

       
    
        render() {
    
            return (
    
                <React.Fragment>
                            
                <div className="row">
                    <div className="col-sm-12">
                        <div className="form-group mt-2">
                            <div className="form-row">


                        <div className="col-md-3">
                            <div className="row">
                                <div className="col-sm-12">
                                    <div className="form-group row">
                                        <label className="col-sm-3 col-form-label"><span className="label-red">PAIS:</span></label>
                                        <div className="col-sm-8">
                                            <select name="REG_Pais" id="REG_Pais" value={this.state.valoresURL[0].pCodigoPais} onChange={this.fnChangeControl.bind(this)} className="custom-select" >
                                                        <option value="00">Seleccione un Pais</option>
                                                        {this.state.Pais.map(paises => <option key={paises.VALOR} value={paises.VALOR} >{paises.TEXTO}</option>)}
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
                                        <label className="col-sm-3 col-form-label"><span className="label-red">AÑO:</span></label>
                                        <div className="col-sm-9">
                                            <select name="FPB_anioinicio" id="FPB_anioinicio" value={this.state.valoresURL[0].pAnio} onChange={this.fnChangeControl.bind(this)} className="custom-select" >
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
                                        <label className="col-sm-3 col-form-label"><span className="label-red">INICIO:</span></label>
                                        <div className="col-sm-9">
                                            <select name="FPB_mesinicio" id="FPB_mesinicio" value={this.state.valoresURL[0].pMesInicial} onChange={this.fnChangeControl.bind(this)} className="custom-select">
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
                                        <label className="col-sm-3 col-form-label"><span className="label-red">FIN:&nbsp;&nbsp;</span></label>
                                        <div className="col-sm-9">
                                            <select name="FPB_mesfin" id="FPB_mesfin" value={this.state.valoresURL[0].pMesFin} onChange={this.fnChangeControl.bind(this)} className="custom-select" >
                                                {this.state.meses.map(mes => <option key={mes.VALOR} value={mes.VALOR}>{mes.TEXTO}</option>)}
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
            
            
                            </div>
                        </div>
                    </div>
                </div>



                {/* <div className="row">
                <div className="autocomplete-wrapper">
        <Autocomplete 
          value={this.state.val}
          items={MoviesData()}
          floatingLabelText="Search"
          placeholder="Search"
          getItemValue={item => item.title}
          shouldItemRender={renderMovieTitle}
          renderMenu={item => (
            <div className="dropdown">
              {item}
            </div>
          )}
          renderItem={(item, isHighlighted) =>
            <div     className={`item ${isHighlighted ? 'selected-item' : ''}`}>
              {item.title}
            </div>
          }
        onChange={(event, val) => this.setState({ val })} onSelect={val => this.setState({ val })} />

      </div>
                </div> */}



<br></br>



  


                </React.Fragment>
            )
        }
    }