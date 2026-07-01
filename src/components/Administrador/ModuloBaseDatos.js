import React from 'react';
import FooterSesion from "../Comunes/FooterSesion";
import HeaderReportesB from "../Comunes/HeaderReportesB";
import MenuLateral from "../Comunes/MenuLateral";
import axios from "axios";
import ReactGA from "react-ga";
import { API_URL, FN_RECUPERA_TOKEN, NP1ESTILOS, GOOGLE_ANALYTICS_CODE } from '../../Constantes';
import PaginacionMA from "../Comunes/PaginacionMA";
import $ from "jquery";
import { fnRegistrarAuditoria } from '../Utils/helpers';

export default class ModuloBaseDatos extends React.Component {
 
    constructor(props){
        super(props);

        this.state = {
            titulo: "",
            deshabilitar: "disabled",
            fuente: {
                id: "0",
                nombre: "",
                descripcion: "",
                url: "",
                urlTutorial: "",
                categoriaId: "",
                categoria: "",
                nombreUsuario: "",
                clave: "",
                tipo: "",
                estado: ""
            },
            categorias: [],
            resultado: [],
            totalRegistros: 0,
            pageSize: 50,
            pageNumber: 1
        }
    };

    componentDidMount(){
        let datosSession = FN_RECUPERA_TOKEN();

        if (datosSession.rol != "ADMIN") {
            window.location.href = "/noTieneAcceso";
        }

        if(datosSession == null){
            alert("Sesión expirada, por favor vuelva a ingresar sus credenciales.");
            window.location.href = "/login";
        }
        else{
            var vUSUARIO = datosSession.username;
            let codigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;

            document.body.className = "hold-transition sidebar-mini layout-fixed";
            ReactGA.initialize(codigoGoogleAnalytics);
            ReactGA.pageview(window.location.pathname + window.location.search + vUSUARIO);
            this.fnListarCategorias();
            this.fnConsultarFiltros();
            fnRegistrarAuditoria("MÓDULO ADMINISTRATIVO", "FUENTES DE INFORMACIÓN", "INGRESO", "");
        }
    }

    fnListarCategorias = () => {
        const spinner = document.getElementById("spinner");
        spinner.removeAttribute("hidden");
    
        const url = `${API_URL}fuente/listar/categoria`;
    
        axios.get(url)
          .then((res) => res.data)
          .then((data) => {
            this.setState({
              categorias: data,
            });
    
            spinner.setAttribute("hidden", "");
          })
          .catch((error) => {
            spinner.setAttribute("hidden", "");
            alert("Error de comunicación: " + error);
          });
    };

    fnConsultarFiltros = () => {
        const spinner = document.getElementById("spinner");
        spinner.removeAttribute("hidden");

        const url = `${API_URL}fuente/listar`;

        axios.post(url, 
            {
                "Estado": document.getElementById("MA_Estado").value,
                "Categoria": document.getElementById("MA_Categoria").value,
                "Tipo": document.getElementById("MA_Tipo").value,
                "NumeroPagina": this.state.pageNumber,
            }
            , { headers: { 'Accept': 'application/json' } }
        )
            .then((data) => {
                if(data.data.Fuentes != null){
                    this.setState({
                        resultado: data.data.Fuentes,
                        totalRegistros: data.data.TotalRegistros
                    });
                }
                else{
                    this.setState({
                        resultado: [],
                        totalRegistros: 0
                    });
                }

                spinner.setAttribute("hidden", "");
                window.scrollTo({ top: 0, behavior: "smooth" })
            })
            .catch((error) => {
                spinner.setAttribute("hidden", "");
                alert("Error de comunicación: " + error);
            });
    }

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

    fnOnChangeEstado = () =>{
        this.setState({
            pageNumber: 1
        }, () => {
            this.fnConsultarFiltros();
        })
    }

    fnOnChangeCategoria = () =>{
        this.setState({
            pageNumber: 1
        }, () => {
            this.fnConsultarFiltros();
        })
    }

    fnOnChangeTipo = () =>{
        this.setState({
            pageNumber: 1
        }, () => {
            this.fnConsultarFiltros();
        })
    }

    cerrarModal = () => {
        window.$("#modalFuente").modal("hide");
        this.setState({
            fuente: {
                id: "0",
                nombre: "",
                descripcion: "",
                url: "",
                urlTutorial: "",
                categoriaId: "",
                categoria: "",
                nombreUsuario: "",
                clave: "",
                fechaActivacion: "",
                tipo: "",
                estado: ""
            }
        });
    };

    abrirModalFuenteNuevo = () => {
        $("#div_alertas").addClass("oculto");

        this.setState({
            titulo: "Nueva fuente",
            deshabilitar: "disabled",
            fuente: {
                id: "0",
                nombre: "",
                descripcion: "",
                url: "",
                urlTutorial: "",
                categoriaId: "",
                categoria: "",
                nombreUsuario: "",
                clave: "",
                tipo: "",
                estado: "1"
            }   
        });

        window.$("#modalFuente").modal("show");
    }

