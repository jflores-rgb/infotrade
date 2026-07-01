import React, { Component } from 'react';
import { FN_DEVOLVER_PATH_FILTRO, FN_DEVOLVER_MES_LETRAS } from '../../Constantes';

export default class LabelFiltro extends React.Component {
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
                <><b>FILTROS</b>&nbsp;&nbsp;&nbsp; {FN_DEVOLVER_PATH_FILTRO("Año", this.props.paramsUrl.filtro_anio)}
                    {FN_DEVOLVER_PATH_FILTRO(" | Mes Inicio", FN_DEVOLVER_MES_LETRAS(this.props.paramsUrl.filtro_mesinicio))}
                    {FN_DEVOLVER_PATH_FILTRO(" | Mes Fin", FN_DEVOLVER_MES_LETRAS(this.props.paramsUrl.filtro_mesfin))}
                    {FN_DEVOLVER_PATH_FILTRO(" | Partida", (this.props.paramsUrl.filtro_partida == undefined || this.props.paramsUrl.filtro_partida == "") ? "" : `${this.props.paramsUrl.filtro_partida} - ${this.props.paramsUrl.filtro_partidadescripcion}`)}
                    {FN_DEVOLVER_PATH_FILTRO(" | Sector", this.props.paramsUrl.filtro_sectorcompleto)}
                    {FN_DEVOLVER_PATH_FILTRO(" | Empresa", (this.props.paramsUrl.filtro_ruc == undefined || this.props.paramsUrl.filtro_ruc == "") ? "" : `${this.props.paramsUrl.filtro_ruc} - ${this.props.paramsUrl.filtro_rucdescripcion}`)}
                    {FN_DEVOLVER_PATH_FILTRO(" | Mercado", this.props.paramsUrl.filtro_pais_descripcion)}
                    {FN_DEVOLVER_PATH_FILTRO(" | Region", this.props.paramsUrl.filtro_region_descripcion)}</>
            </React.Fragment>
        )
    }
}

