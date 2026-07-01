import React from 'react';
import axios from 'axios';
import HeaderReportesB from '../Comunes/HeaderReportesB';
import MenuLateral from '../Comunes/MenuLateral';
import FooterSesion from '../Comunes/FooterSesion';
import TituloData from '../Comunes/TituloData';
import { API_URL, FN_RECUPERA_TOKEN, NP1ESTILOS, FN_FORMATEAR_NUMERO, GOOGLE_ANALYTICS_CODE } from '../../Constantes';
import FiltrosExportar from '../Filtros/FiltroReporteExportacionImportacion'
import Paginacion from '../Comunes/Paginacion';
import * as XLSX from 'xlsx';
import { fnRegistrarAuditoria, fnObtenerIp } from '../Utils/helpers';
import ReactGA from "react-ga";

export default class ReporteImportaciones extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            resultado: [],
            resultadototales: [],
            resultadototalesPagina: [],
            totalRegistros: 0,
            paginaActual: 1,
            paramsUrl: {},
            msgGeneralReporte: "",
            rangoMeses: 0,
            concurrenciaDescarga: 0,
            ocultar: "",
            menus: {},
        }

        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnReporteExcel = this.fnReporteExcel.bind(this);
        this.fnChangeControl = this.fnChangeControl.bind(this);
        this.fnChangeControlInput = this.fnChangeControlInput.bind(this);
    };

    componentDidMount() {
        let datosSession = FN_RECUPERA_TOKEN();

        if(datosSession == null){
            alert("Sesión expirada, por favor vuelva a ingresar sus credenciales.");
            window.location.href = "/login";
        }
        else{
            let codigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
            let url = `${API_URL}Comunes/ListarAniosDisponibles?tipo=2`;

            ReactGA.initialize(codigoGoogleAnalytics);
            ReactGA.pageview(window.location.pathname + window.location.search + datosSession.username);

            axios.get(url).then(res => res.data)
                .then((data) => {
                    let mesActual = new Date().getMonth() + 1
            
                    mesActual = mesActual.length == 1 ? `0${mesActual}` : mesActual;
                    document.body.className = "hold-transition sidebar-mini layout-fixed";
            
                    this.setState({
                        paramsUrl: {
                            filtro_anioinicio: data.vResult[0].ANIO,
                            filtro_aniofin: data.vResult[0].ANIO,
                            filtro_mesinicio: "01",
                            filtro_mesfin: "01",
                            filtro_pais: "",
                            filtro_region: "",
                            filtro_partida: "",
                            filtro_empresa: "",
                            filtro_producto: "",
                            filtro_tipo: "",
                            filtro_sector: "",
                            filtro_reporte: 2
                        }
                    });
                }).catch(error => {
                    alert('Error de comunicación con el Backend');
                });
        }

        this.fnObtenerTextos();
        this.fnObtenerParametroMsgGeneralReporte();
        this.fnObtenerParametroRangoMesesReporte();
        this.fnObtenerParametroConcurrenciaReporte();
        fnObtenerIp();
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
    
                fnRegistrarAuditoria(this.state.menus.lblReportes, this.state.menus.lblOpcionImportaciones, "INGRESO", "");
                spinner.setAttribute('hidden', '');
            })
            .catch(function (error) {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });
    }

    fnChangeControl(e){
        let datafilter = this.state.paramsUrl;
     
        switch (e.target.id) {
            case "FIL_anioinicio":
                datafilter.filtro_anioinicio = e.target.value;
                break;
            case "FIL_aniofin":
                datafilter.filtro_aniofin = e.target.value;
                break;
            case "FIL_mesinicio":
                datafilter.filtro_mesinicio = e.target.value;
                break;
            case "FIL_mesfin":
                datafilter.filtro_mesfin = e.target.value;
                break;
            case "FIL_pais":
                datafilter.filtro_pais = e.target.value;
                break;
            case "FIL_region":
                datafilter.filtro_region = e.target.value;
                break;
            case "FIL_codigoPartida":
                datafilter.filtro_partida = e.target.value;
                break;
            case "FIL_empresa":
                datafilter.filtro_empresa = e.target.value;
                break;
            case "FIL_producto":
                datafilter.filtro_producto = e.target.value;
                break;
            case "FIL_tipo":
                datafilter.filtro_tipo = e.target.value;
                break;
            case "FIL_sector":
                datafilter.filtro_sector = e.target.value;
                break;
        }

        this.setState({
            paramsUrl: datafilter
        });
    }

    fnObtenerParametroMsgGeneralReporte() {
        const url = `${API_URL}Comunes/ObtenerParametroMensajeGeneralReporte`;

        axios.post(url, { headers: { 'Accept': 'application/json' } })
            .then((data) => {
                this.setState({ "msgGeneralReporte": data.data.vResult.VALOR });
            })
            .catch(function (error) {
                alert('Error de comunicación');
            });
    }

    fnObtenerParametroRangoMesesReporte() {
        const url = `${API_URL}Comunes/ObtenerParametroRangoMesesReporte`;

        axios.post(url, { headers: { 'Accept': 'application/json' } })
            .then((data) => {
                this.setState({ rangoMeses: data.data.vResult.VALOR });
            })
            .catch(function (error) {
                alert('Error de comunicación');
            });
    }

    fnObtenerParametroConcurrenciaReporte() {
        const url = `${API_URL}Comunes/ObtenerParametroConcurrenciaReporte`;

        axios.post(url, { headers: { 'Accept': 'application/json' } })
            .then((data) => {
                this.setState({ concurrenciaDescarga: data.data.vResult.VALOR });
            })
            .catch(function (error) {
                alert('Error de comunicación');
            });
    }

    fnActualizarConcurrenciaReporte(tipo){
        const url = `${API_URL}Comunes/ActualizarConcurrenciaDescarga`;
        let datosSession = FN_RECUPERA_TOKEN();

        axios.post(url, 
            {
                Tipo: tipo,
                PerfilUsuario: datosSession.rol
            },
            { headers: { 'Accept': 'application/json' } })
            .then((data) => {
            })
            .catch(function (error) {
                alert('Error de comunicación');
            });
    }

    fnConsultarFiltros(indice, tipoConsulta){
        if (tipoConsulta == "P") {
            if (indice == this.state.paginaActual) {
                return;
            }
        }

        const url = `${API_URL}Reportes/Importaciones`;
        let anioInicial = this.state.paramsUrl.filtro_anioinicio;
        let anioFinal = this.state.paramsUrl.filtro_aniofin;
        let mesInicio = this.state.paramsUrl.filtro_mesinicio;
        let mesFinal = this.state.paramsUrl.filtro_mesfin;
        let pais = this.state.paramsUrl.filtro_pais;
        let departamento = this.state.paramsUrl.filtro_region;
        let partida = this.state.paramsUrl.filtro_partida;
        let empresa = this.state.paramsUrl.filtro_empresa;
        let producto = this.state.paramsUrl.filtro_producto;
        let tipo = this.state.paramsUrl.filtro_tipo;
        let sector = this.state.paramsUrl.filtro_sector;
        let pagina = indice;
        // let vDescripcionProducto1 = document.getElementById("FPB_descripcionproducto0").value;
        // let vCondicionProducto2 = document.getElementById("FPB_condicion1").value;
        // let vDescripcionProducto2 = document.getElementById("FPB_descripcionproducto1").value;
        // let vCondicionProducto3 = document.getElementById("FPB_condicion2").value;
        // let vDescripcionProducto3 = document.getElementById("FPB_descripcionproducto2").value;
        // let eDescripcionProducto1 = document.getElementById("FPB_edescripcionproducto0").value;
        // let eCondicionProducto2 = document.getElementById("FPB_econdicion1").value;
        // let eDescripcionProducto2 = document.getElementById("FPB_edescripcionproducto1").value;
        // let eCondicionProducto3 = document.getElementById("FPB_econdicion2").value;
        // let eDescripcionProducto3 = document.getElementById("FPB_edescripcionproducto2").value;
        let mensaje = this.fnValidarFechas(anioInicial, anioFinal, mesInicio, mesFinal);

        let paisObj = document.getElementById("FIL_pais")
        let paisNombre = paisObj.options[paisObj.selectedIndex].text;

        if(mensaje.length > 0){
            alert(mensaje);
            return;
        }

        if(pais == "" && departamento == "" && tipo == "" && sector == "" && partida == "" && empresa == ""){
            alert("Debe agregar más filtros a su consulta");
            return;
        }

        this.setState({paginaActual: indice});
        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        let reporte = {
            "FechaInicio": `01-${mesInicio}-${anioInicial}`,
            "FechaFin": `${new Date(parseInt(anioFinal), parseInt(mesFinal), 0).getDate()}-${mesFinal}-${anioFinal}`,
            "Empresa": empresa,
            "Mercado": pais,
            "Partida": partida,
            "Departamento": departamento,
            "DescripcionComercial": producto,
            "Tipo": tipo,
            "Sector": sector,
            "NumeroPagina": pagina,
            "DescripcionProducto1": "",
            "Condicion2": "",
            "DescripcionProducto2": "",
            "Condicion3": "",
            "DescripcionProducto3": "",
            "DescripcionProducto1E": "",
            "Condicion2E": "",
            "DescripcionProducto2E": "",
            "Condicion3E": "",
            "DescripcionProducto3E": ""

            // "DescripcionProducto1": vDescripcionProducto1,
            // "Condicion2": vCondicionProducto2,
            // "DescripcionProducto2": vDescripcionProducto2,
            // "Condicion3": vCondicionProducto3,
            // "DescripcionProducto3": vDescripcionProducto3,
            // "DescripcionProducto1E": eDescripcionProducto1,
            // "Condicion2E": eCondicionProducto2,
            // "DescripcionProducto2E": eDescripcionProducto2,
            // "Condicion3E": eCondicionProducto3,
            // "DescripcionProducto3E": eDescripcionProducto3
        };

        axios.post(url, reporte, { headers: { 'Accept': 'application/json' } })
            .then((data) => {
                if(data.data.RptData != null && data.data.RptData.length > 0){
                    this.setState({
                        resultado: data.data.RptData,
                        resultadototalesPagina: data.data.TotalesPagina,
                        resultadototales: data.data.Totales,
                        totalRegistros: data.data.TotalRegistros
                    }); 
                }
                else{
                    this.setState({
                        resultado: [],
                        resultadototales: {},
                        resultadototalesPagina: {},
                        totalRegistros: 0
                    });

                    alert(this.state.msgGeneralReporte);
                }

                reporte.Boton = "CONSULTA";
                delete reporte.DescripcionComercial;
                delete reporte.NumeroPagina;
                fnRegistrarAuditoria(this.state.menus.lblReportes, this.state.menus.lblOpcionImportaciones, "CONSULTAR", reporte, empresa, partida, paisNombre == "TODOS" ? "" : paisNombre);
                spinner.setAttribute('hidden', '');
            })
            .catch(function (error) {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });
    }

    fnReporteExcel(){
        let anioInicial = this.state.paramsUrl.filtro_anioinicio;
        let anioFinal = this.state.paramsUrl.filtro_aniofin;
        let mesInicio = this.state.paramsUrl.filtro_mesinicio;
        let mesFinal = this.state.paramsUrl.filtro_mesfin;
        let mensaje = this.fnValidarFechas(anioInicial, anioFinal, mesInicio, mesFinal);

        if(mensaje.length > 0){
            alert(mensaje);
            return;
        }

        const urlReporte = `${API_URL}Comunes/ObtenerParametroConcurrenciaReporteActual`;

        axios.post(urlReporte, { headers: { 'Accept': 'application/json' } })
        .then((data) => {
            if(data.data.vResult.VALOR == this.state.concurrenciaDescarga){
                alert('Se ha superado el limite de descargar concurrentes. Vuelva a intentarlo en unos minutos.');
            }
            else {
                const url = `${API_URL}Reportes/ImportacionesExcel`;
                
                let pais = this.state.paramsUrl.filtro_pais;
                let departamento = this.state.paramsUrl.filtro_region;
                let partida = this.state.paramsUrl.filtro_partida;
                let empresa = this.state.paramsUrl.filtro_empresa;
                let producto = this.state.paramsUrl.filtro_producto;
                let tipo = this.state.paramsUrl.filtro_tipo;
                let sector = this.state.paramsUrl.filtro_sector;
                // let vDescripcionProducto1 = document.getElementById("FPB_descripcionproducto0").value;
                // let vCondicionProducto2 = document.getElementById("FPB_condicion1").value;
                // let vDescripcionProducto2 = document.getElementById("FPB_descripcionproducto1").value;
                // let vCondicionProducto3 = document.getElementById("FPB_condicion2").value;
                // let vDescripcionProducto3 = document.getElementById("FPB_descripcionproducto2").value;
                // let eDescripcionProducto1 = document.getElementById("FPB_edescripcionproducto0").value;
                // let eCondicionProducto2 = document.getElementById("FPB_econdicion1").value;
                // let eDescripcionProducto2 = document.getElementById("FPB_edescripcionproducto1").value;
                // let eCondicionProducto3 = document.getElementById("FPB_econdicion2").value;
                // let eDescripcionProducto3 = document.getElementById("FPB_edescripcionproducto2").value;
                
                let paisObj = document.getElementById("FIL_pais")
                let paisNombre = paisObj.options[paisObj.selectedIndex].text;

                if(pais == "" && departamento == "" && tipo == "" && sector == "" && partida == "" && empresa == ""){
                    alert("Debe agregar más filtros a su consulta");
                    return;
                }

                const spinner = document.getElementById("spinner");
                spinner.removeAttribute('hidden');
                
                let reporte = {
                    "FechaInicio": `01-${mesInicio}-${anioInicial}`,
                    "FechaFin": `${new Date(parseInt(anioFinal), parseInt(mesFinal), 0).getDate()}-${mesFinal}-${anioFinal}`,
                    "Empresa": empresa,
                    "Mercado": pais,
                    "Partida": partida,
                    "Departamento": departamento,
                    "DescripcionComercial": producto,
                    "Tipo": tipo,
                    "Sector": sector,
                    "DescripcionProducto1": "",
                    "Condicion2": "",
                    "DescripcionProducto2": "",
                    "Condicion3": "",
                    "DescripcionProducto3": "",
                    "DescripcionProducto1E": "",
                    "Condicion2E": "",
                    "DescripcionProducto2E": "",
                    "Condicion3E": "",
                    "DescripcionProducto3E": ""

                    // "DescripcionProducto1": vDescripcionProducto1,
                    // "Condicion2": vCondicionProducto2,
                    // "DescripcionProducto2": vDescripcionProducto2,
                    // "Condicion3": vCondicionProducto3,
                    // "DescripcionProducto3": vDescripcionProducto3,
                    // "DescripcionProducto1E": eDescripcionProducto1,
                    // "Condicion2E": eCondicionProducto2,
                    // "DescripcionProducto2E": eDescripcionProducto2,
                    // "Condicion3E": eCondicionProducto3,
                    // "DescripcionProducto3E": eDescripcionProducto3                    
                };

                axios.post(url, reporte, { headers: { 'Accept': 'application/json' } })
                    .then((data) => {
                        if(data.data.RptData != null && data.data.RptData.length > 0){
                            this.fnActualizarConcurrenciaReporte(1);

                            const wb = XLSX.utils.book_new();
                            const filteredData = data.data.RptData.map(({ DescripcionComercial, ...rest }) => rest);
                            const ws = XLSX.utils.json_to_sheet(filteredData); 
        
                            // XLSX.utils.sheet_add_aoa(ws, [["Fecha embarque", "RUC", "Razón social", "Código partida", "Partida", "País", "Monto FOB (USD)", "Monto CIF (USD)", "Peso Neto Kg.", "Peso Bruto Kg.", "Cantidad", "Descripción comercial", "Sector", "Tipo sector"]], { origin: "A1"});
                            // ws["!cols"] = [ { wpx: 90 }, { wpx: 90 }, { wpx: 200 }, { wpx: 90 }, { wpx: 300 }, { wpx: 90 }, { wpx: 90 }, { wpx: 90 }, { wpx: 90 }, { wpx: 90 }, { wpx: 60 }, { wpx: 450 }, { wpx: 110 }, { wpx: 90 }];
                            XLSX.utils.sheet_add_aoa(ws, [["Fecha embarque", "RUC", "Razón social", "Código partida", "Partida", "País", "Monto FOB (USD)", "Monto CIF (USD)", "Peso Neto Kg.", "Peso Bruto Kg.", "Cantidad", "Sector", "Tipo sector"]], { origin: "A1"});
                            ws["!cols"] = [ { wpx: 90 }, { wpx: 90 }, { wpx: 200 }, { wpx: 90 }, { wpx: 300 }, { wpx: 90 }, { wpx: 90 }, { wpx: 90 }, { wpx: 90 }, { wpx: 90 }, { wpx: 60 }, { wpx: 110 }, { wpx: 90 }];
                            XLSX.utils.book_append_sheet(wb, ws, 'Importaciones');
                            XLSX.writeFile(wb, `RptImportaciones.xlsx`);     
                            
                            this.fnActualizarConcurrenciaReporte(2);
                        }
                        else{
                            alert(this.state.msgGeneralReporte);
                        }
                        
                        reporte.Boton = "EXPORTAR A EXCEL";
                        delete reporte.DescripcionComercial;
                        delete reporte.NumeroPagina;
                        fnRegistrarAuditoria(this.state.menus.lblReportes, this.state.menus.lblOpcionImportaciones, "EXPORTAR EXCEL", reporte, empresa, partida, paisNombre == "TODOS" ? "" : paisNombre);
                        spinner.setAttribute('hidden', '');
                    })
                    .catch(function (error) {
                        spinner.setAttribute('hidden', '');
                        alert('Error de comunicación: ' + error);
                    });
            }
        })
        .catch(function (error) {
            alert('Error de comunicación');
        });

    }

    fnCalcularRangoMeses(fechaIni, fechaFin){
        let months = 0;

        months = (fechaFin.getFullYear() - fechaIni.getFullYear()) * 12;
        months -= fechaIni.getMonth();
        months += fechaFin.getMonth();

        return (months <= 0 ? 0 : months) + 1;
    }

    fnChangeControlInput(input, value, text) {
        let datafilter = this.state.paramsUrl;

        if (input == "HDF_RadioCodigoPartida") {
            if(value != ""){
                datafilter.filtro_partida = value;
                datafilter.filtro_partida_desc = `${value} - ${text}`;
            }
            else{
                datafilter.filtro_partida = "";
                datafilter.filtro_partida_desc = "";
            }
        }

        if (input == "HDF_RadioNroDocEmpresa") {
            if(value != ""){
                datafilter.filtro_empresa = value;
                datafilter.filtro_empresa_desc = `${value} - ${text}`;
            }
            else{
                datafilter.filtro_empresa = "";
                datafilter.filtro_empresa_desc = "";
            }
            
        }
        
        this.setState({
            paramsUrl: datafilter
        });
    }

    fnValidarFechas(anioInicio, anioFin, mesInicio, mesFin){
        let mensaje = "";

        if(parseInt(anioInicio) > parseInt(anioFin)){
            mensaje = mensaje + "El año inicial es mayor a el año final. </br>";
        }

        if(parseInt(anioInicio) == parseInt(anioFin)){
            if(parseInt(mesInicio) > parseInt(mesFin)){
                mensaje = mensaje + "El mes inicial es mayor a el mes final. </br>";
            }
        }

        if(mensaje.length == 0){
            let fecha1 = new Date(parseInt(anioInicio), parseInt(mesInicio) - 1, 1);
            let fecha2 = new Date(parseInt(anioFin), parseInt(mesFin) - 1, new Date(parseInt(anioFin), parseInt(mesFin), 0).getDate());

            const meses = this.fnCalcularRangoMeses(fecha1, fecha2);

            if(meses > parseInt(this.state.rangoMeses)){
                mensaje = mensaje + `No se puede mostrar más de ${this.state.rangoMeses} ${this.state.rangoMeses == "1" ? "mes" : "meses"} de información.`;
            }
        }

        return mensaje;
    }

    fnRegistrarAuditoria(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA, vJSON) {
        const url = `${API_URL}user/RegistrarAuditoria`;

        axios.post(url,
            {
                "UsuarioAuditoria": vUSUARIO,
                "CodigoOpcionAuditoria": vCODIGO_OPCION,
                "CodigoPaginaAuditoria": vCODIGO_PAGINA,
                "CodigoSubPaginaAuditoria": vCODIGO_SUBPAGINA,
                "Json": vJSON
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((data) => {

                if (data.data.CODIGO_ERROR == "0") {
                    // alert("Auditoria correcta...");
                }
            })
            .catch(function (error) {
                console.log(error);
                alert('Error de comunicación');
            });
    }

    render() {
        return (
            <React.Fragment>
                <HeaderReportesB></HeaderReportesB>
                <MenuLateral></MenuLateral>
                <input type='hidden' id='ip-machine' />
                <input type='hidden' id='tipo-reporte' value="2" />
                <section style={NP1ESTILOS} className="content-wrapper">
                    <div className="content-header">
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    <h1 className="m-0 text-dark">Descarga de información de importaciones</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        
                                    </ol>
                                </div>
                            </div>
                            <div className="row mb-2">
                                <div className="col-sm-9">
                                    <TituloData />
                                </div>
                            </div>
                        </div>
                    </div>
                    <section className="content">
                        <div className="container-fluid">
                            <FiltrosExportar paramsUrl={this.state.paramsUrl} fnChangeControl={this.fnChangeControl} fnChangeControlInput={this.fnChangeControlInput}></FiltrosExportar>
                            <form>
                                <div className="form-group text-center mt-4">
                                    <button type="button" className="btn btn-danger" id="FPB_consultar" onClick={ () => this.fnConsultarFiltros(1, "C") } ><i className="fas fa-search"></i> Consultar</button>
                                    &nbsp;&nbsp;
                                    <button type="button" className="btn btn-success" id="FPB_exportar" onClick={ () => this.fnReporteExcel() } ><i className="fas fa-download"></i> Exportar a Excel</button>
                                </div>
                                <hr />
                                <div className="row">
                                    <div className="row col-sm-9">
                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                        <h3>Resultados de búsqueda </h3>
                                    </div>
                                </div>
                                <hr />
                                <div className="table-responsive" id="resultadoBusqueda">
                                    <table id="tblCuadroAcumulado" className="table table-bordered" style={{textAlign: "left"}}>
                                        <thead style={{fontSize: "12px"}}>
                                            <tr key="01">
                                                <th scope="col">Fecha de embarque</th>
                                                <th scope="col">RUC</th>
                                                <th scope="col">Razón social</th>
                                                <th scope="col">Sector</th>
                                                <th scope="col">Subsector</th>     
                                                <th scope="col">Partida</th>
                                                
                                                <th scope="col">Descripción comercial</th>
                                                <th scope="col">Mercado origen</th>
                                                <th scope="col">Monto FOB (USD)</th>
                                                <th scope="col">Monto CIF (USD)</th>
                                                <th scope="col">Peso neto (kg)</th>
                                                <th scope="col">Peso bruto (kg)</th>
                                               
                                                <th scope="col">Cantidad</th>
                                                {/* <th scope="col">Descripción comercial</th> */}
                                                                                         
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {this.state.resultado.map((row, index) =>
                                                <tr key={index} className='table_td_text' style={{fontSize: "11px", fontWeight:"400"}}>
                                                    <td>{row.FechaEmbarque}</td>
                                                    <td>{row.Ruc}</td>
                                                    <td>{row.RazonSocial}</td>
                                                    <td>{row.Sector}</td>
                                                    <td>{row.TipoSector}</td>
                                                    <td>{row.CodigoPartida}</td>
                                              
                                                    <td>{row.DescripcionComercial}</td>
                                                    <td>{row.PaisOrigen}</td>
                                                    <td className="table_td_right4">{FN_FORMATEAR_NUMERO(row.MontoFob, 2, "N")}</td>
                                                    <td className="table_td_right4">{FN_FORMATEAR_NUMERO(row.MontoCif, 2, "N")}</td>
                                                    <td className="table_td_right4">{FN_FORMATEAR_NUMERO(row.PesoNeto, 2, "N")}</td>
                                                    <td className="table_td_right4">{FN_FORMATEAR_NUMERO(row.PesoBruto, 2, "N")}</td>
                                                   
                                                    <td className="table_td_right4">{FN_FORMATEAR_NUMERO(row.Cantidad, 2, "N")}</td>
                                                  
                                                    {/* <td>{row.DescripcionComercial}</td> */}
                                                    
                                                </tr>
                                            )}
                                        </tbody>
                                        {/*
                                        <tfoot>
                                            <tr key="02" style={{fontSize: "11px"}}>
                                                <td colSpan={5} style={{textAlign: "right", fontWeight: "bold"}}>Montos totales de la página</td>
                                                <td className="table_td_right5">{FN_FORMATEAR_NUMERO(this.state.resultadototalesPagina.MontoFob, 2, "N")}</td>
                                                <td className="table_td_right5">{FN_FORMATEAR_NUMERO(this.state.resultadototalesPagina.MontoCif, 2, "N")}</td>
                                                <td className="table_td_right5">{FN_FORMATEAR_NUMERO(this.state.resultadototalesPagina.PesoNeto, 2, "N")}</td>
                                                <td className="table_td_right5">{FN_FORMATEAR_NUMERO(this.state.resultadototalesPagina.PesoBruto, 2, "N")}</td>
                                                <td className="table_td_right5">{FN_FORMATEAR_NUMERO(this.state.resultadototalesPagina.Cantidad, 2, "N")}</td>
                                                <td colSpan={3}></td>
                                            </tr>
                                            <tr key="03" style={{fontSize: "11px"}}>
                                                <td colSpan={5} style={{textAlign: "right", fontWeight: "bold"}}>Montos totales de la consulta</td>
                                                <td className="table_td_right5">{FN_FORMATEAR_NUMERO(this.state.resultadototales.MontoFob, 2, "N")}</td>
                                                <td className="table_td_right5">{FN_FORMATEAR_NUMERO(this.state.resultadototales.MontoCif, 2, "N")}</td>
                                                <td className="table_td_right5">{FN_FORMATEAR_NUMERO(this.state.resultadototales.PesoNeto, 2, "N")}</td>
                                                <td className="table_td_right5">{FN_FORMATEAR_NUMERO(this.state.resultadototales.PesoBruto, 2, "N")}</td>
                                                <td className="table_td_right5">{FN_FORMATEAR_NUMERO(this.state.resultadototales.Cantidad, 2, "N")}</td>
                                                <td colSpan={3}></td>
                                            </tr>
                                        </tfoot>
                                        */}
                                    </table>
                                </div>
                                <div className="">
                                    <Paginacion clickHandler={this.fnConsultarFiltros} key={"1"} totalregistros={this.state.totalRegistros} paginactual={this.state.paginaActual} />
                                </div>
                            </form>
                        </div>
                    </section>
                </section>
                <FooterSesion></FooterSesion>
                <div hidden id="spinner">
                    <span id="div_mensaje_spinner" className="div_comentario_spinner">
                    </span>
                </div>
            </React.Fragment>
        );
    }
}