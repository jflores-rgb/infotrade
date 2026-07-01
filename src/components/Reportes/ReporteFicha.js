import React from 'react';
import FooterSesion from "../Comunes/FooterSesion";
import HeaderReportesB from "../Comunes/HeaderReportesB";
import MenuLateral from "../Comunes/MenuLateral";
import axios from "axios";
import { API_URL, FN_RECUPERA_TOKEN, NP1ESTILOS, GOOGLE_ANALYTICS_CODE } from '../../Constantes';
import ReactHtmlParser from 'react-html-parser'
import { fnRegistrarAuditoria, fnObtenerIp } from '../Utils/helpers';
import ReactGA from "react-ga";
import $ from "jquery";

export default class ReporteFicha extends React.Component {
    constructor(props){
        super(props);

        this.state = {
            paises: [], 
            regiones: [],
            tabMercado: true,
            tabRegion: false,
            contenidoHtmlMercado: "",
            contenidoHtmlRegion: "",
            menus: {},
            selectedItem:""
        };
    }

    componentDidMount(){
        const tab = this.props.tab;
        let datosSession = FN_RECUPERA_TOKEN();
        
        if(datosSession == null){
            alert("Sesión expirada, por favor vuelva a ingresar sus credenciales.");
            window.location.href = "/login";
        }
        else{
            this.fnCambiarTab('tab_' + tab);

            this.fnObtenerVerFicha(datosSession.authenticationtype);

            let codigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
            
            ReactGA.initialize(codigoGoogleAnalytics);
            ReactGA.pageview(window.location.pathname + window.location.search + datosSession.username);

            const urlPaises = `${API_URL}Comunes/ListaPaises`;
            axios.get(urlPaises).then(res => res.data)
                .then((data) => {
                    var paisesInicial = [{
                        "PAIS_ID": "",
                        "DESCRIPCION": "Seleccione un mercado"
                    }];
                    const PAISES = paisesInicial.concat(data.vResult);
      
                    this.setState({
                        paises: PAISES
                    }, async () => {
                    });
                }).catch(error => {
                    alert('Error de comunicación con el Backend');
                });
    
            const urlRegiones = `${API_URL}Comunes?TIPOCONSULTA=EjecutarDepartamento`;
            axios.get(urlRegiones).then(res => res.data)
                .then((data) => {
                    let regionesInicial = [{
                        "DEPARTAMENTO": "Seleccione una región",
                        "CODIGO_DEPARTAMENTO": ""
                    }]
                    const REGIONES = regionesInicial.concat(data.vResult);
                   
                    this.setState({
                        regiones: REGIONES
                    }, async () => {
                    });
                }).catch(error => {
                    alert('Error de comunicación con el Backend');
                });
            
            this.fnObtenerTextos();
            fnObtenerIp();
        }
    }

