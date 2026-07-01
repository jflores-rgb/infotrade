import React, { Component } from 'react';
import axios from 'axios';
import { API_URL, MESES, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_ANIO } from '../../Constantes';
import { DataContext } from "../Comunes/AuthProvider";

export default class FiltroPeriodoSimpleAcumulado_SectorCompleto extends React.Component {
    static contextType = DataContext;
    constructor(props) {
        super(props);
        this.state = {
            anios: []
            , meses: []
            , sectorescompleto: []
            , valoresURL: [{
                pAnioInicial: ""
                , pMesInicial: ""
                , pMesFinal: ""
                , pSectorCodigo: ""
                , pSectorCompleto: ""
                , pPartidaCodigo: ""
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


        const urlSectores = `${API_URL}Comunes?TIPOCONSULTA=EjecutarSectorCompleto`;
        axios.get(urlSectores).then(res => res.data)
            .then((data) => {
                this.setState({
                    sectorescompleto: data.vResult
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });

        // const VALORES_URL = [
        //     {
        //         pAnioInicial: this.props.ValoresURL.anioinicioURL
        //         , pMesInicial: this.props.ValoresURL.mesinicioURL
        //         , pMesFinal: this.props.ValoresURL.mesfinURL
        //         , pSectorCodigo: this.props.ValoresURL.sectorcodigoURL
        //         , pSectorCompleto: this.props.ValoresURL.sectordescripcionURL
        //         , pPartidaCodigo: this.props.ValoresURL.partidaURL
        //         , pPartidaDescripcion: this.props.ValoresURL.partidadescripcionURL
        //         , pPaisCodigo: this.props.ValoresURL.paiscodigoURL
        //         , pPaisDescripcion: this.props.ValoresURL.paisdescripcionURL
        //         , pEmpresaCodigo: this.props.ValoresURL.empresacodigoURL
        //         , pEmpresaDescripcion: this.props.ValoresURL.empresadescripcionURL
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
    //             , pMesFinal: (e.target.id == "FIL_mesfin" ? e.target.value : this.state.valoresURL[0].pMesFinal)
    //             , pSectorCodigo: (e.target.id == "FIL_sectorcompleto" ? e.target.value : this.state.valoresURL[0].pSectorCodigo)
    //             , pSectorCompleto: (e.target.id == "FIL_sectorcompleto" ? e.target.options[e.target.selectedIndex].text : this.state.valoresURL[0].pSectorCompleto)
    //             , pPaisCodigo: this.state.valoresURL[0].pPaisCodigo
    //             , pPaisDescripcion: this.state.valoresURL[0].pPaisDescripcion
    //             , pPartidaCodigo: this.state.valoresURL[0].pPartidaCodigo
    //             , pPartidaDescripcion: this.state.valoresURL[0].pPartidaDescripcion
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
                                    <div className="col-sm-10">
                                        <select name="FIL_anioinicio" id="FIL_anioinicio" className="custom-select" value={this.props.paramsUrl.filtro_anio} onChange={(e) => this.props.fnChangeControl(e)} >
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
                                    <label className="col-sm-2 col-form-label"><span className="label-red">Meses:</span></label>
                                    <div className="col-sm-5">
                                        <select name="FIL_mesinicio" id="FIL_mesinicio" className="custom-select" value={this.props.paramsUrl.filtro_mesinicio} onChange={(e) => this.props.fnChangeControl(e)} >
                                            {this.state.meses.map(mes => <option key={mes.VALOR} value={mes.VALOR} >{mes.TEXTO}</option>)}
                                        </select>

                                        <input type="text" className="oculto" defaultValue="1" id="FIL_paginacion" />
                                        <input type="text" className="oculto" name="FIL_partida" id="FIL_partida" defaultValue={this.state.valoresURL[0].pPartidaCodigo} />
                                        <input type="text" className="oculto" name="FIL_partidadescripcion" id="FIL_partidadescripcion" defaultValue={this.state.valoresURL[0].pPartidaDescripcion} />
                                        <input type="text" className="oculto" name="FIL_paiscodigo" id="FIL_paiscodigo" defaultValue={this.state.valoresURL[0].pPaisCodigo} />
                                        <input type="text" className="oculto" name="FIL_paisdescripcion" id="FIL_paisdescripcion" defaultValue={this.state.valoresURL[0].pPaisDescripcion} />
                                        <input type="text" className="oculto" name="FIL_empresacodigo" id="FIL_empresacodigo" defaultValue={this.state.valoresURL[0].pEmpresaCodigo} />
                                        <input type="text" className="oculto" name="FIL_empresadescripcion" id="FIL_empresadescripcion" defaultValue={this.state.valoresURL[0].pEmpresaDescripcion} />
                                        <input type="text" className="oculto" name="FIL_sectorcodigo" id="FIL_sectorcodigo" defaultValue={this.state.valoresURL[0].pSectorCodigo} />
                                        <input type="text" className="oculto" name="FIL_sectordescripcion" id="FIL_sectordescripcion" defaultValue={this.state.valoresURL[0].pSectorCompleto} />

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

                <div className="row">
                    <div className="col-md-6">
                        <div className="row">
                            <div className="col-sm-12">
                                <div className="form-group row">
                                    <label className="col-sm-2 col-form-label"><span className="label-red">Sector</span></label>
                                    <div className="col-sm-10">

                                        <select name="FIL_sectorcompleto" id="FIL_sectorcompleto" className="custom-select" value={this.props.paramsUrl.filtro_sector} onChange={(e) => this.props.fnChangeControl(e)} >
                                            {this.state.sectorescompleto.map(sector => <option key={sector.INDICE} value={sector.CODIGO_SECTOR} >{sector.DESCRIPCION_SECTOR}</option>)}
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