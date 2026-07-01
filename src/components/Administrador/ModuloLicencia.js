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

export default class ModuloLicencia extends React.Component {
 
    constructor(props){
        super(props);

        this.state = {
            titulo: "",
            deshabilitar: "disabled",
            licencia: {
                id: "0",
                email: "",
                activo: "SI",
                tipo: "",
                clave: ""
            },
            resultado: [],
            totalRegistros: 0,
            pageSize: 50,
            pageNumber: 1
        };

        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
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

            const url = `${API_URL}licencia`;
            axios.post(url, 
                {
                    "Activo": "",
                    "Tipo": "",
                    "NumeroPagina": this.state.pageNumber
                }
                , { headers: { 'Accept': 'application/json' } })
                .then((data) => {
                    if(data.data.Licencias != null){
                        this.setState({
                            resultado: data.data.Licencias,
                            totalRegistros: data.data.TotalRegistros
                        });
                    }
                    else{
                        this.state({
                            resultado: [],
                            totalRegistros: 0
                        });
                    }
    
                    window.scrollTo({ top: 0, behavior: "smooth" })
                })
                .catch((error) => {
                    alert("Error de comunicación: " + error);
                });

            fnRegistrarAuditoria("MÓDULO ADMINISTRATIVO", "LICENCIAS", "INGRESO", "");
        }
    };

    fnConsultarFiltros = () => {
        const spinner = document.getElementById("spinner");
        spinner.removeAttribute("hidden");

        const url = `${API_URL}licencia`;

        axios.post(url, 
            {
                "Activo": document.getElementById("MA_Estado").value,
                "Tipo": document.getElementById("MA_Tipo").value,
                "NumeroPagina": this.state.pageNumber
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((data) => {
                if(data.data.Licencias != null){
                    this.setState({
                        resultado: data.data.Licencias,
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

    fnOnChangeTipo = () =>{
        this.setState({
            pageNumber: 1
        }, () => {
            this.fnConsultarFiltros();
        })
    }

    cerrarModal = () => {
    window.$("#modalLicencia").modal("hide");
        this.setState({
            licencia: {
            id: "0",
            email: "",
            estado: "",
            tipo: ""
            }
        });
    };

    abrirModalLicenciaNuevo = () => {
        $("#div_alertas").addClass("oculto");

        this.setState({
            titulo: "Nueva licencia",
            deshabilitar: "disabled",
            licencia: {
                id: "0",
                email: "",
                estado: "SI",
                tipo: "PRO",
                clave: ""
            }    
        });

        window.$("#modalLicencia").modal("show");
    }

    abrirModalLicencia = (item) => {
        $("#div_alertas").addClass("oculto");

        this.setState({
            titulo: "Editar licencia",
            deshabilitar: "",
            licencia: {
                id: item.IdLicencia,
                email: item.EmailLicencia,
                activo: item.Activo,
                tipo: item.Tipo,
                clave: item.Clave
            }    
        });

        window.$("#modalLicencia").modal("show");
    }

    fnGuardarLicencia = () => {
        let datosSession = FN_RECUPERA_TOKEN();
        const isValidEmail = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        const spinner = document.getElementById("spinner");
        let mensaje = "";

        spinner.removeAttribute('hidden');
        $("#div_alertas").addClass("oculto");

        let licencia = {
            IdLicencia: document.getElementById("txtId").value,
            Licencia: document.getElementById("txtEmail").value,
            Activo: document.getElementById("cmbEstado").value,
            Tipo: document.getElementById("cmbTipo").value,
            Clave: document.getElementById("txtClave").value,
            UsuarioRegistro: datosSession.codigoUsuario
        };

        if(licencia.Licencia == ""){
            mensaje = mensaje + "<li>Debe ingresar un correo</li>\n";
        }
        else{
            if(!isValidEmail.test(licencia.Licencia)){
                mensaje = mensaje + "<li>Debe ingresar un correo válido</li>\n";
            }
        }

        if(licencia.Clave == ""){
            mensaje = mensaje + "<li>Debe ingresar una clave</li>\n";
        }

        if(mensaje.length > 0){
            $("#div_alertas").removeClass("oculto");
            $("#spn_alertas_registro").html(mensaje);
            spinner.setAttribute('hidden', '');
            return;
        }

        const url = `${API_URL}licencia/ValidarCorreo?id=${licencia.IdLicencia}&correo=${licencia.Licencia}`;

        axios.get(url).then(res => res.data)
            .then((data) => {
                if(data == "0"){
                    const urlSave = licencia.IdLicencia == "0" ? `${API_URL}licencia/InsertarLicencia` : `${API_URL}licencia/ActualizarLicencia`;

                    axios.post(urlSave, licencia, { headers: { 'Accept': 'application/json' } })
                        .then ((data) => {
                            if(data.data.CODIGO_ERROR == "0"){
                                alert(data.data.MENSAJE_ERROR);
                                this.cerrarModal();
                                this.fnConsultarFiltros();
                            }
                            else{
                                alert(`Error al ${licencia.IdLicencia == "0" ? "crear" : "actualizar"} la licencia.`);
                            }
                        }).catch(function (error) {
                            spinner.setAttribute('hidden', '');
                            alert('Error de comunicación: ' + error);
                        });
                }
                else{
                    $("#div_alertas").removeClass("oculto");
                    $("#spn_alertas_registro").html("<li>La licencia ingresada (correo) ya se encuentra registrada.</li>");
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
                                    <h1 className="m-0 text-dark">Mantenimiento de licencias de power BI</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item">
                                        <a href="estadisticas">Home</a>
                                        </li>
                                        <li className="breadcrumb-item">Administración</li>
                                        <li className="breadcrumb-item active">
                                        Módulo Licencias
                                        </li>
                                    </ol>
                                </div>
                            </div>
                            <div className="row mb-2">
                                <div className="col-sm-6"></div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item">
                                            <button type="button" className="btn btn-primary" onClick={()=> {this.abrirModalLicenciaNuevo()}} > Nueva licencia</button>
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
                                                    <option value="SI">Activo</option>
                                                    <option value="NO">Inactivo</option>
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
                                                    <option value="PRO">PROFESIONAL</option>
                                                    <option value="PRE">PREMIUM</option>
                                                </select>
                                            </div>
                                        </div>
                                    </div>   
                                    <div className="col-sm-6"></div>                                 
                                </div>
                                <br />
                                <div className="table-responsive" id="resultadoBusqueda">
                                    <table className="table table-bordered">
                                        <thead>
                                            <tr key="">
                                                <th style={{ width: "5%" }} >#</th>
                                                <th style={{ width: "55%" }}>LICENCIA</th>
                                                <th style={{ width: "15%" }}>FECHA ACTUALIZACIÓN</th>
                                                <th style={{ width: "10%" }}>ESTADO</th>
                                                <th style={{ width: "10%" }}>TIPO</th>
                                                <th style={{ width: "5%" }}>EDITAR</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {this.state.resultado.map((resu, index) => (
                                                <tr key={resu.IdLicencia}>
                                                    <td style={{ width: "5%" }}>{(this.state.pageNumber - 1) * this.state.pageSize + index + 1}</td>
                                                    <td className="alinear-centro-td">{resu.EmailLicencia}</td>
                                                    <td className="alinear-centro-td">{resu.FechaActivacion}</td>
                                                    <td className="alinear-centro-td">{resu.Activo == "SI" ? "Activo" : "Inactivo"}</td>
                                                    <td className="alinear-centro-td">{resu.Tipo == "PRO" ? "PROFESIONAL" : "PREMIUM"}</td>
                                                    <td>
                                                        <a style={{ marginRight: "8px" }} onClick={() => { this.abrirModalLicencia(resu) }}>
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
                    <div className="modal fade" id="modalLicencia" data-backdrop="static" data-keyboard="false" tabIndex="-1" role="dialog" aria-labelledby="exampleModalLabel" aria-hidden="true">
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
                                            <label>Id Licencia</label>
                                            <input id='txtId' type="text" className="form-control" placeholder="Código de licencia" value={this.state.licencia.id} disabled />
                                        </div>
                                        <div className="form-group">
                                            <label>Correo licencia</label>
                                            <input id='txtEmail' type="email" className="form-control" placeholder="Ingrese correo licencia" value={this.state.licencia.email}
                                                onChange={(e) =>
                                                    this.setState({
                                                        licencia: {
                                                            email: e.target.value,
                                                        },
                                                    })
                                                } maxLength={100} />
                                        </div>
                                        <div className="form-group">
                                            <label>Clave</label>
                                            <input
                                                id='txtClave'
                                                type="text"
                                                className="form-control"
                                                placeholder="Ingrese clave"
                                                value={this.state.licencia.clave}
                                                onChange={(e) =>
                                                    this.setState({
                                                        licencia: {
                                                            ...this.state.licencia,
                                                            clave: e.target.value
                                                        },
                                                    })
                                                }
                                            />
                                        </div>
                                        <div className="form-group">
                                            <label>Estado</label>
                                            <select id='cmbEstado' value={this.state.licencia.activo}
                                                onChange={(e) =>
                                                    this.setState({
                                                        licencia: {
                                                            ...this.state.licencia,
                                                            activo: e.target.value,
                                                        }
                                                    })
                                                } className="form-control" disabled={this.state.deshabilitar} >
                                                <option value="SI">Activo</option>
                                                <option value="NO">Inactivo</option>
                                            </select>
                                        </div>
                                        <div className="form-group">
                                            <label>Tipo</label>
                                            <select id='cmbTipo' value={this.state.licencia.tipo}
                                                onChange={(e) =>
                                                    this.setState({
                                                        licencia: {
                                                            ...this.state.licencia,
                                                            tipo: e.target.value,
                                                        }
                                                    })
                                                } className="form-control" >
                                                <option value="PRO">PROFESIONAL</option>
                                                <option value="PRE">PREMIUM</option>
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
                                                this.fnGuardarLicencia();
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