    abrirModalFuente = (item) => {
        $("#div_alertas").addClass("oculto");

        this.setState({
            titulo: "Editar fuente",
            deshabilitar: "",
            fuente: {
                id: item.IdFuente,
                nombre: item.Nombre,
                descripcion: item.Descripcion,
                url: item.Url,
                urlTutorial: item.UrlTutorial,
                categoriaId: item.IdCategoria,
                categoria: item.Categoria,
                nombreUsuario: item.NombreUsuario,
                clave: item.Clave,
                tipo: item.Tipo,
                estado: item.Estado
            }    
        });

        window.$("#modalFuente").modal("show");
    }

    fnGuardarFuente = () => {
        let datosSession = FN_RECUPERA_TOKEN();
        let mensaje = "";
        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');
        $("#div_alertas").addClass("oculto");

        let fuente = {
            IdFuente: document.getElementById("txtId").value,
            Nombre: document.getElementById("txtNombre").value,
            Descripcion: document.getElementById("txtDescripcion").value,
            Url: document.getElementById("txtUrl").value,
            UrlTutorial: document.getElementById("txtTutorial").value,
            IdCategoria: document.getElementById("cmbCategoria").value,
            NombreUsuario: document.getElementById("txtUsuario").value,
            Clave: document.getElementById("txtClave").value,
            FechaActivacion: "",
            Estado: document.getElementById("cmbEstado").value,
            Tipo: document.getElementById("cmbTipo").value,
            UsuarioRegistro: datosSession.codigoUsuario
        };

        if(fuente.Nombre == ""){
            mensaje = mensaje + '<li>Debe ingresar un nombre</li>';
        }

        if(fuente.Descripcion == ""){
            mensaje = mensaje + '<li>Debe ingresar una descripción</li>';
        }

        if(fuente.Url == ""){
            mensaje = mensaje + '<li>Debe ingresar una url</li>';
        }

        if(fuente.UrlTutorial == ""){
            mensaje = mensaje + '<li>Debe ingresar una url del tutorial</li>';
        }

        if(fuente.IdCategoria == ""){
            mensaje = mensaje + '<li>Debe seleccionar una categoría</li>';
        }

        if(fuente.IdCategoria != "4"){
            if(fuente.NombreUsuario == ""){
                mensaje = mensaje + '<li>Debe ingresar un nombre de usuario</li>';
            }
    
            if(fuente.Clave == ""){
                mensaje = mensaje + '<li>Debe ingresar una clave</li>';
            }
        }

        if(fuente.Tipo == ""){
            mensaje = mensaje + '<li>Debe seleccionar un tipo</li>';
        }
       
        if(mensaje.length > 0){
            $("#div_alertas").removeClass("oculto");
            $("#spn_alertas_registro").html(mensaje);
            spinner.setAttribute('hidden', '');
            return;
        }

        const url = `${API_URL}fuente/ValidarNombre?id=${fuente.IdFuente}&nombre=${fuente.Nombre}`;

        axios.get(url).then(res => res.data)
            .then((data) => {
                if(data == "0"){
                    const urlSave = fuente.IdFuente == "0" ? `${API_URL}fuente/insertar` : `${API_URL}fuente/actualizar`;

                    axios.post(urlSave, fuente, { headers: { 'Accept': 'application/json' } })
                        .then ((data) => {
                            if(data.data.CODIGO_ERROR == "0"){
                                alert(data.data.MENSAJE_ERROR);
                                this.cerrarModal();
                                this.fnConsultarFiltros();
                            }
                            else{
                                alert(`Error al ${fuente.IdFuente == "0" ? "crear" : "actualizar"} la fuente.`);
                            }
                        }).catch(function (error) {
                            spinner.setAttribute('hidden', '');
                            alert('Error de comunicación: ' + error);
                        });
                }
                else{
                    $("#div_alertas").removeClass("oculto");
                    $("#spn_alertas_registro").html("<li>El nombre de la fuente de información ya se encuentra registrada.</li>");
                }

                spinner.setAttribute('hidden', '');
            }).catch(error => {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación con el Backend');
            });
    }

