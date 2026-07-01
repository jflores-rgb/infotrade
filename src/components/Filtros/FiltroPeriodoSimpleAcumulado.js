import React, { Component } from 'react';
import axios from 'axios';
import { DataContext } from "../Comunes/AuthProvider";
import { API_URL, MESES, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_MES_F, ACTUALIZADO_AL_ANIO } from '../../Constantes';
export default class FiltroPeriodoSimpleAcumulado extends React.Component {
    static contextType = DataContext;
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
                , pAnioFinal: ""
                , pMesFinal: ""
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
                const PAISES = paisesInicial.concat(data.vResult);
                let FILTER_PAISES = [];
                PAISES.forEach(function (element) {
                    FILTER_PAISES.push({ VALOR: element.VALOR, TEXTO: element.TEXTO });
                });
                this.setState({
                    paises: PAISES
                }, async () => {
                    // auth.setDataPais(FILTER_PAISES);
                });
            }).catch(error => {
                // auth.setDataPais([]);
                alert('Error de comunicación con el Backend');
            });

        const urlRegiones = `${API_URL}Comunes?TIPOCONSULTA=EjecutarDepartamento`;
        axios.get(urlRegiones).then(res => res.data)
            .then((data) => {
                let regionesInicial = [{
                    "DEPARTAMENTO": "TODOS",
                    "CODIGO_DEPARTAMENTO": ""
                }]
                const REGIONES = regionesInicial.concat(data.vResult);
                let FILTER_REGIONES = [];
                REGIONES.forEach(function (element) {
                    FILTER_REGIONES.push({ VALOR: element.CODIGO_DEPARTAMENTO, TEXTO: element.DEPARTAMENTO });
                });
                this.setState({
                    regiones: REGIONES
                }, async () => {
                    // auth.setDataRegion(FILTER_REGIONES);
                });
            }).catch(error => {
                // auth.setDataRegion([]);
                alert('Error de comunicación con el Backend');
            });

        // var vAnioiniciourl = "";
        // var vMesiniciourl = "";
        // var vAniofinurl = "";
        // var vMesfinurl = "";
        // var vPartidaurl = "";
        // var vPartidaDescripcionurl = "";
        // var vPaisCodigourl = "";
        // var vPaisDescripcionurl = "";
        // var vEmpresaCodigourl = "";
        // var vEmpresaDescripcionurl = "";
        // var vPaisurl = "";
        // var vRegionurl = "";

        // if (this.props.ValoresURL.anioinicioURL == "") {
        //     vAnioiniciourl = parseInt(ACTUALIZADO_AL_ANIO) - 1;
        //     vAniofinurl = ACTUALIZADO_AL_ANIO;
        //     vMesiniciourl = "01";
        //     vMesfinurl = ACTUALIZADO_AL_MES_F;
        // } else {
        // const { ValoresURL } = this.props;
        // console.log("ValoresURL 1111=====", ValoresURL);
        // vAnioiniciourl = ValoresURL.anioinicioURL;
        // vMesiniciourl = this.props.ValoresURL.AnioFinFiltroURL;
        // vAniofinurl = this.props.ValoresURL.aniofinURL;
        // vMesfinurl = this.props.ValoresURL.mesfinURL;
        // vPartidaurl = this.props.ValoresURL.partidaURL;
        // vPartidaDescripcionurl = this.props.ValoresURL.partidadescripcionURL;
        // vPaisCodigourl = this.props.ValoresURL.paiscodigoURL;
        // vPaisDescripcionurl = this.props.ValoresURL.paisdescripcionURL;
        // vEmpresaCodigourl = this.props.ValoresURL.empresacodigoURL;
        // vEmpresaDescripcionurl = this.props.ValoresURL.empresadescripcionURL;
        // vPaisurl = this.props.ValoresURL.paisURL;
        // vRegionurl = this.props.ValoresURL.regionURL;
        // // }


        // const VALORES_URL =
        //     [{
        //         pAnioInicial: vAnioiniciourl
        //         , pMesInicial: vMesiniciourl
        //         , pAnioFinal: vAniofinurl
        //         , pMesFinal: vMesfinurl
        //         , pPartida: vPartidaurl
        //         , pPartidaDescripcion: vPartidaDescripcionurl
        //         , pPaisCodigo: vPaisCodigourl
        //         , pPaisDescripcion: vPaisDescripcionurl
        //         , pEmpresaCodigo: vEmpresaCodigourl
        //         , pEmpresaDescripcion: vEmpresaDescripcionurl
        //         , pPais: vPaisurl
        //         , pRegion: vRegionurl
        //     }];




        this.setState({
            meses: MESES
            // , valoresURL: VALORES_URL
        });
    }

    // fnChangeControl(e) {

    //     const VALORES_URL =
    //     {
    //         pAnioInicial: (e.target.id == "FIL_anioinicio" ? e.target.value : this.state.valoresURL.pAnioInicial)
    //         , pMesInicial: (e.target.id == "FIL_mesinicio" ? e.target.value : this.state.valoresURL.pMesInicial)
    //         , pAnioFinal: (e.target.id == "FIL_aniofin" ? e.target.value : this.state.valoresURL.pAnioFinal)
    //         , pMesFinal: (e.target.id == "FIL_mesfin" ? e.target.value : this.state.valoresURL.pMesFinal)
    //         , pPartida: this.state.valoresURL.pPartida
    //         , pPartidaDescripcion: this.state.valoresURL.pPartidaDescripcion
    //         , pPaisCodigo: this.state.valoresURL.pPaisCodigo
    //         , pPaisDescripcion: this.state.valoresURL.pPaisDescripcion
    //         , pEmpresaCodigo: this.state.valoresURL.pEmpresaCodigo
    //         , pEmpresaDescripcion: this.state.valoresURL.pEmpresaDescripcion
    //         , pPais: (e.target.id == "FIL_pais" ? e.target.value : this.state.valoresURL.pPais)
    //         , pRegion: (e.target.id == "FIL_region" ? e.target.value : this.state.valoresURL.pRegion)
    //     }
    //         ;
    //     this.setState({
    //         valoresURL: VALORES_URL
    //     });
    // }

    render() {

        return (

            <React.Fragment>


                <div className="row">
                    <div className="col-md-6">
                        <div className="row">
                            <div className="col-sm-12">
                                <div className="form-group row">
                                    <label className="col-sm-2 col-form-label"><span className="label-red">Años:</span></label>
                                    <div className="col-sm-5">

                                        <select name="FIL_anioinicio" id="FIL_anioinicio" className="custom-select" value={this.props.paramsUrl.filtro_anioinicio} onChange={(e) => this.props.fnChangeControl(e)} >
                                            {this.state.anios.map(anio => <option key={anio.VALOR} value={anio.VALOR}>{anio.TEXTO}</option>)}
                                        </select>
                                    </div>
                                    <div className="col-sm-5">
                                        <select name="FIL_aniofin" id="FIL_aniofin" className="custom-select" value={this.props.paramsUrl.filtro_aniofin} onChange={(e) => this.props.fnChangeControl(e)} >
                                            {this.state.anios.map(anio => <option key={anio.VALOR} value={anio.VALOR}>{anio.TEXTO}</option>)}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="row"  >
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
                    <div className="col-md-6">
                        <div className="row">
                            <div className="col-sm-12">
                                <div className="form-group row">
                                    <label className="col-sm-2 col-form-label"><span className="label-red">Meses:</span></label>
                                    <div className="col-sm-5">
                                        <select name="FIL_mesinicio" id="FIL_mesinicio" className="custom-select" value={this.props.paramsUrl.filtro_mesinicio} onChange={(e) => this.props.fnChangeControl(e)} >
                                            {this.state.meses.map(mes => <option key={mes.VALOR} value={mes.VALOR} >{mes.TEXTO}</option>)}
                                        </select>
                                        <input type="text" className="oculto" name="FIL_partida" id="FIL_partida" defaultValue={this.state.valoresURL.pPartida} />
                                        <input type="text" className="oculto" name="FIL_partidadescripcion" id="FIL_partidadescripcion" defaultValue={this.state.valoresURL.pPartidaDescripcion} />
                                        <input type="text" className="oculto" name="FIL_paiscodigo" id="FIL_paiscodigo" defaultValue={this.state.valoresURL.pPaisCodigo} />
                                        <input type="text" className="oculto" name="FIL_paisdescripcion" id="FIL_paisdescripcion" defaultValue={this.state.valoresURL.pPaisDescripcion} />
                                        <input type="text" className="oculto" name="FIL_empresacodigo" id="FIL_empresacodigo" defaultValue={this.state.valoresURL.pEmpresaCodigo} />
                                        <input type="text" className="oculto" name="FIL_empresadescripcion" id="FIL_empresadescripcion" defaultValue={this.state.valoresURL.pEmpresaDescripcion} />
                                        <input type="text" className="oculto" defaultValue="1" id="FIL_paginacion" />
                                    </div>
                                    <div className="col-sm-5">
                                        <select name="FIL_mesfin" id="FIL_mesfin" className="custom-select" value={this.props.paramsUrl.filtro_mesfin} onChange={(e) => this.props.fnChangeControl(e)} >
                                            {this.state.meses.map(mes => <option key={mes.VALOR} value={mes.VALOR} >{mes.TEXTO}</option>)}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="row"  >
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
                    {/* {JSON.stringify(this.props.paramsUrl)} */}
                </div>
            </React.Fragment>

        )
    }
}