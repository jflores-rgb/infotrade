import React, { Component } from 'react';
import { API_URL, FN_GENERA_DATOS_FECH_ACT } from '../../Constantes';
//MENSAJE_PROCESO_EXPO, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03
import axios from 'axios';
export default class TituloData extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            MENSAJE_PROCESO_EXPO: "",
            MENSAJE_PROCESO_IMPO: "",
            MENSAJE_ACTUALIZACION_01: "",
            MENSAJE_ACTUALIZACION_02: "",
            MENSAJE_ACTUALIZACION_03: "",
            DatosFechaActualizada: [],
            textoReporte: {}
        }
    }

    async componentDidMount() {
        await this.fnDatosFechaActualizada();
        this.fnObtenerTextos();
    }

    fnObtenerTextos() {
        const url = `${API_URL}Comunes/ObtenerParametro`;
        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');
    
        axios.post(url,
            {
                Codigo: "Etiquetas",
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((result) => {
                this.setState({
                  textoReporte: JSON.parse(result.data.vResult.VALOR).Reportes
                });
    
                spinner.setAttribute('hidden', '');
            })
            .catch(function (error) {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });
    }

    fnDatosFechaActualizada = () => {
        var url = `${API_URL}Comunes?TipoConsulta=EjecutarDatosFechaActualizada`;
        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    DatosFechaActualizada: data.vResult,
                    MENSAJE_ACTUALIZACION_01: data.vResult[0].MENSAJE_ACTUALIZACION_01,
                    MENSAJE_ACTUALIZACION_02: data.vResult[0].MENSAJE_ACTUALIZACION_02,
                    MENSAJE_ACTUALIZACION_03: data.vResult[0].MENSAJE_ACTUALIZACION_03,
                    MENSAJE_ACTUALIZACION_04: data.vResult[0].MENSAJE_ACTUALIZACION_04,
                    MENSAJE_PROCESO_EXPO: data.vResult[0].MENSAJE_PROCESO_EXPO,
                    MENSAJE_PROCESO_IMPO: data.vResult[0].MENSAJE_PROCESO_IMPO
                });

                var vFECHA_ACT = this.state.DatosFechaActualizada[0].FECHA_ACT;
                var vFECHA_ACT_M30D = this.state.DatosFechaActualizada[0].FECHA_ACT_M30D;
                var vFECHA_ACT_M30D_ULTIMO_DIA = this.state.DatosFechaActualizada[0].FECHA_ACT_M30D_ULTIMO_DIA;
                var vDIA = this.state.DatosFechaActualizada[0].DIA;
                var vANIO = this.state.DatosFechaActualizada[0].ANIO;
                var vMES_CONSULTA = this.state.DatosFechaActualizada[0].MES_CONSULTA;
                var vMES_CONSULTA_VALIDAR = this.state.DatosFechaActualizada[0].MES_CONSULTA_VALIDAR;
                var vMES_CONSULTA_VALIDAR_IMP = this.state.DatosFechaActualizada[0].MES_CONSULTA_VALIDAR_IMP;
                var vMENSAJE_ACTUALIZACION_01 = this.state.DatosFechaActualizada[0].MENSAJE_ACTUALIZACION_01;
                var vMENSAJE_ACTUALIZACION_02 = this.state.DatosFechaActualizada[0].MENSAJE_ACTUALIZACION_02;
                var vMENSAJE_ACTUALIZACION_03 = this.state.DatosFechaActualizada[0].MENSAJE_ACTUALIZACION_03;
                var vMENSAJE_ACTUALIZACION_04 = this.state.DatosFechaActualizada[0].MENSAJE_ACTUALIZACION_04;
                var MENSAJE_PROCESO_EXPO = this.state.DatosFechaActualizada[0].MENSAJE_PROCESO_EXPO;
                var MENSAJE_PROCESO_IMPO = this.state.DatosFechaActualizada[0].MENSAJE_PROCESO_IMPO;

                FN_GENERA_DATOS_FECH_ACT(vFECHA_ACT, vFECHA_ACT_M30D, vFECHA_ACT_M30D_ULTIMO_DIA, vDIA, vANIO,
                    vMES_CONSULTA, vMES_CONSULTA_VALIDAR, vMES_CONSULTA_VALIDAR_IMP, vMENSAJE_ACTUALIZACION_01, vMENSAJE_ACTUALIZACION_02, vMENSAJE_ACTUALIZACION_03, vMENSAJE_ACTUALIZACION_04, MENSAJE_PROCESO_EXPO, MENSAJE_PROCESO_IMPO);

            }).catch(error => {
                // alert('Error de comunicación con el Backend');
            });
    }


    render() {

        return (
            <React.Fragment>
                <>{(this.props.Importacion == undefined) ?
                    <h1 className="m-0 text-dark" style={{ fontSize: '14px' }}><strong>{this.state.textoReporte.lblDataFecha} {this.state.MENSAJE_ACTUALIZACION_02}</strong> {this.state.MENSAJE_ACTUALIZACION_03}<i className='fas fa-info-circle ml-2' data-toggle="tooltip" data-placement="bottom" title={this.state.MENSAJE_PROCESO_EXPO}></i></h1>
                    :
                    <h1 style={{ fontSize: '14px' }} className="m-0 text-dark"><strong>{this.state.textoReporte.lblDataFecha} {this.state.MENSAJE_ACTUALIZACION_04}</strong> {this.state.MENSAJE_ACTUALIZACION_03}<i className='fas fa-info-circle ml-2' data-toggle="tooltip" data-placement="bottom" title={this.state.MENSAJE_PROCESO_IMPO}></i></h1>
                }
                </>
            </React.Fragment>
        )
    }
}

