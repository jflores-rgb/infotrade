import React, { Component } from 'react';
import axios from 'axios';
import { API_URL } from '../../Constantes';

export default class FiltroUbigeoFiscal extends React.Component {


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
                alert('Error de comunicación con el Backend 11');
            });
    }

    render() {

        return (
            <React.Fragment>
                <div className='col-sm-4'>
                    <div class="form-group form-row">
                        <label className="col-sm-3 col-form-label"><span className="label-red">UBIGEO :</span></label>

                        <div className="col-sm-6">
                            <select name="FIL_Ubigeo" id="FIL_Ubigeo" value={this.props.paramsUrl.filtro_ubigeo} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                <option value="00">Seleccionar ubigeo</option>
                                {this.state.departamentos.map(dep => <option key={dep.CODIGO_DEPARTAMENTO} value={dep.CODIGO_DEPARTAMENTO} >{dep.DEPARTAMENTO}</option>)}
                            </select>
                        </div>

                        <label className="col-sm-2 col-form-label"><span className="label-red">FISCAL</span></label>
                        <div className="col-sm-1">
                            <input type="checkbox" name="FIL_Fiscal" id="FIL_Fiscal" checked={this.props.paramsUrl.filtro_fiscal == 'true'} className="form-control" onChange={(e) => this.props.fnChangeControl(e)} />
                        </div>

                    </div>
                </div>
            </React.Fragment>

        )
    }
}