import React, { Component } from 'react';
import axios from 'axios';
import { API_URL, MESES, PERIODO } from '../../Constantes';
import Autocomplete from 'react-autocomplete';
import { MoviesData, renderDataValue } from '../../DataAutocomplete';
import FiltroUbigeo from '../Filtros/FiltroUbigeo';

export default class FiltroExpExploracionPartSearch extends React.Component {

  constructor() {
    super();
    this.state = {
      anios: []
      , meses: []
      , periodo: []
      , Pais: []
      , Bloque: []
      , Continente: []
      , option: 'Partida'
      , place: 'Ingrese Partida'
      , DataValue: ''
    }
  }

  Changegender = (e) => {
    this.setState({
      option: e.target.value
    })
    this.props.fnChangeControlInput(e.target.value);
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

    this.fnPaisListar();

    this.setState({
      meses: MESES,
      periodo: PERIODO
    });
  }


  fnPaisListar = () => {
    var url = `${API_URL}Comunes?TIPOCONSULTA=EjecutarPais`;
    axios.get(url).then(res => res.data)
      .then((data) => {
        this.setState({
          Pais: data.vResult
        });
      }).catch(error => {
        alert('Error de comunicación con el Backend');
      });
  }


  render() {

    return (

      <React.Fragment>

        <div className="row">


          <div className='col-sm-4'>
            <div class="form-group form-row">
              <div className="col-sm-5 custom-control custom-radio col-form-label">
                <input type="radio" id="FEE_RadioPartida" value="Partida" checked={this.props.paramsUrl.filtro_opcion == "Partida"} onChange={this.Changegender} />&nbsp;&nbsp;Nombre de Partida&nbsp;&nbsp;&nbsp;&nbsp;
                <input type="radio" id="FEE_RadioHSCode" value="HSCode" checked={this.props.paramsUrl.filtro_opcion == "HSCode"} onChange={this.Changegender} />&nbsp;&nbsp;HSCode (02,04,06,08,10)&nbsp;
                <input type="hidden" defaultValue="" id="FEE_Radio" />
              </div>
              <div className="col-sm-7">
                <input name="FEE_partida" className="form-control" id="FEE_partida" placeholder="" value={this.props.paramsUrl.filtro_opcion_data} onChange={(e) => this.props.fnChangeControl(e)} />
              </div>
            </div>
          </div>
        </div>
        <div className="row">
          <div className='col-sm-4'>
            <div class="form-group form-row">
              <label className="col-sm-5 col-form-label"><span className="label-red">AÑO:</span></label>
              <div className="col-sm-7">
                <select name="FPB_anioinicio" id="FPB_anioinicio" className="custom-select" value={this.props.paramsUrl.filtro_anio} onChange={(e) => this.props.fnChangeControl(e)}>
                  {this.state.anios.map(anio => <option key={anio.VALOR} value={anio.VALOR}>{anio.TEXTO}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className='col-sm-4'>
            <div class="form-group form-row">
              <label className="col-sm-3 col-form-label"><span className="label-red">PERIODO:</span></label>
              <div className="col-sm-9">
                <select name="FPB_periodo" id="FPB_periodo" className="custom-select" value={this.props.paramsUrl.filtro_periodo} onChange={(e) => this.props.fnChangeControl(e)}>
                  {this.state.periodo.map(periodo => <option key={periodo.VALOR} value={periodo.VALOR}>{periodo.TEXTO}</option>)}
                </select>
              </div>
            </div>
          </div>

          {/* <FiltroUbigeo paramsUrl={this.props.paramsUrl} fnChangeControl={this.props.fnChangeControl} /> */}

        </div>


      </React.Fragment>
    )
  }
}