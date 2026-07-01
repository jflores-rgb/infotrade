import React, { Component } from "react";

export default class FiltroModuloAdministrador extends React.Component {
  constructor(props) {
    super(props);
  }

  cambioEstado = (e) => {
    const valores = {
      ...this.props.valoresFiltro,
      estado: e.target.value,
    };

    this.props.onChangeEstado(valores);
  };

  cambioTipo = (e) => {
    const valores = {
      ...this.props.valoresFiltro,
      tipo: e.target.value,
    };

    this.props.onChangeEstado(valores);
  };

  cambioVigencia = (e) => {
    const valores = {
      ...this.props.valoresFiltro,
      vigencia: e.target.value,
    };

    this.props.onChangeEstado(valores);
  };

  cambioUsuario = (e) => {
    let user = e.target.value;
    const valores = {
      ...this.props.valoresFiltro,
      usuario: user,
    };

    this.props.onChangeEstado(valores);
  };

  render() {
    return (
      <React.Fragment>
        <div className="row" style={{width: "99%"}}>
          <div className="col-sm-3">
            <div className="form-group row">
              <label className="col-sm-3 col-form-label">Estado</label>
              <div className="col-sm-9">
                <select
                  id="MA_Estado"
                  className="custom-select"
                  value={this.props.valoresFiltro.estado}
                  onChange={(e) => {
                    this.cambioEstado(e);
                  }}
                >
                  <option value="">Todos</option>
                  {
                    this.props.listaFiltro.map((valor, index) => (
                      <option key={valor.VALOR} value={valor.COMBO_ID}>
                        {valor.TEXTO}
                      </option>
                    ))
                  }
                </select>
              </div>
            </div>
          </div>
          <div className="col-sm-3">
            <div className="form-group row">
              <label className="col-sm-3 col-form-label">Tipo</label>
              <div className="col-sm-9">
                <select
                  id="MA_Tipo"
                  className="custom-select"
                  value={this.props.valoresFiltro.tipo}
                  onChange={(e) => {
                    this.cambioTipo(e);
                  }}
                >
                  <option value="T">Todos</option>
                  <option value="E">Externo</option>
                  <option value="I">Interno</option>
                </select>
              </div>
            </div>
          </div>
          <div className="col-sm-3">
            <div className="form-group row">
              <label className="col-sm-3 col-form-label">Vigencia</label>
              <div className="col-sm-9">
                <select
                  id="MA_Vigencia"
                  className="custom-select"
                  value={this.props.valoresFiltro.vigencia}
                  onChange={(e) => {
                    this.cambioVigencia(e);
                  }}
                >
                  <option value="T">Todos</option>
                  <option value="N">No</option>
                  <option value="S">Si</option>
                </select>
              </div>
            </div>
          </div>
          <div className="col-sm-3">
            <div className="form-group row">
              <label className="col-sm-3 col-form-label">Usuario</label>
              <div className="col-sm-9">
                <input
                  name="MA_Usuario"
                  className="form-control"
                  id="MA_Usuario"
                  placeholder="Ingrese nombre o correo"
                  value={this.props.valoresFiltro.usuario}
                  onChange={(e) => {
                    this.cambioUsuario(e);
                  }}
                />
              </div>
            </div>
            <input defaultValue="1" id="FPB_paginacion" />
          </div>
            
        </div>
      </React.Fragment>
    );
  }
}
