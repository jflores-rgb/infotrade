import React, { Component } from 'react';
import { FN_DEVOLVER_PATH_FILTRO, FN_DEVOLVER_MES_LETRAS } from '../../Constantes';


export default class LabelFiltroExploracion extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            anios: []
        }
    }

    componentDidMount() {


    }

    render() {

        return (
            <React.Fragment>
                <><b>FILTROS</b>&nbsp;&nbsp;&nbsp; {FN_DEVOLVER_PATH_FILTRO("País : ", (this.props.paramsUrl.filtro_pais == undefined || this.props.paramsUrl.filtro_pais == "") ? "" : `${this.props.paramsUrl.filtro_pais_descripcion} (${this.props.paramsUrl.filtro_pais})`)}
                    {FN_DEVOLVER_PATH_FILTRO("   Partida", (this.props.paramsUrl.filtro_partida == undefined || this.props.paramsUrl.filtro_partida == "") ? "" : `${this.props.paramsUrl.filtro_partida} | ${this.props.paramsUrl.filtro_partidadescripcion}`)}
                    {FN_DEVOLVER_PATH_FILTRO("   Empresa", (this.props.paramsUrl.filtro_ruc == undefined || this.props.paramsUrl.filtro_ruc == "") ? "" : `${this.props.paramsUrl.filtro_rucdescripcion} (${this.props.paramsUrl.filtro_ruc})`)}
                    {FN_DEVOLVER_PATH_FILTRO("   Ubigeo", this.props.paramsUrl.filtro_ubigeodescripcion)}
                </>
            </React.Fragment>
        )
    }
}