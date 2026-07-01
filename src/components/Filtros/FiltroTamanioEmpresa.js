import React, { Component } from 'react';
import axios from 'axios';
import { API_URL } from '../../Constantes';

export default class FiltroTamanioEmpresa extends React.Component {


    constructor(props) {
        super(props);
        this.state = {
            tamanio: []
        }
    }

    componentDidMount() {

        this.fnTamanioListar();

    }


    fnTamanioListar = () => {
        var url = `${API_URL}Comunes?TIPOCONSULTA=EjecutarTamanioEmpresa`;
        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    tamanio: data.vResult
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend 22');
            });

    }

    render() {

        return (
            <React.Fragment>
                <div className='col-sm-4'>
                    <div class="form-group form-row">
                        <label className="col-sm-3 col-form-label"><span className="label-red">TAMAÑO :</span></label>
                        <div className="col-sm-9">
                            <select name="FIL_Tamanio" id="FIL_Tamanio" value={this.props.paramsUrl.filtro_tamanio} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                <option value="00">Seleccionar Tamaño</option>
                                {this.state.tamanio.filter(x => x.TIPO == this.props.Tipo).map(dep => <option key={dep.TAMANIO} value={dep.TAMANIO} >{dep.TAMANIO}</option>)}
                            </select>
                        </div>
                    </div>
                </div>
            </React.Fragment>

        )
    }
}