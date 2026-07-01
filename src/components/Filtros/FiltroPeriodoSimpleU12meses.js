import React, { Component } from 'react';
import axios from 'axios';
import { API_URL, MESES, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_ANIO, ACTUALIZADO_AL_MES_F } from '../../Constantes';
export default class Filtroperiodosimple extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            anios: []
            , meses: []
            , paises: []
            , regiones: []
            , valoresURL: [{
                pAnioInicial: ""
                , pMesInicial: ""
                , pPartida: ""
                , pPartidaDescripcion: ""
                , pPaisCodigo: ""
                , pPaisDescripcion: ""
                , pEmpresaCodigo: ""
                , pEmpresaDescripcion: ""
                , pPais: ""
                , pRegion: ""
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

        const urlPaises = `${API_URL}Comunes?TIPOCONSULTA=EjecutarPais`;
        axios.get(urlPaises).then(res => res.data)
            .then((data) => {
                var paisesInicial = [{
                    "TEXTO": "TODOS",
                    "VALOR": ""
                }];
                this.setState({
                    paises: paisesInicial.concat(data.vResult)
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });

        const urlRegiones = `${API_URL}Comunes?TIPOCONSULTA=EjecutarDepartamento`;
        axios.get(urlRegiones).then(res => res.data)
            .then((data) => {
                let regionesInicial = [{
                    "DEPARTAMENTO": "TODOS",
                    "CODIGO_DEPARTAMENTO": ""
                }]
                this.setState({
                    regiones: regionesInicial.concat(data.vResult)
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });

        var vAnioiniciourl = "";
        var vMesiniciourl = "";
        var vPartidaurl = "";
        var vPartidaDescripcionurl = "";
        var vPaisCodigourl = "";
        var vPaisDescripcionurl = "";
        var vEmpresaCodigourl = "";
        var vEmpresaDescripcionurl = "";
        var vPaisurl = "";
        var vRegionurl = "";

        if (this.props.ValoresURL.anioinicioURL == "") {
            vAnioiniciourl = ACTUALIZADO_AL_ANIO;
            // vMesiniciourl = ACTUALIZADO_AL_MES;
            vMesiniciourl = ACTUALIZADO_AL_MES_F;
        } else {
            vAnioiniciourl = this.props.ValoresURL.anioinicioURL;
            vMesiniciourl = this.props.ValoresURL.mesinicioURL;
            vPartidaurl = this.props.ValoresURL.partidaURL;
            vPartidaDescripcionurl = this.props.ValoresURL.partidadescripcionURL;
            vPaisCodigourl = this.props.ValoresURL.paiscodigoURL;
            vPaisDescripcionurl = this.props.ValoresURL.paisdescripcionURL;
            vEmpresaCodigourl = this.props.ValoresURL.empresacodigoURL;
            vEmpresaDescripcionurl = this.props.ValoresURL.empresadescripcionURL;
            vPaisurl = this.props.ValoresURL.paisURL;
            vRegionurl = this.props.ValoresURL.regionURL;
        }

        const VALORES_URL = [
            {
                pAnioInicial: vAnioiniciourl
                , pMesInicial: vMesiniciourl
                , pPartida: vPartidaurl
                , pPartidaDescripcion: vPartidaDescripcionurl
                , pPaisCodigo: vPaisCodigourl
                , pPaisDescripcion: vPaisDescripcionurl
                , pEmpresaCodigo: vEmpresaCodigourl
                , pEmpresaDescripcion: vEmpresaDescripcionurl
                , pPais: vPaisurl
                , pRegion: vRegionurl
            }
        ];

        this.setState({
            meses: MESES
            , valoresURL: VALORES_URL
        });
    }

    fnChangeControl(e) {
        const VALORES_URL = [
            {
                pAnioInicial: (e.target.id == "FIL_anioinicio" ? e.target.value : this.state.valoresURL[0].pAnioInicial)
                , pMesInicial: (e.target.id == "FIL_mesinicio" ? e.target.value : this.state.valoresURL[0].pMesInicial)
                , pPartida: this.state.valoresURL[0].pPartida
                , pPartidaDescripcion: this.state.valoresURL[0].pPartidaDescripcion
                , pPaisCodigo: this.state.valoresURL[0].pPaisCodigo
                , pPaisDescripcion: this.state.valoresURL[0].pPaisDescripcion
                , pEmpresaCodigo: this.state.valoresURL[0].pEmpresaCodigo
                , pEmpresaDescripcion: this.state.valoresURL[0].pEmpresaDescripcion
                , pPais: (e.target.id == "FIL_pais" ? e.target.value : this.state.valoresURL[0].pPais)
                , pRegion: (e.target.id == "FIL_region" ? e.target.value : this.state.valoresURL[0].pRegion)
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
                                        <select name="FIL_anioinicio" id="FIL_anioinicio" className="custom-select" value={this.props.paramsUrl.filtro_anioinicio} onChange={(e) => this.props.fnChangeControl(e)} >
                                            {this.state.anios.map(anio => <option key={anio.VALOR} value={anio.VALOR}>{anio.TEXTO}</option>)}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="row">
                            <div className="col-sm-12">
                                <div className="form-group row">
                                    <label className="col-sm-2 col-form-label"><span className="label-red">Mercado:</span></label>
                                    <div className="col-sm-5">
                                        <select name="FIL_pais" id="FIL_pais" className="custom-select" value={this.props.paramsUrl.filtro_pais} onChange={(e) => this.props.fnChangeControl(e)} >
                                            {this.state.paises.map(pais => <option key={pais.VALOR} value={pais.VALOR} >{pais.TEXTO}</option>)}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
                <div className="row">
                    <div className="col-md-3">
                        <div className="row">
                            <div className="col-sm-9">
                                <div className="form-group row">
                                    <label className="col-sm-3 col-form-label"><span className="label-red">Mes:</span></label>
                                    <div className="col-sm-9">
                                        <select name="FIL_mesinicio" id="FIL_mesinicio" className="custom-select" value={this.props.paramsUrl.filtro_mesinicio} onChange={(e) => this.props.fnChangeControl(e)} >
                                            {this.state.meses.map(mes => <option key={mes.VALOR} value={mes.VALOR} >{mes.TEXTO}</option>)}
                                        </select>

                                        <input type="text" className="oculto" name="FIL_partida" id="FIL_partida" defaultValue={this.state.valoresURL[0].pPartida} />
                                        <input type="text" className="oculto" name="FIL_partidadescripcion" id="FIL_partidadescripcion" defaultValue={this.state.valoresURL[0].pPartidaDescripcion} />
                                        <input type="text" className="oculto" name="FIL_paiscodigo" id="FIL_paiscodigo" defaultValue={this.state.valoresURL[0].pPaisCodigo} />
                                        <input type="text" className="oculto" name="FIL_paisdescripcion" id="FIL_paisdescripcion" defaultValue={this.state.valoresURL[0].pPaisDescripcion} />
                                        <input type="text" className="oculto" name="FIL_empresacodigo" id="FIL_empresacodigo" defaultValue={this.state.valoresURL[0].pEmpresaCodigo} />
                                        <input type="text" className="oculto" name="FIL_empresadescripcion" id="FIL_empresadescripcion" defaultValue={this.state.valoresURL[0].pEmpresaDescripcion} />
                                        <input type="text" className="oculto" defaultValue="1" id="FIL_paginacion" />

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="row">
                            <div className="col-sm-12">
                                <div className="form-group row">
                                    <label className="col-sm-2 col-form-label"><span className="label-red">Regiones:</span></label>
                                    <div className="col-sm-5">
                                        <select name="FIL_region" id="FIL_region" className="custom-select" value={this.props.paramsUrl.filtro_region} onChange={(e) => this.props.fnChangeControl(e)} >
                                            {this.state.regiones.map(region => <option key={region.CODIGO_DEPARTAMENTO} value={region.CODIGO_DEPARTAMENTO} >{region.DEPARTAMENTO}</option>)}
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