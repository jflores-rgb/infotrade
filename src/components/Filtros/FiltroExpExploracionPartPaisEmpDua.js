import React, { Component } from 'react';
import axios from 'axios';
import { API_URL, MESES, NRO_REGISTROS } from '../../Constantes';

export default class FiltroExpExploracionPartPaisEmpDua extends React.Component {

    constructor() {
        super();
        this.state = {
            anios: []
            , meses: []
            , departamentos: []
            // , nroRegistros: []
            , valoresURL: [{
                CodigoPaisURL: ""
                , PaisURL: ""
                , PartidaURL: ""
                , CodigoUbigeoURL: ""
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

        this.fnConsultarFiltros();

        // const VALORES_URL = [
        //     {
        //           pCodigoPais: this.props.ValoresURL.CodigoPaisURL
        //         , pPais: this.props.ValoresURL.PaisURL
        //         , pPartida: this.props.ValoresURL.PartidaURL
        //         , pCodigoUbigeo: this.props.ValoresURL.CodigoUbigeoURL
        //         , pAnio: this.props.ValoresURL.AnioURL
        //         , pMesInicial: this.props.ValoresURL.MesInicialURL
        //         , pMesFin: this.props.ValoresURL.MesFinalURL
        //     }];

        this.setState({
            meses: MESES
            // , valoresURL: VALORES_URL
            // , nroRegistros: NRO_REGISTROS
        });
    }


    fnConsultarFiltros = () => {

        var url = `${API_URL}Comunes?TIPOCONSULTA=EjecutarDepartamento`;
        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    departamentos: data.vResult
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });


    }






    fnChangeControl(e) {
        const VALORES_URL = [
            {
                pCodigoUbigeo: (e.target.id == "REG_departamento" ? e.target.value : this.state.valoresURL[0].pCodigoUbigeo)
                , pAnio: (e.target.id == "FPB_anioinicio" ? e.target.value : this.state.valoresURL[0].pAnio)
                , pMesInicial: (e.target.id == "FPB_mesinicio" ? e.target.value : this.state.valoresURL[0].pMesInicial)
                , pMesFin: (e.target.id == "FPB_mesfin" ? e.target.value : this.state.valoresURL[0].pMesFin)
                // , pPlabraexacta: (e.target.id == "FPB_palabraexacta" ? e.target.checked : this.state.valoresURL[0].pPlabraexacta)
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
                                    <label className="col-sm-3 col-form-label"><span className="label-red">AÑO:</span></label>
                                    <div className="col-sm-9">
                                        <select name="FPB_anioinicio" id="FPB_anioinicio" value={this.props.paramsUrl.filtro_anio} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select"  >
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
                                        <select name="FPB_mesinicio" id="FPB_mesinicio" value={this.props.paramsUrl.filtro_mesinicio} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select">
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
                                        <select name="FPB_mesfin" id="FPB_mesfin" value={this.props.paramsUrl.filtro_mesfin} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                            {this.state.meses.map(mes => <option key={mes.VALOR} value={mes.VALOR}>{mes.TEXTO}</option>)}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>


                </div>









                <div className="row">


                    {/* <div className="col-md-3">
                            <div className="row">
                                <div className="col-sm-12">
                                    <div className="form-group row">
                                        <label className="col-sm-3 col-form-label"><span className="label-red">UBIGEO</span></label>
                                        <div className="col-sm-8">
                                        <select name="REG_departamento" id="REG_departamento" className="custom-select" value={this.state.valoresURL[0].pCodigoUbigeo} onChange={this.fnChangeControl.bind(this)} required>
                                                        <option value="00">Seleccione una region</option>
                                                        {this.state.departamentos.map(depa => <option key={depa.CODIGO_DEPARTAMENTO} value={depa.CODIGO_DEPARTAMENTO} >{depa.DEPARTAMENTO}</option>)}
                                                    </select>

                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div> */}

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



                    {/* <div className="col-md-3">
                            <div className="row">
                                <div className="col-sm-12">
                                    <div className="form-group row">
                                        <label className="col-sm-7 col-form-label"><span className="label-red">CANT. DE REGISTROS</span></label>
                                        <div className="col-sm-3">
                                        <select name="FPB_periodo" id="FPB_registros" className="custom-select">
                                                {this.state.nroRegistros.map(registros => <option key={registros.VALOR} value={registros.VALOR}>{registros.TEXTO}</option>)}
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div> */}






                    {/*     
                        <div className="col-md-3">
                            <div className="row">
                                <div className="col-sm-9">
                                    <div className="form-group row">
                                        <label className="col-sm-9 col-form-label"><span className="label-red">CANT. DE REGISTROS :&nbsp;&nbsp;</span></label>
                                        <div className="col-sm-4">
                                            <select name="FPB_periodo" id="FPB_registros" className="custom-select">
                                                {this.state.nroRegistros.map(registros => <option key={registros.VALOR} value={registros.VALOR}>{registros.TEXTO}</option>)}
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div> */}



                </div>


                {/*                

                    <div className="col-md-6 col-lg-3">
                                                <div className="form-group">
                                                    <select name="REG_departamento" id="REG_departamento" className="custom-select" value={this.state.valoresURL[0].pCodigoUbigeo} onChange={this.fnChangeControl.bind(this)} required>
                                                        <option value="">[ DEPARTAMENTO ]</option>
                                                        {this.state.departamentos.map(depa => <option key={depa.CODIGO_DEPARTAMENTO} value={depa.CODIGO_DEPARTAMENTO} >{depa.DEPARTAMENTO}</option>)}
                                                    </select>

                                                </div>
                                            </div> */}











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