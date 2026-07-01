import React, { Component } from 'react';
import axios from 'axios';
import { API_URL, MESES, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_ANIO } from '../../Constantes';
export default class FiltroPeriodoSimpleAcumulado1_anio extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            anios: []
            , meses: []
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

        // if (this.props.ValoresURL.anioinicioURL == "") {
        //     vAnioiniciourl = parseInt(ACTUALIZADO_AL_ANIO) - 1;
        //     vAniofinurl = ACTUALIZADO_AL_ANIO;
        //     vMesiniciourl = "01";
        //     vMesfinurl = ACTUALIZADO_AL_MES;
        // } else {
        //     vAnioiniciourl = this.props.ValoresURL.anioinicioURL;
        //     vMesiniciourl = this.props.ValoresURL.mesinicioURL;
        //     vAniofinurl = this.props.ValoresURL.aniofinURL;
        //     vMesfinurl = this.props.ValoresURL.mesfinURL;
        //     vPartidaurl = this.props.ValoresURL.partidaURL;
        //     vPartidaDescripcionurl = this.props.ValoresURL.partidadescripcionURL;
        //     vPaisCodigourl = this.props.ValoresURL.paiscodigoURL;
        //     vPaisDescripcionurl = this.props.ValoresURL.paisdescripcionURL;
        //     vEmpresaCodigourl = this.props.ValoresURL.empresacodigoURL;
        //     vEmpresaDescripcionurl = this.props.ValoresURL.empresadescripcionURL;
        // }

        // const VALORES_URL = [
        //     {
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
        //     }
        // ];

        this.setState({
            meses: MESES
            // , valoresURL: VALORES_URL
        });
    }

    // fnChangeControl(e) {
    //     const VALORES_URL = [
    //         {
    //             pAnioInicial: (e.target.id == "FIL_anioinicio" ? e.target.value : this.state.valoresURL[0].pAnioInicial)
    //             , pMesInicial: (e.target.id == "FIL_mesinicio" ? e.target.value : this.state.valoresURL[0].pMesInicial)
    //             , pAnioFinal: (e.target.id == "FIL_aniofin" ? e.target.value : this.state.valoresURL[0].pAnioFinal)
    //             , pMesFinal: (e.target.id == "FIL_mesfin" ? e.target.value : this.state.valoresURL[0].pMesFinal)
    //             , pPartida: this.state.valoresURL[0].pPartida
    //             , pPartidaDescripcion: this.state.valoresURL[0].pPartidaDescripcion
    //             , pPaisCodigo: this.state.valoresURL[0].pPaisCodigo
    //             , pPaisDescripcion: this.state.valoresURL[0].pPaisDescripcion
    //             , pEmpresaCodigo: this.state.valoresURL[0].pEmpresaCodigo
    //             , pEmpresaDescripcion: this.state.valoresURL[0].pEmpresaDescripcion
    //         }
    //     ];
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
                                    <label className="col-sm-2 col-form-label"><span className="label-red">Año:</span></label>
                                    <div className="col-sm-5">
                                        <select name="FIL_anioinicio" id="FIL_anioinicio" className="custom-select" value={this.props.paramsUrl.filtro_anio} onChange={(e) => this.props.fnChangeControl(e)} >
                                            {this.state.anios.map(anio => <option key={anio.VALOR} value={anio.VALOR}>{anio.TEXTO}</option>)}
                                        </select>
                                    </div>
                                    <div className="col-sm-5">

                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="row">
                            <div className="col-sm-12">
                                <div className="form-group row">
                                    <label className="col-sm-2 col-form-label"><span className="label-red">Meses:</span></label>
                                    <div className="col-sm-5">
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
                                    <div className="col-sm-5">
                                        <select name="FIL_mesfin" id="FIL_mesfin" className="custom-select" value={this.props.paramsUrl.filtro_mesfin} onChange={(e) => this.props.fnChangeControl(e)} >
                                            {this.state.meses.map(mes => <option key={mes.VALOR} value={mes.VALOR} >{mes.TEXTO}</option>)}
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