    render(){
        return (
            <React.Fragment>
                <HeaderReportesB />
                <MenuLateral />
                <section style={NP1ESTILOS} className="content-wrapper">
                    <div className="content-header">
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    <h1 className="m-0 text-dark">Mantenimiento de fuentes de información</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item">
                                        <a href="estadisticas">Home</a>
                                        </li>
                                        <li className="breadcrumb-item">Administración</li>
                                        <li className="breadcrumb-item active">
                                        Módulo fuentes de información
                                        </li>
                                    </ol>
                                </div>
                            </div>
                            <div className="row mb-2">
                                <div className="col-sm-6"></div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item">
                                            <button type="button" className="btn btn-primary" onClick={()=> {this.abrirModalFuenteNuevo()}} > Nueva fuente</button>
                                        </li>
                                    </ol>
                                </div>
                            </div>
                        </div>
                    </div>
                    <form>
                        <section>
                            <div className="container-fluid">
                                <div className="row" style={{width: "99%"}}>
                                    <div className="col-sm-3">
                                        <div className="form-group row">
                                            <label className="col-sm-3 col-form-label">Estado</label>
                                            <div className="col-sm-9">
                                                <select
                                                    id="MA_Estado"
                                                    className="custom-select"
                                                    onChange={(e) => {
                                                        this.fnOnChangeEstado(e);
                                                    }}
                                                >
                                                    <option value="">Todos</option>
                                                    <option value="1">Activo</option>
                                                    <option value="2">Inactivo</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-3">
                                        <div className="form-group row">
                                            <label className="col-sm-3 col-form-label">Categoría</label>
                                            <div className="col-sm-9">
                                                <select
                                                    id="MA_Categoria"
                                                    className="custom-select"
                                                    onChange={(e) => {
                                                        this.fnOnChangeCategoria(e);
                                                    }}
                                                >
                                                    <option value="">Todos</option>
                                                    {this.state.categorias.map((valor, index) => (
                                                        <option key={index} value={valor.IdCategoria}>{valor.Nombre}</option>
                                                    ))}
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
                                                onChange={(e) => {
                                                    this.fnOnChangeTipo(e);
                                                }}
                                                >
                                                    <option value="">Todos</option>
                                                    <option value="PRIVADO">PRIVADO</option>
                                                    <option value="PÚBLICO">PÚBLICO</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>   
                                    <div className="col-sm-3"></div>                                 
                                </div>
                                <br />
                                <div className="table-responsive" id="resultadoBusqueda">
                                    <table className="table table-bordered">
                                        <thead>
                                            <tr key="">
                                                <th style={{ width: "5%" }} >#</th>
                                                <th style={{ width: "10%" }} >NOMBRE</th>
                                                <th style={{ width: "30%" }} >DESCRIPCIÓN</th>
                                                <th style={{ width: "10%" }} >URL</th>
                                                <th style={{ width: "10%" }} >URL TUTORIAL</th>
                                                <th style={{ width: "10%" }} >CATEGORÍA</th>
                                                <th style={{ width: "10%" }}>TIPO</th>
                                                <th style={{ width: "10%" }} >ESTADO</th>
                                                <th style={{ width: "5%" }}>EDITAR</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {this.state.resultado.map((resu, index) => (
                                                <tr key={resu.IdFuente}>
                                                    <td style={{ width: "5%" }}>{(this.state.pageNumber - 1) * this.state.pageSize + index + 1}</td>
                                                    <td className="alinear-centro-td">{resu.Nombre}</td>
                                                    <td className="alinear-centro-td">{resu.Descripcion}</td>
                                                    <td className="alinear-centro-td">{resu.Url}</td>
                                                    <td className="alinear-centro-td">{resu.UrlTutorial}</td>
                                                    <td className="alinear-centro-td">{resu.Categoria}</td>
                                                    <td className="alinear-centro-td">{resu.Tipo}</td>
                                                    <td className="alinear-centro-td">{resu.Estado == "1" ? "Activo" : "Inactivo"}</td>
                                                    <td>
                                                        <a style={{ marginRight: "8px" }} onClick={() => { this.abrirModalFuente(resu) }}>
                                                            <i className="far fa-edit fa-2x"></i>
                                                        </a>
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
                                        {this.state.pageNumber} de {this.state.pageSize} de {this.state.totalRegistros} registros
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
                                        totalRows={this.state.totalRegistros}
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
                    <span id="div_mensaje_spinner" className="div_comentario_spinner"></span>
                </div>
                <section>
                    <div className="modal fade" id="modalFuente" data-backdrop="static" data-keyboard="false" tabIndex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
                        <div className="modal-dialog modal-lg" role="document">
                            <div className="modal-content">
                                <div>
                                <br></br>
                                <h3 align="center" style={{ color: "red", fontWeight: "bold", fontSize: "15px", fontFamily: "Verdana" }}>
                                    {this.state.titulo}
                                </h3>
                                <br></br>
                                <div className="form-row" style={{ marginLeft: "20px", marginRight: "20px" }}>
                                    <div className="col">
                                        <div className="form-group">
                                            <label>Id Fuente</label>
                                            <input id='txtId' type="text" className="form-control" placeholder="Código de la fuente" value={this.state.fuente.id} disabled />
                                        </div>
                                        <div className="form-group">
                                            <label>Descripción</label>
                                            <input id='txtDescripcion' type="text" className="form-control" placeholder="Ingrese descripción" value={this.state.fuente.descripcion}
                                                onChange={(e) =>
                                                    this.setState({
                                                        fuente: {
                                                            descripcion: e.target.value,
                                                        },
                                                    })
                                                } maxLength={200} />
                                        </div>
                                        <div className="form-group">
                                            <label>Url Tutorial</label>
                                            <input id='txtTutorial' type="text" className="form-control" placeholder="https://www.google.com.pe" value={this.state.fuente.urlTutorial}
                                                onChange={(e) =>
                                                    this.setState({
                                                        fuente: {
                                                            urlTutorial: e.target.value,
                                                        },
                                                    })
                                                } maxLength={100} />
                                        </div>
                                        <div className="form-group">
                                            <label>Nombre usuario</label>
                                            <input id='txtUsuario' type="text" className="form-control" placeholder="Ingrese nombre de usuario" value={this.state.fuente.nombreUsuario}
                                                onChange={(e) =>
                                                    this.setState({
                                                        fuente: {
                                                            nombreUsuario: e.target.value,
                                                        },
                                                    })
                                                } maxLength={50} disabled={this.state.fuente.categoriaId == "4" ? "disabled" : ""} />
                                        </div>
                                        <div className="form-group">
                                            <label>Tipo</label>
                                            <select id='cmbTipo' value={this.state.fuente.tipo}
                                                onChange={(e) =>
                                                    this.setState({
                                                        fuente: {
                                                            tipo: e.target.value,
                                                        }
                                                    })
                                                } className="form-control" >
                                                <option value="">Seleccione una opción</option>
                                                <option value="PRIVADO">PRIVADO</option>
                                                <option value="PÚBLICO">PÚBLICO</option>
                                            </select>
                                        </div>
                                    </div>
                                    <div className="col">
                                        <div className="form-group">
                                            <label>Nombre</label>
                                            <input id='txtNombre' type="text" className="form-control" placeholder="Ingrese nombre" value={this.state.fuente.nombre}
                                                onChange={(e) =>
                                                    this.setState({
                                                        fuente: {
                                                            nombre: e.target.value,
                                                        },
                                                    })
                                                } maxLength={150} />
                                        </div>
                                        <div className="form-group">
                                            <label>Url</label>
                                            <input id='txtUrl' type="text" className="form-control" placeholder="https://www.google.com.pe" value={this.state.fuente.url}
                                                onChange={(e) =>
                                                    this.setState({
                                                        fuente: {
                                                            url: e.target.value,
                                                        },
                                                    })
                                                } maxLength={100} />
                                        </div>
                                        <div className="form-group">
                                            <label>Categoría</label>
                                            <select id='cmbCategoria' value={this.state.fuente.categoriaId}
                                                onChange={(e) =>
                                                    this.setState({
                                                        fuente: {
                                                            categoriaId: e.target.value,
                                                        }
                                                    })
                                                } className="form-control" >
                                                    <option value="">Seleccione una opción</option>
                                                {this.state.categorias.map((valor, index) => (
                                                    <option key={index} value={valor.IdCategoria}>{valor.Nombre}</option>
                                                ))}
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <label>Clave</label>
                                            <input id='txtClave' type="text" className="form-control" placeholder="Ingrese clave" value={this.state.fuente.clave}
                                                onChange={(e) =>
                                                    this.setState({
                                                        fuente: {
                                                            clave: e.target.value,
                                                        },
                                                    })
                                                } maxLength={50} disabled={this.state.fuente.categoriaId == "4" ? "disabled" : ""} />
                                        </div>
                                        <div className="form-group">
                                            <label>Estado</label>
                                            <select id='cmbEstado' value={this.state.fuente.estado}
                                                onChange={(e) =>
                                                    this.setState({
                                                        fuente: {
                                                            estado: e.target.value,
                                                        }
                                                    })
                                                } className="form-control" disabled={this.state.deshabilitar} >
                                                <option value="1">Activo</option>
                                                <option value="2">Inactivo</option>
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <div className="form-row" style={{ marginTop: "20px" }}>
                                    <div className="col">
                                    <div className="form-group" style={{ textAlign: "center" }}>
                                        <button style={{ fontWeight: "bold", color: "white", borderColor: "red", width: "150px", backgroundColor: "red" }}
                                            type="button" 
                                            id="btnGuardarEditarUsuario"
                                            onClick={() => {
                                                this.fnGuardarFuente();
                                            }}>
                                            Guardar
                                        </button>
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                        <button style={{ fontWeight: "bold", color: "white", borderColor: "red", width: "150px", backgroundColor: "red" }}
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
            </React.Fragment>
        );
    };
}