    fnObtenerTextos() {
        const url = `${API_URL}Comunes/ObtenerParametro`;
        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');
    
        axios.post(url,
            {
                Codigo: "Etiquetas",
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((result) => {
                this.setState({
                  menus: JSON.parse(result.data.vResult.VALOR).Menus
                });
    
                fnRegistrarAuditoria(this.state.menus.lblReportes, this.state.menus.lblOpcionFicha, "INGRESO", "");
                spinner.setAttribute('hidden', '');
            })
            .catch(function (error) {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });
    }

    fnObtenerVerFicha(autenticacion) {
        const url = `${API_URL}Comunes/ObtenerParametro`;
        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');
    
        axios.post(url,
            {
                Codigo: "VerFicha",
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((result) => {
                let verFicha = result.data.vResult.VALOR;

                spinner.setAttribute('hidden', '');
            })
            .catch(function (error) {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });
    }

    previsualizarFichaMercado = (e) => {
        let mercado = document.getElementById("FIL_mercado").value;
        const spinner = document.getElementById("spinner");
        const selectedItem = e.target.options[e.target.selectedIndex].text;
        
        if(mercado == ""){
            alert("Seleccione un mercado para visualizar la ficha")
            return;
        }

        spinner.removeAttribute('hidden');

        const url = `${API_URL}Reportes/Mercado/Preview?mercado=${mercado}`;
        axios.get(url)
            .then((data) => {
                this.setState({
                    contenidoHtmlMercado: data.data.Html,
                    selectedItem:selectedItem
                });

                let tab = {
                    Mercado: mercado,
                    Boton: "PREVISUALIZACIÓN"
                };

                fnRegistrarAuditoria(this.state.menus.lblReportes, this.state.menus.lblOpcionFicha, "MERCADO", tab);
                spinner.setAttribute('hidden', '');
            })
            .catch((error) => {
                spinner.setAttribute('hidden', '');
                alert("Error de comunicación: " + error);
            });
    }
   
    previsualizarFichaReigion = (e) => {
        let region = document.getElementById("FIL_region").value;
        const spinner = document.getElementById("spinner");
        
        const selectedItem = e.target.options[e.target.selectedIndex].text;

        if(region == ""){
            alert("Seleccione una región para visualizar la ficha")
            return;
        }

        spinner.removeAttribute('hidden');

        const url = `${API_URL}Reportes/Region/Preview?region=${region}`;
        axios.get(url)
            .then((data) => {
                this.setState({
                    contenidoHtmlRegion: data.data.Html,
                    selectedItem : selectedItem
                });

                let tab = {
                    Region: region,
                    Boton: "PREVISUALIZACIÓN"
                };

                fnRegistrarAuditoria(this.state.menus.lblReportes, this.state.menus.lblOpcionFicha, "REGION", tab);
                spinner.setAttribute('hidden', '');
            })
            .catch((error) => {
                spinner.setAttribute('hidden', '');
                alert("Error de comunicación: " + error);
            });
    }

    descargarFicha = (tipo) => {
        let itemui = tipo==="mercado" ? " un país " : " la región ";
        let item = document.getElementById("FIL_" + tipo).value;

        if(item === "" || item.indexOf("Seleccione")>-1) {
            alert("Seleccione " + itemui + "para descargar la ficha")
            return;
        }

        let tab = tipo==="mercado" ? { Mercado: item,Boton: "DESCARGAR FICHA"} : { Region: item,Boton: "DESCARGAR FICHA"} ;

        $("#div_alertas").removeClass("oculto");

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');
        
        fnRegistrarAuditoria(this.state.menus.lblReportes, this.state.menus.lblOpcionFicha, "REGION", tab);
        // window.location.href = `${API_URL}Reportes/Region?region=${region}`

        //refactor:
        let url= tipo==="mercado" ? "Reportes/Mercado?mercado" : "Reportes/Region?region";
        fetch(`${API_URL}${url}=${item}`)
        .then(response => response.blob())
        .then(blob => {
            const url = window.URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `Infotrade-reporte-${tipo === "region" ? "región" : tipo}-${this.state.selectedItem}.docx`;  
            document.body.appendChild(a);
            a.click();
            a.remove();
            spinner.setAttribute('hidden', 'true');
        })
        .catch(error => 
        {
            console.error("Error en la descarga:", error)
            spinner.setAttribute('hidden', 'true');
        }
        );        

    }
    
    fnCambiarTab = (tab) => {
        if(tab == "tab_mercado"){
            this.setState({
                tabMercado: true,
                tabRegion: false
            })
        }
        else{
            this.setState({
                tabMercado: false,
                tabRegion: true
            })
        }
    }

    render(){
        return (
            <React.Fragment>
                <HeaderReportesB />
                <MenuLateral />
                <input type='hidden' id='ip-machine' />
                <section style={NP1ESTILOS} className="content-wrapper">
                    <div className='content-header'>
                        <ol className="breadcrumb float-sm-right">
                            {/*
                            <li className="breadcrumb-item">
                                <a href="estadisticas">Home</a>
                            </li>
                            <li className="breadcrumb-item">Reportes</li>
                            <li className="breadcrumb-item active">
                                Ficha
                            </li>
*/}

                        </ol>
                        {/* <ul className="nav nav-tabs">
                            <li className="nav-item" onClick={() => this.fnCambiarTab('tab_mercado')}>
                                <a className={`nav-link ${this.state.tabMercado ? 'active' : ''}`} >Mercado</a>
                            </li>
                            <li className="nav-item" onClick={() => this.fnCambiarTab('tab_region')}>
                                <a className={`nav-link ${this.state.tabRegion ? 'active' : ''}`}  >Región</a>
                            </li>
                        </ul> */}
                    </div>
                    <div style={{display: `${this.state.tabMercado ? 'block': 'none'}`}}>
                        <div className="content-header">
                            <div className="container-fluid">
                                <div className="row mb-2">
                                    <div className="col-sm-6">
                                        <h1 className="m-0 text-dark">Informes de mercado </h1>
                                    </div>
                                    <div className="col-sm-6">
                                    </div>
                                </div>
                                <div className="row mb-2">
                                </div>
                            </div>
                        </div>
                        <section className="content-header">
                            <div className="container-fluid">
                                <div className="row" style={{width: "99%"}}>
                                    <div className="col-sm-5">
                                        <div className="form-group row">
                                            <label className="col-sm-2 col-form-label">Mercado</label>
                                            <div className="col-sm-10">
                                            <select name="FIL_mercado" id="FIL_mercado" className="custom-select" onChange={(event)=> {this.previsualizarFichaMercado(event)}}>
                                                {this.state.paises.map(pais => <option key={pais.PAIS_ID} value={pais.PAIS_ID} >{pais.DESCRIPCION}</option>)}
                                            </select>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-5">
                                        <div className="col-sm-10">
                                            <button type="button" className="btn btn-primary" onClick={()=> {this.descargarFicha("mercado")}} > Descargar</button>
                                        </div>
                                    </div>  
                                    <div className='col-sm-2'></div>                              
                                </div>
                                <br></br>
                                <div className="form-group" style={{textAlign: "left"}}>
                                    <div className="col-sm-12">
                                        <div>
                                            <div>
                                                <div style={{fontFamily: "auto", padding: "10px", border: "1px solid", minHeight: "500px", backgroundColor: "white", width: "70%" }}>
                                                    {this.state.contenidoHtmlMercado == "" ? " " : ReactHtmlParser(this.state.contenidoHtmlMercado)}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                    <div style={{display: `${this.state.tabRegion ? 'block': 'none'}`}}>
                        <div className="content-header">
                            <div className="container-fluid">
                                <div className="row mb-2">
                                    <div className="col-sm-6">
                                        <h1 className="m-0 text-dark">Informes de región</h1>
                                    </div>
                                    <div className="col-sm-6">
                                    </div>
                                </div>
                                <div className="row mb-2">
                                </div>
                            </div>
                        </div>
                        <section className="content-header">
                            <div className="container-fluid">
                                <div className="row" style={{width: "99%"}}>
                                    <div className="col-sm-5">
                                        <div className="form-group row">
                                            <label className="col-sm-2 col-form-label">Región</label>
                                            <div className="col-sm-10">
                                                <select name="FIL_region" id="FIL_region" className="custom-select" onChange={(event)=> {this.previsualizarFichaReigion(event)}}>
                                                    {this.state.regiones.map(region => <option key={region.DEPARTAMENTO} value={region.DEPARTAMENTO} >{region.DEPARTAMENTO}</option>)}
                                                </select>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="col-sm-5">
                                        <div className="col-sm-10">
                                            <button type="button" className="btn btn-primary" onClick={()=> {this.descargarFicha("region")}} > Descargar </button>
                                        </div>
                                    </div>
                                    <div className='col-sm-2'></div>                            
                                </div>
                                <br></br>
                                <div className="form-group" style={{textAlign: "left"}}>
                                    <div className="col-sm-12">
                                        <div>
                                            <div>
                                                <div style={{fontFamily: "auto", padding: "10px", border: "1px solid", minHeight: "500px", backgroundColor: "white", width: "70%" }}>
                                                    {this.state.contenidoHtmlRegion == "" ? " " : ReactHtmlParser(this.state.contenidoHtmlRegion)}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </section>
                    </div>
                </section>
                <FooterSesion />
                <div hidden id="spinner">
                    <span id="div_mensaje_spinner" className="div_comentario_spinner"></span>
                </div>
            </React.Fragment>
        );
    }
}