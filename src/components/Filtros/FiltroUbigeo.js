import React, { Component } from 'react';
import axios from 'axios';
import { API_URL } from '../../Constantes';

export default class FiltroUbigeo extends React.Component {


    constructor(props) {
        super(props);
        this.state = {
            departamentos: []
        }
    }

    componentDidMount() {

        this.fnUbigeoListar();

    }


    fnUbigeoListar = () => {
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

    render() {

        return (
            <React.Fragment>
                <div className='col-sm-4'>
                    <div class="form-group form-row">
                        <label className="col-sm-3 col-form-label"><span className="label-red">UBIGEO FISCAL:</span></label>
                        <div className="col-sm-9">
                            <select name="FIL_Ubigeo" id="FIL_Ubigeo" value={this.props.paramsUrl.filtro_ubigeo} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                <option value="00">Seleccionar ubigeo</option>
                                {this.state.departamentos.map(dep => <option key={dep.CODIGO_DEPARTAMENTO} value={dep.CODIGO_DEPARTAMENTO} >{dep.DEPARTAMENTO}</option>)}
                            </select>
                        </div>
                    </div>
                </div>
            </React.Fragment>

        )
    }
}