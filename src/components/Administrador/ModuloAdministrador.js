import React from "react";
import {
  API_URL,
  FN_GENERA_AUDITORIA,
  FN_RECUPERA_TOKEN,
  GOOGLE_ANALYTICS_CODE,
  NP1ESTILOS,
  DOMINIO,
  TIPO_ESTADO,
} from "../../Constantes";
import FooterSesion from "../Comunes/FooterSesion";
import HeaderReportesB from "../Comunes/HeaderReportesB";
import MenuLateral from "../Comunes/MenuLateral";
import Filtro from "../Filtros/FiltroModuloAdministrador";
import ModalFechaVigencia from "../Modals/ModalFechaVigencia";
import ReactGA from "react-ga";
import axios from "axios";
import PaginacionMA from "../Comunes/PaginacionMA";
import Modal from "react-awesome-modal";
import $ from "jquery";
import Select from 'react-select';
import makeAnimated from 'react-select/animated';
import { fnRegistrarAuditoria } from '../Utils/helpers';

const animatedComponents = makeAnimated();
let cancelToken;

export default class ModuloAdministrador extends React.Component {
  constructor(props) {
    super(props);
    this.state = {
      estado: [],
      estadoSeleccion: "-1",
      estadoSeleccionInit: "-1",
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
        user: "",
        nombres: "",
        apellidos: "",
        organizacion: "",
        vigencia: "",
        email: "",
        ubigeo: "-1",
      },

      valoresFiltro: {
        estado: "",
        tipo: "T",
        vigencia: "T",
        usuario: "",
      },
      resultado: [],
      pageSize: 50,
      pageNumber: 1,
      visibleModalBloquear: false,
      visibleModalActivar: false,
      editarConEstado: false,
      flagListado: false,
      estadoUser: {
        correo: "",
        usuario: "",
        motivo: "",
      },
      visibleModalEditar: false,
      editar: {
        correo: "",
        usuario: "",
      },
      objUsuario: {},
      openModalTP: false,
      tipoUsuario: "",
      tipoNotificacion: "",
      listaNotificacionesMasiva: [],
      objResultData: {},
      addToVigencia: false,
      errorToVigencia: false,
      currentDate: null,
      licencias: [],
      fuentes: [],
      licencia: {
        licenciaId: "",
      },
      fuentesId: [],
      verLicenciasFuentes: ""
    };
  }

  componentDidMount() {
    var today = new Date();
    var currentDate = new Date();
    currentDate.setDate(today.getDate() + 1);
    this.setState({
      currentDate
    });


    this.comboEstado();
    this.comboTipoOrganizacion();
    this.comboEntidad();
    this.comboPais();
    this.fnListarLicencias();
    this.fnListarFuentes();

    document.body.className = "hold-transition sidebar-mini layout-fixed";

    var datosSession = FN_RECUPERA_TOKEN();

    if (datosSession.rol != "ADMIN") {
      window.location.href = "/noTieneAcceso";
    }

    if (datosSession == null) {
      alert("Sesión expirada, por favor vuelva a ingresar sus credenciales");
      window.location.href = "/login";
    } else {
      var vUSUARIO = datosSession.username;
      var vCODIGO_OPCION = "MODULO_ADMINITRADOR";
      var vCODIGO_PAGINA = "MODULO_ADMINISTRADOR";
      var vCODIGO_SUBPAGINA = "";

      let codigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
      ReactGA.initialize(codigoGoogleAnalytics);
      ReactGA.pageview(window.location.pathname + window.location.search + vUSUARIO);

      FN_GENERA_AUDITORIA(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);

      this.fnConsultarFiltros();
      this.fnListaNotificacionesMasivas();
      fnRegistrarAuditoria("MÓDULO ADMINISTRATIVO", "USUARIOS", "INGRESO", "");
    }
  }

  comboEstado = () => {
    const spinner = document.getElementById("spinner");
    spinner.removeAttribute("hidden");

    const url = `${API_URL}ModuloAdministrador/ConsultarCombo`;

    axios.post(url, {
      codigo: DOMINIO.find((x) => x.TEXTO == "EstadoUsuario").CODIGO
    })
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

    const url = `${API_URL}ModuloAdministrador/ConsultarCombo`;

    axios.post(url, {
      codigo: DOMINIO.find((x) => x.TEXTO == "TipoOrganizacion").CODIGO
    })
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

    axios.post(url)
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

    axios.post(url)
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

    axios.post(url)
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

    const url = `${API_URL}ModuloAdministrador/ComboProvincia`;

    axios.post(url,
      {
        codigoDepartamento: this.state.regionSeleccion
      })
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

    const url = `${API_URL}ModuloAdministrador/ComboDistrito`;

    axios.post(url, {
      codigoProvincia: this.state.provinciaSeleccion,
    })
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

  // cerrarModal = () => {
  //   this.habilitarButtonGuardarUsuario(false);
  //   window.$("#modalEditarUsuario").modal("hide");
  //   this.setState({
  //     estadoSeleccion: "-1",
  //     tipoOganizacionSeleccion: "-1",
  //     entidadSeleccion: "-1",
  //     paisSeleccion: "-1",
  //     regionSeleccion: "-1",
  //     provinciaSeleccion: "-1",
  //     distritoSeleccion: "-1",
  //     visibleModalEditar: false,
  //     estadoUser: {
  //       correo: "",
  //       usuario: "",
  //       motivo: "",
  //     }
  //   });
  // };


  cerrarModal = () => {
  this.habilitarButtonGuardarUsuario(false);
  window.$("#modalEditarUsuario").modal("hide");
  this.setState({
    estadoSeleccion: "-1",
    tipoOganizacionSeleccion: "-1",
    entidadSeleccion: "-1",
    paisSeleccion: "-1",
    regionSeleccion: "-1",
    provinciaSeleccion: "-1",
    distritoSeleccion: "-1",
    visibleModalEditar: false,
    fuentesId: [], // 💡 agregar esto
    licencia: { licenciaId: "" }, // 💡 limpiar también esto
    estadoUser: {
      correo: "",
      usuario: "",
      motivo: "",
    }
  });
};


  habilitarButtonGuardarUsuario = (isDisabled) => {
    if (isDisabled == true) {
      document.getElementById("btnGuardarEditarUsuario").disabled = true;
      document.getElementById("btnGuardarEditarUsuario").style.backgroundColor = "#AA0000";
    } else {
      document.getElementById("btnGuardarEditarUsuario").disabled = false;
      document.getElementById("btnGuardarEditarUsuario").style.backgroundColor = "red";
    }
  }

  // abrirModalEditar = (item) => {
  //   $("#div_alertas").addClass("oculto");
  //   this.habilitarButtonGuardarUsuario(false);
  //   this.setState({
  //     estadoSeleccion: "-1",
  //     tipoOganizacionSeleccion: "-1",
  //     entidadSeleccion: "-1",
  //     paisSeleccion: "-1",
  //     regionSeleccion: "-1",
  //     provinciaSeleccion: "-1",
  //     distritoSeleccion: "-1",
  //     visibleModalEditar: true,
  //     objUsuario: item,

  //   });
  //   this.onChangePais(item.CODIGOPAIS);
  //   this.onChangeRegion(item.CODIGODEPARTAMENTO);
  //   this.onChangeProvincia(item.CODIGOPROVINCIA);
  //   //FECHA_APROBACION

  //   this.setState({
  //     estadoSeleccion: item.COD_ESTADO,
  //     estadoSeleccionInit: item.COD_ESTADO,
  //     tipoOganizacionSeleccion: item.TIPOORGANIZACION.toUpperCase(),
  //     entidadSeleccion: item.ENTIDAD_ID,

  //     paisSeleccion: item.CODIGOPAIS,
  //     regionSeleccion: item.CODIGODEPARTAMENTO,
  //     provinciaSeleccion: item.CODIGOPROVINCIA,
  //     distritoSeleccion: item.CODIGODISTRITO,
  //     visibleModalEditar: true,
  //     objUsuario: item,
  //     usuario: {
  //       user: item.USUARIO,
  //       nombres: item.NOMBRES,
  //       apellidos: item.APELLIDOS,
  //       email: item.CORREO,
  //       organizacion: item.ORGANIZACION,
  //       vigencia: item.USUA_FECHACADUCIDAD.replaceAll('/', '-'),
  //     },
  //     estadoUser: {
  //       correo: item.CORREO,
  //       usuario: item.NOMBRECOMPLETO,
  //       motivo: "",
  //     },
  //     verLicenciasFuentes: item.AUTENTICACION
  //   });

  //   if (item.AUTENTICACION == "I") {
  //     const urlFuente = `${API_URL}fuente/obtener/asignados?usuario=${item.CORREO}`;

  //     axios.get(urlFuente)
  //       .then((data) => {
  //         if(data.data != null){
  //           let newFuentes = [];

  //           data.data.forEach(item => {
  //             if(item.Tipo == "PRIVADO"){
  //               let fuent = {
  //                 value: item.IdFuente,
  //                 label: item.Nombre
  //               };

  //               newFuentes.push(fuent);               
  //             }
  //           });
          
  //           this.setState({ fuentesId: newFuentes }, () => {
  //             // ✅ Solo abrimos el modal después de tener los datos
  //             this.setState({ visibleModalEditar: true }, () => {
  //               window.$("#modalEditarUsuario").modal("show");
  //             });
  //           });

  //         }
          
  //       })
  //       .catch(function (error) {
  //         alert('Error de comunicación: ' + error);
  //       });

  //       const urlLicencia = `${API_URL}user/ObtenerLicencia`;

  //       axios.post(urlLicencia, 
  //         {
  //             "CorreoElectronico": item.CORREO
  //         }
  //         , { headers: { 'Accept': 'application/json' } })
  //         .then((data) => {
  //             if(data.data != null){
  //               this.setState({
  //                 licencia: {
  //                   licenciaId: data.data.EmailLicencia == null ? "" : data.data.EmailLicencia,
  //                 }
  //               });
  //             }
  //             else{
  //               this.state({
  //                 licencias: [],
  //               });
  //             }
  //         })
  //         .catch((error) => {
  //             alert("Error de comunicación: " + error);
  //         });
  //   }

  //   window.$("#modalEditarUsuario").modal("show");
  // };

  //   componentDidUpdate(prevProps, prevState) {
  //   if (prevState.fuentesId.length === 0 && this.state.fuentesId.length > 0) {
  //     this.forceUpdate(); // Obliga a React a re-renderizar
  //   }
  // }

  abrirModalEditar = (item) => {
    $("#div_alertas").addClass("oculto");
    this.habilitarButtonGuardarUsuario(false);

    // Paso 1: setState con datos del usuario, sin abrir modal aún
    this.setState({
      estadoSeleccion: "-1",
      tipoOganizacionSeleccion: "-1",
      entidadSeleccion: "-1",
      paisSeleccion: "-1",
      regionSeleccion: "-1",
      provinciaSeleccion: "-1",
      distritoSeleccion: "-1",
      objUsuario: item,
      usuario: {
        user: item.USUARIO,
        nombres: item.NOMBRES,
        apellidos: item.APELLIDOS,
        email: item.CORREO,
        organizacion: item.ORGANIZACION,
        vigencia: item.USUA_FECHACADUCIDAD.replaceAll('/', '-'),
      },
      estadoUser: {
        correo: item.CORREO,
        usuario: item.NOMBRECOMPLETO,
        motivo: "",
      },
      verLicenciasFuentes: item.AUTENTICACION
    }, () => {
      // Paso 2: Cargar datos dependientes
      this.onChangePais(item.CODIGOPAIS);
      this.onChangeRegion(item.CODIGODEPARTAMENTO);
      this.onChangeProvincia(item.CODIGOPROVINCIA);

      if (item.AUTENTICACION == "I") {
        const urlFuente = `${API_URL}fuente/obtener/asignados?usuario=${item.CORREO}`;
        axios.get(urlFuente)
          .then((data) => {
            if (data.data != null) {
              const newFuentes = data.data
                .filter(f => f.Tipo === "PRIVADO")
                .map(f => ({ value: f.IdFuente, label: f.Nombre }));

              // Paso 3: setState con fuentes y abrir modal solo después
              this.setState({ fuentesId: newFuentes }, () => {
                // último paso
                this.setState({
                  estadoSeleccion: item.COD_ESTADO,
                  estadoSeleccionInit: item.COD_ESTADO,
                  tipoOganizacionSeleccion: item.TIPOORGANIZACION.toUpperCase(),
                  entidadSeleccion: item.ENTIDAD_ID,
                  paisSeleccion: item.CODIGOPAIS,
                  regionSeleccion: item.CODIGODEPARTAMENTO,
                  provinciaSeleccion: item.CODIGOPROVINCIA,
                  distritoSeleccion: item.CODIGODISTRITO,
                  visibleModalEditar: true
                }, () => {
                  window.$("#modalEditarUsuario").modal("show");

// console.log("fuentesId:", this.state.fuentesId);
// console.log("fuentes:", this.state.fuentes);
  
                });
              });
            }
          })
          .catch((error) => {
            alert("Error de comunicación: " + error);
          });

        const urlLicencia = `${API_URL}user/ObtenerLicencia`;
        axios.post(urlLicencia, { CorreoElectronico: item.CORREO })
          .then((data) => {
            if (data.data != null) {
              this.setState({
                licencia: {
                  // licenciaId: data.data.EmailLicencia ?? ""
                  licenciaId: data.data.EmailLicencia != null ? data.data.EmailLicencia : ""
                }
              });
            }
          })
          .catch((error) => {
            alert("Error de comunicación: " + error);
          });
      } else {
        // Si no es "I", igual abrir modal
        this.setState({
          estadoSeleccion: item.COD_ESTADO,
          estadoSeleccionInit: item.COD_ESTADO,
          tipoOganizacionSeleccion: item.TIPOORGANIZACION.toUpperCase(),
          entidadSeleccion: item.ENTIDAD_ID,
          paisSeleccion: item.CODIGOPAIS,
          regionSeleccion: item.CODIGODEPARTAMENTO,
          provinciaSeleccion: item.CODIGOPROVINCIA,
          distritoSeleccion: item.CODIGODISTRITO,
          visibleModalEditar: true
        }, () => {
          window.$("#modalEditarUsuario").modal("show");
        });
      }
    });
  };


  fnGuardar = () => {
    if (this.state.estadoSeleccion != this.state.estadoSeleccionInit) {
      if (this.state.estadoSeleccion == TIPO_ESTADO.ACTIVO) {
        this.setState({
          editarConEstado: true,
          visibleModalActivar: true,
        });
      }
      if (this.state.estadoSeleccion == TIPO_ESTADO.BLOQUEADO) {
        window.$("#modalBloquearUsuario").modal("show");
        this.setState({
          editarConEstado: true,
          visibleModalBloquear: true,
        })
      }
    } else {
      this.setState({
        editarConEstado: false,
      })
      this.EditarUsuario();
    }
  }

  fnGuardarCambiosUsuario = () => {
    let mensaje = "";

    if (this.state.entidadSeleccion === '-1' || this.state.entidadSeleccion === "") {
      mensaje = mensaje + "<li>Debe seleccionar una entidad</li>";
    }

    if(mensaje.length > 0){
      $("#div_alertas").removeClass("oculto");
      $("#spn_alertas_registro").html(mensaje);
      this.habilitarButtonGuardarUsuario(false);
    }else{
      $("#div_alertas").addClass("oculto");
      this.fnGuardar();
    }
  }

  fnGuardarCambiosUsuarioListado = (estado) => {

    if (estado == TIPO_ESTADO.ACTIVO) {
      this.setState({
        visibleModalActivar: true,
        flagListado: true,
      });
    }
    if (estado == TIPO_ESTADO.BLOQUEADO) {
      window.$("#modalBloquearUsuario").modal("show");
      this.setState({
        visibleModalBloquear: true,
        flagListado: true,
      })
    }

  }

  handleChangeVigencia = (IX) => {
    var updatedList = [...this.state.resultado];
    const index = updatedList.map(i => i.INDICE).indexOf(IX.INDICE);

    updatedList[index].FlagVigencia = updatedList[index].FlagVigencia == undefined ? true : !updatedList[index].FlagVigencia

    this.setState({
      resultado: updatedList
    });
  };

  showModalVigencia = () => {

    var today = new Date();
    var currentDate = new Date();
    currentDate.setDate(today.getDate() + 1);


    this.setState(prevState => ({
      addToVigencia: !prevState.addToVigencia,
      currentDate
    }));
  }

  setModalVigencia = (fecha) => {
    this.setState({
      currentDate: fecha
    });
  }

  handleUpdateVigencia = async (FECHA) => {
    const spinner = document.getElementById("spinner");
    spinner.removeAttribute("hidden");
    
    if (FECHA == "" || FECHA == null) {
      this.setState({
        errorToVigencia: true
      });
      return;
    }
    this.setState({
      addToVigencia: false,
      errorToVigencia: false
    });

    const url = `${API_URL}user/RegistrarCaducidad`;
    var updatedList = [...this.state.resultado];
    updatedList = updatedList.filter(x => x.FlagVigencia);
    let x = 0;
    let message = 'Se actualizó correctamente la vigencia.';
    for (var i = 0; i <= updatedList.length - 1; i++) {
      x++;
      await axios.post(url, {
        CorreoElectronico: updatedList[i].CORREO,
        FechaVigencia: FECHA
      })
        .then((res) => res.data)
        .then((data) => {

        })
        .catch((error) => {
          spinner.setAttribute("hidden", "");
          // alert("Error de comunicación: " + error);
        });
    }

    setTimeout(() => {
      this.fnConsultarFiltros();
      if (x > 0) {
        alert(message);
      };
    }, (updatedList.length - 1) / 2 * 1000);

  };

  EditarUsuario = () => {
    var datosSession = FN_RECUPERA_TOKEN();

    let dataUser = {
      usuario: this.state.usuario.user,
      nombres: this.state.usuario.nombres,
      apellidos: this.state.usuario.apellidos,
      organizacion: this.state.usuario.organizacion,
      tipoOrganizacion: this.state.tipoOganizacionSeleccion,
      entidadId: this.state.entidadSeleccion,
      correo: this.state.usuario.email,
      vigencia: this.state.usuario.vigencia,
      estado: this.state.estadoSeleccion,
      codigoPais: this.state.paisSeleccion,
      codigoDepartameto: this.state.regionSeleccion,
      codigoProvincia: this.state.provinciaSeleccion,
      codigoDistrito: this.state.distritoSeleccion,
      codigoUsuario: datosSession.codigoUsuario
    };

    if (this.state.estadoSeleccion == TIPO_ESTADO.BLOQUEADO) {
      dataUser.vigencia = new Date();
    }
    if (this.state.usuario.vigencia == '') {
      dataUser.vigencia = new Date();
    }

    const url = `${API_URL}ModuloAdministrador/EditarUsuario`;

    const spinner = document.getElementById("spinner");
    spinner.removeAttribute('hidden');

    axios.post(url,
      {
        usuario: dataUser.usuario,
        nombres: dataUser.nombres,
        apellidos: dataUser.apellidos,
        organizacion: dataUser.organizacion,
        tipoOrganizacion: dataUser.tipoOrganizacion,
        correo: dataUser.correo,
        vigencia: dataUser.vigencia,
        estado: dataUser.estado,
        codigoPais: dataUser.codigoPais,
        codigoDepartamento: dataUser.codigoDepartameto,
        codigoProvincia: dataUser.codigoProvincia,
        codigoDistrito: dataUser.codigoDistrito,
        entidadId: dataUser.entidadId,
        codigoUsuario: dataUser.codigoUsuario
      }
      , { headers: { 'Accept': 'application/json' } })
      .then((datos) => {
        this.setState({
          ListaResultados: datos.data.vResult
        });

        if (this.state.ListaResultados.length > 0) {
          var sCodigoError = this.state.ListaResultados[0].CODIGO_ERROR;
          var sMensajaError = this.state.ListaResultados[0].MENSAJE_ERROR;
          alert(sMensajaError);
        }
        else {
          alert("Ocurrio un error...");
        }

        if(this.state.verLicenciasFuentes == "I"){
          this.fnGuardarFuentes(datosSession.codigoUsuario);
          this.fnGuardarLicencia(datosSession.codigoUsuario);
        }

        this.fnConsultarFiltros('');
        spinner.setAttribute('hidden', '');
        this.cerrarModal();
        this.habilitarButtonGuardarUsuario(false);
      })
      .catch(function (error) {
        spinner.setAttribute('hidden', '');
        alert('Error de comunicación: ' + error);
        this.fnConsultarFiltros('');
        this.cerrarModal();
        this.habilitarButtonGuardarUsuario(false);
      });
  }

  fnGuardarFuentes = (codigoUsuario) =>{
    let correoUsuario = this.state.usuario.email;
    let fuentes = this.state.fuentesId;
    const url = `${API_URL}fuente/registrar/usuario`;

    axios.post(url,
      {
        fuentes: fuentes,
        usuario: correoUsuario,
        UsuarioRegistro: codigoUsuario
      }
      , { headers: { 'Accept': 'application/json' } })
      .then((datos) => {
      })
      .catch(function (error) {
        alert('Error de comunicación: ' + error);
      });
  }

  fnGuardarLicencia = (codigoUsuario) => {
    let correoUsuario = this.state.usuario.email;
    const url = `${API_URL}user/ActualizarLicencia`;

    axios.post(url,
      {
        Licencia: this.state.licencia.licenciaId,
        Usuario: correoUsuario,
        UsuarioRegistro: codigoUsuario
      }
      , { headers: { 'Accept': 'application/json' } })
      .then((datos) => {
      })
      .catch(function (error) {
        alert('Error de comunicación: ' + error);
      });
  }

  fnConsultarFiltros = () => {
    const spinner = document.getElementById("spinner");
    spinner.removeAttribute("hidden");

    const url = `${API_URL}ModuloAdministrador/Listar`;
    axios
      .post(url,
        {
          estado: this.state.valoresFiltro.estado,
          tipo: this.state.valoresFiltro.tipo,
          vigencia: this.state.valoresFiltro.vigencia,
          usuario: this.state.valoresFiltro.usuario.trim(),
          pagenumber: this.state.pageNumber,
          pagesize: this.state.pageSize,
        })
      .then((res) => res.data)
      .then((data) => {
        this.setState(
          {
            resultado: [],
          },
          () => {
            this.setState({ resultado: data.vResult });
          }
        );

        spinner.setAttribute("hidden", "");
        window.scrollTo({ top: 0, behavior: "smooth" })
      })
      .catch((error) => {
        spinner.setAttribute("hidden", "");
        alert("Error de comunicación: " + error);
      });


  };

  fnListaNotificacionesMasivas = () => {
      if (typeof cancelToken != typeof undefined) {
          //console.log("Operation canceled due to new request.")
          cancelToken.cancel("Operation canceled due to new request.")
      }
      cancelToken = axios.CancelToken.source()

      const url = `${API_URL}Comunes/ListarParametros`;

      axios.post(url,
          {
              cancelToken: cancelToken.token,
              Criterio: "",
              Tipo: 8,
          }
          , { headers: { 'Accept': 'application/json' } })
          .then((datos) => {
              this.setState({
                listaNotificacionesMasiva: datos.data.vResult
              });
          })
          .catch(function (error) {
              alert('Error de comunicación: ' + error);
          });
  };

  fnGenerarNotificacion = () => {
    let mensaje = "";
    
    if (this.state.tipoUsuario === "") {
      mensaje = mensaje + "Seleccione un tipo de usuario\n";
    } 
    
    if (this.state.tipoNotificacion === "") {
      mensaje = mensaje + "Seleccione un tipo de notificación\n";
    } 
    
    if(mensaje.length > 0 ){
      alert(mensaje);
      return;
    }
    else {
      const url = `${API_URL}Comunes/GenerarEnvioCorreoMasivo`;

      document.getElementById("BTN_ENVIARCORREO").disabled = true;
      document.getElementById("BTN_ENVIARCORREO").style.backgroundColor = "#AA0000";
      const spinner = document.getElementById("spinner");
      spinner.removeAttribute('hidden');

      axios.post(url,
        {
          Tipo: this.state.tipoUsuario,
          Notificacion: this.state.tipoNotificacion
        }
        , { headers: { 'Accept': 'application/json' } })
        .then((datos) => {
          document.getElementById("BTN_ENVIARCORREO").disabled = false;
          document.getElementById("BTN_ENVIARCORREO").style.backgroundColor = "red";
          spinner.setAttribute('hidden', '');
          this.setState({
            ListaResultados: datos.data.vResult
          });
          if (this.state.ListaResultados.length > 0) {
            var sCodigoError = this.state.ListaResultados[0].CODIGO_ERROR;
            var sMensajaError = this.state.ListaResultados[0].MENSAJE_ERROR;
            alert(sMensajaError);
          }
          else {
            alert("Ocurrio un error...");
          }
          this.cerrarModalTipo();
        })
        .catch(function (error) {
          spinner.setAttribute('hidden', '');
          document.getElementById("BTN_ENVIARCORREO").disabled = false;
          document.getElementById("BTN_ENVIARCORREO").style.backgroundColor = "red";
          alert('Error de comunicación: ' + error);
          this.cerrarModalTipo();
        });
    }

  };

  fnOnChangeEstado = (data) => {
    this.setState({ valoresFiltro: data, pageNumber: 1 }, () => {
      this.fnConsultarFiltros();
    });
  };

  actualizarPageNumber = (e) => {
    this.setState({ pageNumber: e }, () => {
      this.fnConsultarFiltros();
    });
  };

  actualizarPageSize = (e) => {
    this.setState({ pageSize: e }, () => {
      this.fnConsultarFiltros();
    });
  };

  cerrarModalBloqueo = () => {
    window.$("#modalBloquearUsuario").modal("hide");
    let estadoUser = this.state.estadoUser;
    estadoUser.motivo = "";
    this.setState({
      visibleModalBloquear: false,
      flagListado: false,
      estadoUser: estadoUser,
    });
    this.habilitarButtonGuardarUsuario(false);
  };

  cerrarModalActivar = () => {
    this.habilitarButtonGuardarUsuario(false);
    this.setState({
      visibleModalActivar: false,
      flagListado: false,
    });
  };

  cerrarModalTipo = () => {
    this.setState({
      openModalTP: false,
      tipoUsuario: '',
      tipoNotificacion: ""
    });
  };

  AbrirModalTipo = () => {
    this.setState({
      openModalTP: true,
      tipoUsuario: '',
      tipoNotificacion: ""
    });
  };

  cerrarModalEditar = (valor) => {
    this.setState({
      visibleModalEditar: valor,
    });
  };

  fragmentOpciones = (opcion, correo, usuario, item) => {
    var datosEstado = {
      correo: correo,
      usuario: usuario,
      motivo: "",
    };

    var datosEditar = {
      item
    };

    if (opcion == 1) {
      return (
        <React.Fragment>
          <a
            style={{ marginRight: "8px" }}
            onClick={() => {
              this.setState({ objUsuario: item });
              this.setState({ editar: item }, () =>
                this.setState({ visibleModalEditar: true })
              )
            }

            }
          >
            <i className="far fa-edit fa-2x"></i>
          </a>
          <a
            onClick={() => {
              window.$("#modalBloquearUsuario").modal("show");
              this.setState({ visibleModalBloquear: true, estado: datosEstado })
            }
            }
          >
            <i className="far fa-check-square fa-2x"></i>
          </a>
        </React.Fragment>
      );
    } else if (opcion == 2) {
      return (
        <React.Fragment>
          <a
            style={{ marginRight: "8px" }}
            onClick={() =>
              this.setState({ editar: item }, () => {
                this.setState({ objUsuario: item });
                this.setState({ visibleModalEditar: true })
              }

              )
            }
          >
            <i className="far fa-edit fa-2x"></i>
          </a>
          <a
            onClick={() =>
              this.setState({ visibleModalActivar: true, estado: datosEstado })
            }
          >
            <i className="far fa-square fa-2x"></i>
          </a>
        </React.Fragment>
      );
    } else {
      return (
        <React.Fragment>
          <a
            style={{ marginRight: "8px" }}
            onClick={() =>
              this.setState({ editar: item }, () =>
                this.setState({ visibleModalEditar: true })
              )
            }
          >
            <i className="far fa-edit"></i>
          </a>
          <a
            onClick={() => {
              window.$("#modalBloquearUsuario").modal("show");
              this.setState({ visibleModalBloquear: true, estado: datosEstado })
            }

            }
            style={{ marginRight: "8px" }}
          >
            <i className="far fa-check-square"></i>
          </a>
          <a
            onClick={() =>
              this.setState({ visibleModalActivar: true, estado: datosEstado })
            }
          >
            <i className="far fa-square"></i>
          </a>
        </React.Fragment>
      );
    }
  };

  fnActualizarEstado = (correo, usuario, estado, motivo, isEditDataUser) => {
    const url = `${API_URL}ModuloAdministrador/CambiarEstado`;

    const spinner = document.getElementById("spinner");
    spinner.removeAttribute("hidden");

    axios.post(url,
      {
        correo: correo,
        usuario: usuario,
        estado: estado,
        motivo: motivo,
      }
      , { headers: { 'Accept': 'application/json' } })
      .then((datos) => {
        window.$("#modalBloquearUsuario").modal("hide");
        this.setState({
          visibleModalBloquear: false,
          visibleModalActivar: false,
          estadoUser: { correo: "", usuario: "", motivo: "" },
        });
        this.fnConsultarFiltros();
        spinner.setAttribute('hidden', '');
        if (this.state.editarConEstado) {
          this.EditarUsuario();
        }

        if (this.state.flagListado) {
          var sMensajaError = datos.data.vResult.MENSAJE_RESPUESTA;
          alert(sMensajaError);
        }
        document.getElementById("btnBloquearUsuario").disabled = false;
        document.getElementById("btnBloquearUsuario").style.backgroundColor = "red";

        document.getElementById("btnActivarUsuario").disabled = false;
        document.getElementById("btnActivarUsuario").style.backgroundColor = "red";

        this.habilitarButtonGuardarUsuario(false);

        this.setState({
          flagListado: false,
          estadoUser: {
            motivo: "",
          }
        })
      })
      .catch(function (error) {
        spinner.setAttribute('hidden', '');
        alert('Error de comunicación: ' + error);
        window.$("#modalBloquearUsuario").modal("hide");
        this.setState({
          visibleModalBloquear: false,
          visibleModalActivar: false,
          flagListado: false,
          estadoUser: {
            motivo: "",
          }
        });
        if (this.state.editarConEstado) {
          this.EditarUsuario();
        }

        document.getElementById("btnBloquearUsuario").disabled = false;
        document.getElementById("btnBloquearUsuario").style.backgroundColor = "red";

        document.getElementById("btnActivarUsuario").disabled = false;
        document.getElementById("btnActivarUsuario").style.backgroundColor = "red";

        this.habilitarButtonGuardarUsuario(false);
      });
  };

  fncloseModalEdit = () => {
  };

  fnSeleccionarTipoUsuario = (e) => {
    this.setState({
      tipoUsuario: e.target.value
    })
  }

  fnSeleccionarNotificacion = (e) => {
    this.setState({
      tipoNotificacion: e.target.value
    })
  }

  fnListarLicencias = () => {
    const url = `${API_URL}licencia`;
    axios.post(url, 
        {
            "Activo": "SI",
            "Tipo": ""
        }
        , { headers: { 'Accept': 'application/json' } })
        .then((data) => {
            if(data.data.Licencias != null){
              this.setState({
                licencias: data.data.Licencias
              });
            }
            else{
              this.state({
                licencias: [],
              });
            }
        })
        .catch((error) => {
            alert("Error de comunicación: " + error);
        });
  }

  fnListarFuentes = () => {
    const url = `${API_URL}fuente/listar`;
    axios.post(url, 
        {
            "Estado": "",
            "Categoria": "",
            "Tipo": "PRIVADO"
        }
        , { headers: { 'Accept': 'application/json' } }
    )
        .then((data) => {
            if(data.data.Fuentes != null){
                let newFuentes = [];

                data.data.Fuentes.forEach(fuente => {
                  let fuent = {
                    value: fuente.IdFuente,
                    label: fuente.Nombre
                  };

                  newFuentes.push(fuent);
                });

                this.setState({
                    fuentes: newFuentes,
                });
            }
            else{
                this.setState({
                    fuentes: [],
                });
            }
        })
        .catch((error) => {
            alert("Error de comunicación: " + error);
        });
  }

  handleChangeSelect = (e) => {
    this.setState({
      fuentesId: e
    });
  }

  render() {
    return (
      <React.Fragment>
        <HeaderReportesB />
        <MenuLateral />
        {/* MODAL SELECCIONAR TIPO */}
        <Modal visible={this.state.openModalTP} width="700" height="300" align="center" effect="fadeInUp" onClickAway={() => this.fncloseModalEdit()}>
          <div className="container">
            <br></br>
            <h2 align="center" style={{ color: 'red', fontWeight: 'bold', fontSize: '15px' }}>Enviar Notificación</h2>
            <br></br>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <label className="col-sm-3 col-form-label"><span className="label-red">Tipo de usuario</span></label>
              <div className="col-sm-4">
                <select name="CMB_TipoUsuario" id="CMB_TipoUsuario" value={this.state.tipoUsuario} className="form-control" onChange={this.fnSeleccionarTipoUsuario}>
                  <option value="">Seleccione</option>
                  <option value="A">Ambos</option>
                  <option value="I">Interno</option>
                  <option value="E">Externo</option>
                </select>
              </div>
            </div>
            <div style={{ display: "flex", justifyContent: "center" }}>
              <label className="col-sm-3 col-form-label"><span className="label-red">Tipo de notificación</span></label>
              <div className="col-sm-4">
                <select name="CMB_TipoNotificacion" id="CMB_TipoNotificacion" value={this.state.tipoNotificacion} className="form-control" onChange={this.fnSeleccionarNotificacion}>
                  <option value="">Seleccione</option>
                  {this.state.listaNotificacionesMasiva.map((registro, index) => <option key={index} value={registro.PARAMETROID}>{registro.CODIGO}</option>)}
                </select>
              </div>
            </div>
            <br />
            <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
              <label>
                <b className="label-red">Esta notificación será enviada a todos los usuarios activos</b>
              </label>
            </div>
            <br />
            <br />
            <div>
              <table align="center">
                <tbody>
                  <tr>
                    <td>
                      <button style={{ borderRadius: '100px', fontWeight: 'bold', color: 'white', borderColor: 'red', width: '150px', backgroundColor: 'red' }} type="button" id="BTN_ENVIARCORREO" onClick={() => this.fnGenerarNotificacion()}>
                        Enviar
                      </button>
                      &nbsp;&nbsp;&nbsp;&nbsp;
                    </td>
                    <td>
                      &nbsp;&nbsp;&nbsp;&nbsp;
                      <button style={{ borderRadius: '100px', fontWeight: 'bold', color: 'white', borderColor: 'red', width: '150px', backgroundColor: 'red' }} type="button" id="FAD_actualizarEstado" onClick={() => this.cerrarModalTipo()}>
                        Cancelar
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </Modal>
        {/* FIN */}
        {/*////////////////////////////////// INICIO - MODAL EDITAR ////////////////////////////////*/}
        <section>
          <div className="modal fade" id="modalEditarUsuario" data-backdrop="static" data-keyboard="false" tabIndex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div className="modal-dialog modal-lg" role="document">
              <div className="modal-content">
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
                        <label>Organización</label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Ingrese Organización"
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
                          <option value={"-1"}>Seleccione una opción</option>
                          {this.state.entidad.map((valor, index) => (
                            <option key={valor.VALOR} value={valor.VALOR}>
                              {valor.TEXTO}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Fin de vigencia</label>
                        {
                          this.state.estadoSeleccion == '2' ? (
                            <input
                              disabled
                              type="date"
                              className="form-control"
                              placeholder="DD/MM/YYYY"
                            />
                          ) : (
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
                          )
                        }

                      </div>
                      <div className="form-row">
                        <div className="col-6">
                          <div className="form-group">
                            <label>País</label>
                            <select
                              value={this.state.paisSeleccion}
                              onChange={(e) => this.onChangePais(e.target.value)}
                              className="form-control"
                            >
                              <option value={"-1"}>Seleccione una opción</option>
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
                            <label>Región</label>
                            <select
                              value={this.state.regionSeleccion}
                              onChange={(e) => this.onChangeRegion(e.target.value)}
                              disabled={
                                this.state.paisSeleccion == "PE" ? false : true
                              }
                              className="form-control"
                            >
                              <option value={"-1"}>Seleccione una opción</option>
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
                        <label>Tipo Organización</label>
                        <select
                          value={this.state.tipoOganizacionSeleccion}
                          onChange={(e) =>
                            this.setState({
                              tipoOganizacionSeleccion: e.target.value,
                            })
                          }
                          className="form-control"
                        >
                          <option value={"-1"}>Seleccione una opción</option>
                          {this.state.tipoOganizacion.map((valor, index) => (
                            <option key={valor.VALOR} value={valor.TEXTO}>
                              {valor.TEXTO}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="form-group">
                        <label>Correo Electrónico</label>
                        <input
                          disabled
                          type="text"
                          className="form-control"
                          placeholder="Ingrese Correo Electrónico"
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
                            this.setState({ flagListado: false, estadoSeleccion: e.target.value })
                          }
                          className="form-control"
                        >
                          {
                            this.state.estadoSeleccion == '0' ?
                              this.state.estado.map((valor, index) => (
                                <option key={valor.VALOR} value={valor.COMBO_ID}>
                                  {valor.TEXTO}
                                </option>
                              ))
                              :
                              this.state.estado.filter(item => item.VALOR != '0').map((valor, index) => (
                                <option key={valor.VALOR} value={valor.COMBO_ID}>
                                  {valor.TEXTO}
                                </option>
                              ))
                          }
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
                              <option value={"-1"}>Seleccione una opción</option>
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
                              <option value={"-1"}>Seleccione una opción</option>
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
                  <br/>
                  <div style={{ marginLeft: "20px", marginRight: "20px" }} hidden={this.state.verLicenciasFuentes != "I"}>
                    <h3
                      align="left"
                      style={{
                        color: "red",
                        fontWeight: "bold",
                        fontSize: "14px",
                        fontFamily: "Verdana",
                        marginLeft: "-5px"
                      }}
                    >
                      AGREGAR LICENCIA
                    </h3>
                    <div className="form-row">
                      <div className="form-group" style={{width: "100%"}}>
                        <label>Licencia power BI</label>
                        <select id='cmbLicencia' 
                                className="form-control" 
                                value={this.state.licencia.licenciaId}
                                onChange={(e) =>
                                  this.setState({
                                    licencia:{
                                      ...this.state.licencia,
                                      licenciaId: e.target.value
                                    }
                                  })
                                }>
                          <option value="">Seleccione una opción</option>
                          {this.state.licencias.map((valor, index) => (
                              <option key={index} value={valor.EmailLicencia}>{valor.EmailLicencia}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                  </div>
                  <br/>
                  <div style={{ marginLeft: "20px", marginRight: "20px" }} hidden={this.state.verLicenciasFuentes != "I"}>
                    <h3
                      align="left"
                      style={{
                        color: "red",
                        fontWeight: "bold",
                        fontSize: "14px",
                        fontFamily: "Verdana",
                        marginLeft: "-5px"
                      }}
                    >
                      AGREGAR FUENTE DE INFORMACIÓN
                    </h3>
                    <div className="form-row">
                      <div className="form-group" style={{width: "100%"}}>
                        <label>Fuentes de información</label>
                        <Select  style={{ minHeight: "100px" }}   
                          id="cmbFuente"
                          closeMenuOnSelect={false}
                          // components={animatedComponents} //disbled by jorge@exp
                          value={this.state.fuentesId}
                          placeholder="Seleccione una opción"
                          isMulti
                          options={this.state.fuentes}
                          onChange={this.handleChangeSelect}
                          
                      />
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
                          id="btnGuardarEditarUsuario"
                          onClick={() => {
                            this.habilitarButtonGuardarUsuario(true);
                            this.fnGuardarCambiosUsuario();
                          }}
                        >
                          Guardar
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
                          id="FAD_cerrarModal"
                          onClick={() => this.cerrarModal()}
                        >
                          Cancelar
                        </button>
                      </div>
                    </div>
                  </div>
                  <div id="div_alertas" className="oculto">
                    <br />
                    <div className="alert alert-warning" role="alert">
                      <strong>Alerta!</strong> Corregir los siguientes datos:
                      <br />
                      <span id="spn_alertas_registro"></span>
                    </div>
                  </div>
                  <br />
                </div>
              </div>
            </div>
          </div>
        </section>
        {/*////////////////////////////////// INICIO - MODAL ACTIVAR ////////////////////////////////*/}
        <section>
          <Modal
            visible={this.state.visibleModalActivar}
            width="500"
            height="180"
            align="center"
            effect="fadeInUp"
            onClickAway={() => this.cerrarModalActivar()}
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
                ACTIVAR USUARIO
              </h3>
              <br></br>

              <div style={{ display: "flex", justifyContent: "center" }} className="form-row">
                <label
                  style={{
                    fontSize: "12px",
                    fontFamily: "Verdana",
                  }}
                >
                  ¿Está seguro que desea activar el usuario?
                </label>
              </div>
              <br />
              <div
                style={{ display: "flex", justifyContent: "center", width: "100%" }}
              >
                <button
                  style={{
                    fontWeight: "bold",
                    color: "white",
                    borderColor: "red",
                    width: "150px",
                    backgroundColor: "red",
                  }}
                  type="button"
                  id="btnActivarUsuario"
                  onClick={() => {
                    this.disabled = true;
                    document.getElementById("btnActivarUsuario").disabled = true;
                    document.getElementById("btnActivarUsuario").style.backgroundColor = "#AA0000";
                    this.fnActualizarEstado(
                      this.state.estadoUser.correo,
                      this.state.estadoUser.usuario,
                      "1",
                      "",
                      true
                    );
                  }
                  }
                >
                  Activar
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
                  id="FAD_cerrarModal"
                  onClick={() => this.cerrarModalActivar()}
                >
                  Cancelar
                </button>
              </div>
            </div>
          </Modal>
        </section>
        {/*////////////////////////////////// INICIO - MODAL BLOQUEO ////////////////////////////////*/}

        <section>
          <div className="modal fade" id="modalBloquearUsuario" data-backdrop="static" data-keyboard="false" tabIndex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
            <div className="modal-dialog modal-lg" role="document">
              <div className="modal-content">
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
                    BLOQUEAR USUARIO
                  </h3>
                  <br></br>
                  <div style={{ padding: "0 10%" }} className="form-group">
                    <label>MOTIVO BLOQUEO </label>
                    <textarea
                      id="txtArea_Motivo"
                      className="form-control"
                      placeholder="Ingrese motivo"
                      rows={5}
                      cols={25}
                      style={{ resize: "none" }}
                      value={this.state.estadoUser.motivo}
                      onChange={(e) =>
                        this.setState({
                          estadoUser: {
                            ...this.state.estadoUser,
                            motivo: e.target.value,
                          },
                        })
                      }
                    />
                  </div>
                  <br />
                  <div
                    style={{ display: "flex", justifyContent: "center", }}
                  >
                    <button
                      style={{
                        fontWeight: "bold",
                        color: "white",
                        borderColor: "red",
                        width: "150px",
                        backgroundColor: "red",
                      }}
                      type="button"
                      id="btnBloquearUsuario"
                      onClick={() => {
                        document.getElementById("btnBloquearUsuario").disabled = true;
                        document.getElementById("btnBloquearUsuario").style.backgroundColor = "#AA0000";
                        this.fnActualizarEstado(
                          this.state.estadoUser.correo,
                          this.state.estadoUser.usuario,
                          "2",
                          this.state.estadoUser.motivo,
                          true
                        )
                      }
                      }
                    >
                      Bloquear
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
                      id="FAD_cerrarModal"
                      onClick={() => this.cerrarModalBloqueo()}
                    >
                      Cancelar
                    </button>
                  </div>
                  <br />
                </div>
              </div>
            </div>
          </div>
        </section>
        
        <section style={NP1ESTILOS} className="content-wrapper">
          <div className="content-header">
            <div className="container-fluid">
              <div className="row mb-2">
                <div className="col-sm-6">
                  <h1 className="m-0 text-dark">Administración de Usuarios</h1>
                </div>
                <div className="col-sm-6">
                  <ol className="breadcrumb float-sm-right">
                    <li className="breadcrumb-item">
                      <a href="estadisticas">Home</a>
                    </li>
                    <li className="breadcrumb-item">Administración</li>
                    <li className="breadcrumb-item active">
                      Módulo Administrador
                    </li>
                  </ol>
                </div>
              </div>
              <div className="row mb-2">
                <div className="col-sm-6">
                </div>
                <div className="col-sm-6">
                  <ol className="breadcrumb float-sm-right">
                    <li className="breadcrumb-item">
                      <button type="button" className="btn btn-primary"
                        disabled={this.state.resultado.filter(x => x.FlagVigencia).length == 0}
                        onClick={() => this.showModalVigencia()} > Vigencia</button>
                      &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                      <button type="button" className="btn btn-primary" onClick={() => this.AbrirModalTipo()} > Enviar Notificación</button>
                    </li>
                  </ol>
                </div>
              </div>
            </div>
          </div>
          <form>
            <section>
              <div className="container-fluid">
                <Filtro
                  valoresFiltro={this.state.valoresFiltro}
                  listaFiltro={this.state.estado}
                  onChangeEstado={(e) => {
                    this.fnOnChangeEstado(e);
                  }}
                />
                <br />
                <div
                  className="table-responsive"
                  id="resultadoBusqueda"
                  hidden={this.state.Ocultar}
                >
                  <table className="table table-bordered">
                    <thead>
                      <tr key="">
                        <th style={{ width: "5%" }} >#</th>
                        <th style={{ width: "20%" }} >CORREO</th>
                        <th style={{ width: "10%" }} >NOMBRES Y APELLIDOS</th>
                        <th style={{ width: "10%" }} >ORGANIZACIÓN</th>
                        <th style={{ width: "10%" }} >ESTADO</th>
                        <th style={{ width: "10%" }}>REGISTRO</th>
                        <th style={{ width: "10%" }}>APROBACIÓN</th>
                        <th style={{ width: "10%" }}>VIGENCIA (DIAS)</th>
                        <th style={{ width: "10%" }}>BLOQUEO</th>
                        <th style={{ width: "10%" }}>EDITAR</th>
                      </tr>
                    </thead>
                    <tbody>
                      {this.state.resultado.map((resu, index) => (
                        <tr key={resu.INDICE}>
                          <td style={{ width: "5%" }}>{(this.state.pageNumber - 1) * this.state.pageSize + index + 1}</td>
                          <td style={{ width: "20%" }}>{resu.CORREO}</td>
                          <td className="alinear-centro-td">{resu.NOMBRECOMPLETO}</td>
                          <td className="alinear-centro-td">{resu.ORGANIZACION}</td>
                          <td className="alinear-centro-td">
                            <select
                              id={`alphabet_${resu.INDICE}`}
                              value={resu.COD_ESTADO}
                              style={{ width: 'auto', padding: '0px' }}
                              onChange={(e) => {
                                this.setState({
                                  editarConEstado: false,
                                  estadoUser: {
                                    correo: resu.CORREO,
                                    usuario: resu.NOMBRECOMPLETO,
                                  }
                                })
                                this.fnGuardarCambiosUsuarioListado(e.target.value)
                              }
                              }
                              className="form-control"
                            >
                              {resu.COD_ESTADO == TIPO_ESTADO.PENDIENTE ?
                                this.state.estado.map((valor, index) => (
                                  <option key={valor.VALOR} value={valor.COMBO_ID}>
                                    {valor.TEXTO}
                                  </option>
                                ))
                                :
                                this.state.estado.filter(item => item.VALOR != '0').map((valor, index) => (
                                  <option key={valor.VALOR} value={valor.COMBO_ID}>
                                    {valor.TEXTO}
                                  </option>
                                ))
                              }
                            </select>
                          </td>
                          <td className="centrar-td">{resu.FECHA_REGISTRO}</td>
                          <td className="centrar-td">{resu.FECHA_APROBACION}</td>
                          <td className="centrar-td">{resu.DIA_RESTANTE < 0 ? 0 : resu.DIA_RESTANTE}</td>
                          <td className="centrar-td">{resu.FECHA_BLOQUEO}</td>
                          <td className="table_td_right">
                            <table border="0">
                              <tbody>
                                <tr>
                                  <td>
                                    <a
                                      style={{ marginRight: "8px" }}
                                      onClick={() => { this.abrirModalEditar(resu) }}
                                    >
                                      <i className="far fa-edit fa-2x"></i>
                                    </a>

                                  </td>
                                  <td style={{ width: "100%" }}>
                                    {(resu.DIA_RESTANTE <= 0) ?
                                      <input style={{ marginTop: "10px" }} type="checkbox" onChange={() => this.handleChangeVigencia(resu)} className={`${resu.COD_ESTADO == TIPO_ESTADO.ACTIVO ? '' : 'oculto'}`} />
                                      : null}
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <br />
                {this.state.resultado.length > 0 ? (

                  <div style={{ display: "flex", justifyContent: "space-between" }}>
                    <div style={{ display: "flex" }}>
                      <span style={{ minWidth: "143px", maxWidth: "163px", textAlign: "left" }}>
                        {this.state.pageNumber} de {this.state.pageSize} de {this.state.resultado[0].TOTAL_REGISTROS} registros
                      </span>
                      <select style={{ height: "25px", margin: "0px 10px" }} value={this.state.pageSize} onChange={(e) => this.actualizarPageSize(e.target.value)}>
                        <option value="50">50</option>
                        <option value="100">100</option>
                        <option value="150">150</option>
                        <option value="200">200</option>
                      </select>
                      <span style={{ width: "150px", textAlign: "left" }}>registros por página</span>
                    </div>
                    <div></div>

                    &nbsp;
                    <PaginacionMA
                      totalRows={this.state.resultado[0].TOTAL_REGISTROS}
                      pageSize={this.state.pageSize}
                      pageActual={this.state.pageNumber}
                      setPageActual={this.actualizarPageNumber}
                    />

                  </div>
                ) : null}

              </div>
            </section>
          </form>
        </section>

        <FooterSesion />
        <div hidden id="spinner">
          <span
            id="div_mensaje_spinner"
            className="div_comentario_spinner"
          ></span>
        </div>
        <ModalFechaVigencia
          errorToVigencia={this.state.errorToVigencia}
          addToVigencia={this.state.addToVigencia}
          showModalVigencia={this.showModalVigencia}
          handleUpdateVigencia={this.handleUpdateVigencia}
          currentDate={this.state.currentDate}
          setModalVigencia={this.setModalVigencia}
        />
      </React.Fragment>
    );
  }
}
