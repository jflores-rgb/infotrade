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
import { Link, Menu } from '@material-ui/core';

export default class ModuloCategoriaInteligencia extends React.Component {
    constructor(props){
        super(props);

        this.state = {
            categoria: {
                id: "0",
                nombre: "",
                descripcion: "",
                tipo: "",
                estado: "",
                menu:"",
                link:"",
                target:""
            },
            titulo: "",
            deshabilitar: "disabled",
            resultado: [],
            totalRegistros: 0,
            pageSize: 50,
            pageNumber: 1
        }
    };

    componentDidMount(){
        let datosSession = FN_RECUPERA_TOKEN();

        // if (datosSession.rol != "ADMIN") {
        //     window.location.href = "/noTieneAcceso";
        // }
        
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
            this.fnConsultarFiltros();
            fnRegistrarAuditoria("MÓDULO ADMINISTRATIVO", "CATEGORÍAS DE INTELIGENCIA DE NEGOCIOS", "INGRESO", "");
        }

    }

    fnConsultarFiltros() {
        const spinner = document.getElementById("spinner");
        spinner.removeAttribute("hidden");

        const url = `${API_URL}inteligencia/listar/categoria`;
        axios.post(url, 
            {
                "Menu": "%",
                "Estado": document.getElementById("MA_Estado").value,
                "Tipo": document.getElementById("MA_Tipo").value
            }
            , { headers: { 'Accept': 'application/json' } }
            )
            .then((data) => {
                if(data.data != null){
                    this.setState({
                        resultado: data.data.Categorias,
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

    fnOnChangeFiltro() {
        this.setState({
            pageNumber: 1
        }, () => {
            this.fnConsultarFiltros();
        })
    }

    abrirModal(item){
        console.log(item)

        $("#div_alertas").addClass("oculto");

        if(item == undefined || item == null){
            this.setState({
                titulo: "Nueva categoría",
                deshabilitar: "disabled",
                categoria: {
                    id: "0",
                    nombre: "",
                    descripcion: "",
                    tipo: "",
                    estado: "",
                    menu:"",
                    link:"",
                    target:"",
                }   
            });
        }
        else{
            this.setState({
                titulo: "Editar categoría",
                deshabilitar: "",
                categoria: {
                    id: item.IdCategoria,
                    nombre: item.Nombre,
                    descripcion: item.Descripcion,
                    tipo: item.Tipo,
                    estado: item.Estado == "Activo" ? "1" : "2",
                    menu: item.Menu,
                    link: item.Link,
                    target:item.LinkTarget 
                }    
            });
            document.getElementById("cmbMenu").value = item.menu;
            document.getElementById("cboTarget").value = item.target; //this.state.categoria.
        }

        window.$("#modal").modal("show");
    }

    cerrarModal(){
        window.$("#modal").modal("hide");
    };

    fnGuardar(){
        let datosSession = FN_RECUPERA_TOKEN();
        let mensaje = "";
        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');
        $("#div_alertas").addClass("oculto");

        let categoria = {
            IdCategoria: document.getElementById("txtId").value,
            Nombre: document.getElementById("txtNombre").value,
            Descripcion: document.getElementById("txtDescripcion").value,
            Estado: document.getElementById("cmbEstado").value,
            Tipo: document.getElementById("cmbTipo").value,
            Menu: document.getElementById("cmbMenu").value,
            Link: document.getElementById("txtLink").value,
            Target: document.getElementById("cboTarget").value,
            UsuarioRegistro: datosSession.codigoUsuario
        };

        if(categoria.Nombre == ""){
            mensaje = mensaje + '<li>Debe ingresar un nombre</li>';
        }

        if(categoria.Descripcion == ""){
            mensaje = mensaje + '<li>Debe ingresar una descripción</li>';
        }

        if(categoria.Tipo == ""){
            mensaje = mensaje + '<li>Debe seleccionar un tipo</li>';
        }
        if(categoria.Menu == ""){
            mensaje = mensaje + '<li>Debe seleccionar el menú del sistema</li>';
        }
       
        if(mensaje.length > 0){
            $("#div_alertas").removeClass("oculto");
            $("#spn_alertas_registro").html(mensaje);
            spinner.setAttribute('hidden', '');
            return;
        }

        const url = `${API_URL}inteligencia/ValidarNombre/categoria?id=${categoria.IdCategoria}&slug=${categoria.Menu}&tipo=${categoria.Tipo}&nombre=${categoria.Nombre}`;
        axios.get(url).then(res => res.data)
            .then((data) => {
                if(data == "0"){
                    const urlSave = categoria.IdCategoria == "0" ? `${API_URL}inteligencia/insertar/categoria` : `${API_URL}inteligencia/actualizar/categoria`;
                    // console.log(categoria)
                    axios.post(urlSave, categoria, { headers: { 'Accept': 'application/json' } })
                        .then ((data) => {
                            if(data.data.CODIGO_ERROR == "0"){
                                alert(data.data.MENSAJE_ERROR);
                                this.cerrarModal();
                                this.fnConsultarFiltros();
                            }
                            else{
                                alert(`Error al ${categoria.IdCategoria == "0" ? "crear" : "actualizar"} la categoría.`);
                            }
                        }).catch(function (error) {
                            spinner.setAttribute('hidden', '');
                            alert('Error de comunicación: ' + error);
                        });
                }
                else{
                    $("#div_alertas").removeClass("oculto");
                    $("#spn_alertas_registro").html("<li>El nombre de la categoría ya se encuentra registrada.</li>");
                }

                spinner.setAttribute('hidden', '');
            }).catch(error => {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación con el Backend');
            });
    }

    actualizarPageNumber = (e) => {
        this.setState({ pageNumber: e }, () => {
            this.fnConsultarFiltros();
        });
    };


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
                                    <h1 className="m-0 text-dark">Mantenimiento de categorías de inteligencia de negocios</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Administración</li>
                                        <li className="breadcrumb-item active">Módulo categorías de inteligencia de negocios</li>
                                    </ol>
                                </div>
                            </div>
                            <div className="row mb-2">
                                <div className="col-sm-6"></div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item">
                                            <button type="button" className="btn btn-primary" onClick={()=> {this.abrirModal()}} > Nueva categoría</button>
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
                                                        this.fnOnChangeFiltro(e);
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
                                            <label className="col-sm-3 col-form-label">Tipo</label>
                                            <div className="col-sm-9">
                                                <select
                                                id="MA_Tipo"
                                                className="custom-select"
                                                onChange={(e) => {
                                                    this.fnOnChangeFiltro(e);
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
                                                <th style={{ width: "10%" }} >MENU</th>
                                                <th style={{ width: "20%" }} >NOMBRE</th>
                                                <th style={{ width: "30%" }} >DESCRIPCIÓN</th>
                                                <th style={{ width: "20%" }}>TIPO</th>
                                                <th style={{ width: "20%" }} >ESTADO</th>
                                                <th style={{ width: "5%" }}>EDITAR</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {this.state.resultado.map((resu, index) => (
                                                <tr key={index}>
                                                    <td style={{ width: "5%" }}>{(this.state.pageNumber - 1) * this.state.pageSize + index + 1}</td>
                                                    <td className="alinear-centro-td">{resu.Menu}</td>
                                                    <td className="alinear-centro-td">{resu.Nombre}</td>
                                                    <td className="alinear-centro-td">{resu.Descripcion}</td>
                                                    <td className="alinear-centro-td">{resu.Tipo}</td>
                                                    <td className="alinear-centro-td">{resu.Estado}</td>
                                                    <td>
                                                        <a style={{ marginRight: "8px" }} onClick={() => { this.abrirModal(resu) }}>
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
                    <div className="modal fade" id="modal" data-backdrop="static" data-keyboard="false" tabIndex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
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
                                            <label>Id categoría</label>
                                            <input id='txtId' type="text" className="form-control" placeholder="Código de la categoría" value={this.state.categoria.id} disabled />
                                        </div>
                                        <div className="form-group">
                                            <label>Nombre</label>
                                            <input id='txtNombre' type="text" className="form-control" placeholder="Ingrese nombre" value={this.state.categoria.nombre}
                                                onChange={(e) =>
                                                    this.setState({
                                                        categoria: {
                                                            nombre: e.target.value,
                                                        },
                                                    })
                                                } maxLength={200} />
                                        </div>
                                        <div className="form-group">
                                            <label>Descripción</label>
                                            <input id='txtDescripcion' type="text" className="form-control" placeholder="Ingrese descripción" value={this.state.categoria.descripcion}
                                                onChange={(e) =>
                                                    this.setState({
                                                        categoria: {
                                                            descripcion: e.target.value,
                                                        },
                                                    })
                                                } maxLength={200} />
                                        </div>
                                        <div className="form-group">
                                            <label>Tipo</label>
                                            <select id='cmbTipo' value={this.state.categoria.tipo}
                                                onChange={(e) =>
                                                    this.setState({
                                                        categoria: {
                                                            tipo: e.target.value,
                                                        }
                                                    })
                                                } className="form-control" >
                                                <option value="">Seleccione una opción</option>
                                                <option value="PRIVADO">PRIVADO</option>
                                                <option value="PÚBLICO">PÚBLICO</option>
                                            </select>
                                        </div>
                                        <hr></hr>
                                        <div className="form-group">
                                            <label>Menú</label>
                                            <select id='cmbMenu' value={this.state.categoria.menu}
                                                onChange={(e) =>
                                                    this.setState({
                                                        categoria: {
                                                            menu: e.target.value,
                                                        }
                                                    })
                                                } className="form-control" >
                                                <option value="">Seleccione una opción</option>
                                                <option value="estadisticas">Estadísticas</option>
                                                <option value="empresa">Empresa</option>
                                                <option value="informes">Informes</option>
                                                <option value="fuentes">Fuentes</option>
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <label>Link</label>
                                            <input id='txtLink' type="text" maxLength="200" className="form-control" placeholder="Ingrese url" value={this.state.categoria.link}
                                                onChange={(e) =>
                                                    this.setState({
                                                        categoria: {
                                                            link: e.target.value,
                                                        },
                                                    })
                                                } maxLength={200} />
                                        </div>

                                       <div className="form-group">
                                            <label>Abrir link en</label>
                                            <select id='cboTarget' value={this.state.categoria.target}
                                                onChange={(e) =>
                                                    this.setState({
                                                        categoria: {
                                                            target: e.target.value,
                                                        }
                                                    })
                                                } className="form-control" >
                                                <option value="_blank">Nueva pestaña</option>
                                                <option value="_self">Misma pestaña</option>
                                            </select>
                                        </div>
                                                                                
                                        <hr></hr>
                                        
                                        <div className="form-group">
                                            <label>Estado</label>
                                            <select id='cmbEstado' value={this.state.categoria.estado}
                                                onChange={(e) =>
                                                    this.setState({
                                                        categoria: {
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
                                                this.fnGuardar();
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
        )
    }
}