import Axios from "axios";
import React from "react";
import Modal from "react-awesome-modal";
import { API_URL, DOMINIO } from "../../Constantes";

export default class ModalEditarMA extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      estado: [],
      estadoSeleccion: "-1",
      tipoOganizacion: [],
      tipoOganizacionSeleccion: "-1",
      entidad: [],
      entidadSeleccion: "-1",
      pais: [],
      paisSeleccion: "-1",
      region: [],
      regionSeleccion: "-1",
      provincia: [],
      provinciaSeleccion: "-1",
      distrito: [],
      distritoSeleccion: "-1",
      usuario: {
        nombres: this.props.parametros.USUARIO,
        apellidos: "",
        organizacion: "",
        vigencia: "",
        email: "",
        ubigeo: "-1",
      },
    };
  }

  componentDidMount() {
    this.comboEstado();
    this.comboTipoOrganizacion();
    this.comboEntidad();
    this.comboPais();
  }
  componentWillMount(){
    this.setState({estadoSeleccion: this.props.parametros.COD_ESTADO});
  }

  comboEstado = () => {
    const spinner = document.getElementById("spinner");
    spinner.removeAttribute("hidden");

    const url = `${API_URL}ModuloAdministrador/ConsultarCombo?codigo=${
      DOMINIO.find((x) => x.TEXTO == "EstadoUsuario").CODIGO
    }`;

    Axios.get(url)
      .then((res) => res.data)
      .then((data) => {
        this.setState({
          estado: data.vResult,
        });

        spinner.setAttribute("hidden", "");
      })
      .catch((error) => {
        spinner.setAttribute("hidden", "");
        alert("Error de comunicación: " + error);
      });
  };

  comboTipoOrganizacion = () => {
    const spinner = document.getElementById("spinner");
    spinner.removeAttribute("hidden");

    const url = `${API_URL}ModuloAdministrador/ConsultarCombo?codigo=${
      DOMINIO.find((x) => x.TEXTO == "TipoOrganizacion").CODIGO
    }`;

    Axios.get(url)
      .then((res) => res.data)
      .then((data) => {
        this.setState({
          tipoOganizacion: data.vResult,
        });

        spinner.setAttribute("hidden", "");
      })
      .catch((error) => {
        spinner.setAttribute("hidden", "");
        alert("Error de comunicación: " + error);
      });
  };

  comboEntidad = () => {
    const spinner = document.getElementById("spinner");
    spinner.removeAttribute("hidden");

    const url = `${API_URL}ModuloAdministrador/ComboEntidad`;

    Axios.get(url)
      .then((res) => res.data)
      .then((data) => {
        this.setState({
          entidad: data.vResult,
        });

        spinner.setAttribute("hidden", "");
      })
      .catch((error) => {
        spinner.setAttribute("hidden", "");
        alert("Error de comunicación: " + error);
      });
  };

  comboPais = () => {
    const spinner = document.getElementById("spinner");
    spinner.removeAttribute("hidden");

    const url = `${API_URL}ModuloAdministrador/ComboPais`;

    Axios.get(url)
      .then((res) => res.data)
      .then((data) => {
        this.setState({
          pais: data.vResult,
        });

        spinner.setAttribute("hidden", "");
      })
      .catch((error) => {
        spinner.setAttribute("hidden", "");
        alert("Error de comunicación: " + error);
      });
  };

  onChangePais = (valor) => {
    this.setState({
      paisSeleccion: valor,
    });

    if (valor == "PE") {
      this.setState({ region: [] }, () => this.comboRegion());
    } else {
      this.setState({ region: [], provincia: [], distrito: [] });
    }
  };

  comboRegion = () => {
    const spinner = document.getElementById("spinner");
    spinner.removeAttribute("hidden");

    const url = `${API_URL}ModuloAdministrador/ComboRegion`;

    Axios.get(url)
      .then((res) => res.data)
      .then((data) => {
        this.setState({
          region: data.vResult,
        });

        spinner.setAttribute("hidden", "");
      })
      .catch((error) => {
        spinner.setAttribute("hidden", "");
        alert("Error de comunicación: " + error);
      });
  };

  onChangeRegion = (valor) => {
    this.setState({
      regionSeleccion: valor,
    });

    if (valor != "-1") {
      this.setState({ provincia: [] }, () => this.comboProvincia());
    } else {
      this.setState({ provincia: [], distrito: [] });
    }
  };

  comboProvincia = () => {
    const spinner = document.getElementById("spinner");
    spinner.removeAttribute("hidden");

    const url = `${API_URL}ModuloAdministrador/ComboProvincia?idRegion=${this.state.regionSeleccion}`;

    Axios.get(url)
      .then((res) => res.data)
      .then((data) => {
        this.setState({
          provincia: data.vResult,
        });

        spinner.setAttribute("hidden", "");
      })
      .catch((error) => {
        spinner.setAttribute("hidden", "");
        alert("Error de comunicación: " + error);
      });
  };

  onChangeProvincia = (valor) => {
    this.setState({
      provinciaSeleccion: valor,
    });

    if (valor != "-1") {
      this.setState({ distrito: [] }, () => this.comboDistrito());
    } else {
      this.setState({ distrito: [] });
    }
  };

  comboDistrito = () => {
    const spinner = document.getElementById("spinner");
    spinner.removeAttribute("hidden");

    const url = `${API_URL}ModuloAdministrador/ComboDistrito?idProvincia=${this.state.provinciaSeleccion}`;

    Axios.get(url)
      .then((res) => res.data)
      .then((data) => {
        this.setState({
          distrito: data.vResult,
        });

        spinner.setAttribute("hidden", "");
      })
      .catch((error) => {
        spinner.setAttribute("hidden", "");
        alert("Error de comunicación: " + error);
      });
  };

  cerrarModal = () => {
    this.setState({
     
      estadoSeleccion: "-1",
      tipoOganizacionSeleccion: "-1",
      
      entidadSeleccion: "-1",
      
      paisSeleccion: "-1",
      
      regionSeleccion: "-1",
      
      provinciaSeleccion: "-1",
     
      distritoSeleccion: "-1",
    });
    this.props.hidden(false);
  };

  render() {
    return (
      <>
        <section>
          <Modal
            visible={this.props.visible}
            width="60%"
            height="75%"
            align="center"
            effect="fadeInUp"
            onClickAway={() => this.cerrarModal()}
            style={{ height: "auto" }}
          >
            <div>
              <br></br>
              <h3
                align="center"
                style={{
                  color: "red",
                  fontWeight: "bold",
                  fontSize: "15px",
                  fontFamily: "Verdana",
                }}
              >
                EDITAR USUARIO
              </h3>
              <br></br>

              <div
                className="form-row"
                style={{ marginLeft: "20px", marginRight: "20px" }}
              >
                <div className="col">
                  <div className="form-group">
                    <label>Nombres</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Ingrese nombre"
                      value={this.state.usuario.nombres}
                      onChange={(e) =>
                        this.setState({
                          usuario: {
                            ...this.state.usuario,
                            nombres: e.target.value,
                          },
                        })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Organizacion</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Ingrese organizacion"
                      value={this.state.usuario.organizacion}
                      onChange={(e) =>
                        this.setState({
                          usuario: {
                            ...this.state.usuario,
                            organizacion: e.target.value,
                          },
                        })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Entidad</label>
                    <select
                      value={this.state.entidadSeleccion}
                      onChange={(e) =>
                        this.setState({
                          entidadSeleccion: e.target.value,
                        })
                      }
                      className="form-control"
                    >
                      <option value={"-1"}>Seleccione una opcion</option>
                      {this.state.entidad.map((valor, index) => (
                        <option key={valor.VALOR} value={valor.VALOR}>
                          {valor.TEXTO}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Fin de vigencia</label>
                    <input
                      type="date"
                      className="form-control"
                      placeholder="DD/MM/YYYY"
                      value={this.state.usuario.vigencia}
                      onChange={(e) =>
                        this.setState({
                          usuario: {
                            ...this.state.usuario,
                            vigencia: e.target.value,
                          },
                        })
                      }
                    />
                  </div>
                  <div className="form-row">
                    <div className="col-6">
                      <div className="form-group">
                        <label>Pais</label>
                        <select
                          value={this.state.paisSeleccion}
                          onChange={(e) => this.onChangePais(e.target.value)}
                          className="form-control"
                        >
                          <option value={"-1"}>Seleccione una opcion</option>
                          {this.state.pais.map((valor, index) => (
                            <option key={index} value={valor.VALOR}>
                              {valor.TEXTO}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="form-group">
                        <label>Region</label>
                        <select
                          value={this.state.regionSeleccion}
                          onChange={(e) => this.onChangeRegion(e.target.value)}
                          disabled={
                            this.state.paisSeleccion == "PE" ? false : true
                          }
                          className="form-control"
                        >
                          <option value={"-1"}>Seleccione una opcion</option>
                          {this.state.region.map((valor, index) => (
                            <option key={index} value={valor.VALOR}>
                              {valor.TEXTO}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="col">
                  <div className="form-group">
                    <label>Apellidos</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Ingrese apellidos"
                      value={this.state.usuario.apellidos}
                      onChange={(e) =>
                        this.setState({
                          usuario: {
                            ...this.state.usuario,
                            apellidos: e.target.value,
                          },
                        })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Tipo Organizacion</label>
                    <select
                      value={this.state.tipoOganizacionSeleccion}
                      onChange={(e) =>
                        this.setState({
                          tipoOganizacionSeleccion: e.target.value,
                        })
                      }
                      className="form-control"
                    >
                      <option value={"-1"}>Seleccione una opcion</option>
                      {this.state.tipoOganizacion.map((valor, index) => (
                        <option key={valor.VALOR} value={valor.VALOR}>
                          {valor.TEXTO}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-group">
                    <label>Correo Electronico</label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Ingrese Correo Electronico"
                      value={this.state.usuario.email}
                      onChange={(e) =>
                        this.setState({
                          usuario: {
                            ...this.state.usuario,
                            email: e.target.value,
                          },
                        })
                      }
                    />
                  </div>
                  <div className="form-group">
                    <label>Estado</label>
                    <select
                      value={this.state.estadoSeleccion}
                      onChange={(e) =>
                        this.setState({ estadoSeleccion: e.target.value })
                      }
                      className="form-control"
                    >
                      <option value={"-1"}>Seleccione una opcion</option>
                      {this.state.estado.map((valor, index) => (
                        <option key={valor.VALOR} value={valor.VALOR}>
                          {valor.TEXTO}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="form-row">
                    <div className="col-6">
                      <div className="form-group">
                        <label>Provincia</label>
                        <select
                          value={this.state.provinciaSeleccion}
                          onChange={(e) =>
                            this.onChangeProvincia(e.target.value)
                          }
                          disabled={
                            this.state.paisSeleccion == "PE" &&
                            this.state.regionSeleccion != "-1"
                              ? false
                              : true
                          }
                          className="form-control"
                        >
                          <option value={"-1"}>Seleccione una opcion</option>
                          {this.state.provincia.map((valor, index) => (
                            <option key={index} value={valor.VALOR}>
                              {valor.TEXTO}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <div className="col-6">
                      <div className="form-group">
                        <label>Distrito</label>
                        <select
                          value={this.state.distritoSeleccion}
                          onChange={(e) =>
                            this.setState({
                              distritoSeleccion: e.target.value,
                              usuario: {
                                ...this.state.usuario,
                                ubigeo: e.target.value,
                              },
                            })
                          }
                          disabled={
                            this.state.paisSeleccion == "PE" &&
                            this.state.regionSeleccion != "-1" &&
                            this.state.provinciaSeleccion != "-1"
                              ? false
                              : true
                          }
                          className="form-control"
                        >
                          <option value={"-1"}>Seleccione una opcion</option>
                          {this.state.distrito.map((valor, index) => (
                            <option key={index} value={valor.VALOR}>
                              {valor.TEXTO}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="form-row" style={{ marginTop: "20px" }}>
                <div className="col">
                  <div className="form-group" style={{ textAlign: "center" }}>
                    <button
                      style={{
                        fontWeight: "bold",
                        color: "white",
                        borderColor: "red",
                        width: "150px",
                        backgroundColor: "red",
                      }}
                      type="button"
                      id="FAD_cerrarModal"
                      onClick={() => this.cerrarModal()}
                    >
                      Cancelar
                    </button>
                    &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                    <button
                      style={{
                        fontWeight: "bold",
                        color: "white",
                        borderColor: "red",
                        width: "150px",
                        backgroundColor: "red",
                      }}
                      type="button"
                      id="FAD_actualizarEstado"
                      onClick={() => null}
                    >
                      Editar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </Modal>
        </section>
      </>
    );
  }
}
