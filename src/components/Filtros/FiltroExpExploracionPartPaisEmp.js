import React, { Component } from 'react';
import axios from 'axios';
import { API_URL, MESES, NRO_REGISTROS } from '../../Constantes';

export default class FiltroExpExploracionPartPaisEmp extends React.Component {

    constructor() {
        super();
        this.state = {
            anios: []
            , meses: []
            , departamentos: []
            , nroRegistros: []
            , valoresURL: [{
                CodigoPaisURL: ""
                , PaisURL: ""
                , PartidaURL: ""
                , CodigoUbigeoURL: ""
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

        this.fnConsultarFiltros();

        const VALORES_URL = [
            {
                pCodigoPais: this.props.ValoresURL.CodigoPaisURL
                , pPais: this.props.ValoresURL.PaisURL
                , pPartida: this.props.ValoresURL.PartidaURL
                , pCodigoUbigeo: this.props.ValoresURL.CodigoUbigeoURL
                , pAnio: this.props.ValoresURL.AnioURL
                , pMesInicial: this.props.ValoresURL.MesInicialURL
                , pMesFin: this.props.ValoresURL.MesFinalURL
            }];

        this.setState({
            meses: MESES
            , valoresURL: VALORES_URL
            , nroRegistros: NRO_REGISTROS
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
                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">AÑO</span></label>
                            <div className="col-sm-9">
                                <select name="FPB_anioinicio" id="FPB_anioinicio" value={this.props.paramsUrl.filtro_anio} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select"  >
                                    {this.state.anios.map(anio => <option key={anio.VALOR} value={anio.VALOR}>{anio.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">INICIO:</span></label>
                            <div className="col-sm-9">
                                <select name="FPB_mesinicio" id="FPB_mesinicio" value={this.props.paramsUrl.filtro_mesinicio} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select">
                                    {this.state.meses.map(mes => <option key={mes.VALOR} value={mes.VALOR}>{mes.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">FIN:&nbsp;&nbsp;</span></label>
                            <div className="col-sm-9">
                                <select name="FPB_mesfin" id="FPB_mesfin" value={this.props.paramsUrl.filtro_mesfin} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {this.state.meses.map(mes => <option key={mes.VALOR} value={mes.VALOR}>{mes.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                </div>



                <div className="row">
                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">UBIGEO:</span></label>
                            <div className="col-sm-9">
                                <select name="REG_departamento" id="REG_departamento" className="custom-select" value={this.props.paramsUrl.filtro_ubigeo} onChange={(e) => this.props.fnChangeControl(e)} required>
                                    <option value="00">Seleccione una region</option>
                                    {this.state.departamentos.map(depa => <option key={depa.CODIGO_DEPARTAMENTO} value={depa.CODIGO_DEPARTAMENTO} >{depa.DEPARTAMENTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                </div>


            </React.Fragment>
        )
    }
}