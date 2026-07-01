import React from 'react';
import { API_URL, MESES, NBTN1ESTILOS, NBTN2ESTILOS } from '../../Constantes';
import axios from 'axios';
import Modal from 'react-awesome-modal';

export default class FiltroReporteExportacionImportacion extends React.Component {
    constructor(props) {
        super(props);
            this.state = {
                anios: [],
                meses: [], 
                paises: [], 
                regiones: [], 
                tipos: [],
                sectores: [],
                partidas: [],
                empresa: [],
                visibleModalPartida: false,
                visibleModalEmpresa: false
        }

        this.fnConsultarPartida = this.fnConsultarPartida.bind(this);
        this.fnConsultarEmpresa = this.fnConsultarEmpresa.bind(this);
    }

    componentDidMount() {
        let tipoReporte = document.getElementById("tipo-reporte").value;
        const url = `${API_URL}Comunes/ListarAniosDisponibles?tipo=${tipoReporte}`;
        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    anios: data.vResult
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });

        const urlPaises = `${API_URL}Comunes/ListaPaises`;
        axios.get(urlPaises).then(res => res.data)
            .then((data) => {
                var paisesInicial = [{
                    "PAIS_ID": "",
                    "DESCRIPCION": "Todos"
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
                    "DEPARTAMENTO": "Todos",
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

        const urlTipo = `${API_URL}Comunes/ListaTipos?tipo=1`;
        axios.get(urlTipo).then(res => res.data)
            .then((data) => {
                let tiposInicial = [{
                    "DESCRIPCION": "Todos",
                    "TIPO_ID": ""
                }]
                const TIPOS = tiposInicial.concat(data.vResult);
                
                this.setState({
                    tipos: TIPOS
                }, async () => {
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });

            const urlSector = `${API_URL}Comunes/ListaTipos?tipo=2`;
            axios.get(urlSector).then(res => res.data)
                .then((data) => {
                    let sectoresInicial = [{
                        "DESCRIPCION": "Todos",
                        "TIPO_ID": ""
                    }]
                    const SECTORES = sectoresInicial.concat(data.vResult);
                    
                    this.setState({
                        sectores: SECTORES
                    }, async () => {
                    });
                }).catch(error => {
                    alert('Error de comunicación con el Backend');
                });

        this.setState({
            meses: MESES
        });
    }

    fnOpenModalPartida() {
        this.state.partidas = [];

        document.getElementById('HDF_RadioCodigoPartida').value = "";
        document.getElementById('HDF_RadioDescripcionPartida').value = "";
        document.getElementById('HDF_RadioPartida').value = "";
        document.getElementById("FIL_Partida").value = "";
        document.getElementById("FIL_Descripcion").value = "";

        this.setState({
            visibleModalPartida: true
        });
    }

    fnConsultarPartida() {
        this.state.partidas = [];

        var sPartidaID = document.getElementById('HDF_RadioPartida').value;

        if (sPartidaID != "")
            if (document.getElementById(sPartidaID).checked == true)
                document.getElementById(sPartidaID).checked = false;

        var vPARTIDA = document.getElementById("FIL_Partida").value;
        var fDESCRIPCION = document.getElementById("FIL_Descripcion").value;
        var vDESCRIPCION = fDESCRIPCION.toUpperCase();

        const url = `${API_URL}Comunes/ListarPartidas?codigo=${vPARTIDA}&descripcion=${vDESCRIPCION}`;

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    partidas: data.vResult
                });

                spinner.setAttribute('hidden', '');
            }).catch(error => {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación con el Backend');
            });
    }

    fnChangeCheckPartida = (e) => {
        var vPartidaID = e.target.id;
        var vPartidaNAME = e.target.name;
        var vRadioTEXT = e.target.className;

        document.getElementById('HDF_RadioCodigoPartida').value = vPartidaNAME;
        document.getElementById('HDF_RadioDescripcionPartida').value = vRadioTEXT;

        var sPartidaID = document.getElementById('HDF_RadioPartida').value;

        if (sPartidaID != "")
            if (document.getElementById(sPartidaID).checked == true)
                document.getElementById(sPartidaID).checked = false;

        document.getElementById('HDF_RadioPartida').value = vPartidaID;
    }

    fncloseModalPartida() {
        this.setState({
            visibleModalPartida: false
        });

        var vCodigoPartida = document.getElementById('HDF_RadioCodigoPartida').value;
        var vDescripcionPartida = document.getElementById('HDF_RadioDescripcionPartida').value;

        this.setState({ CodigoPartida: vCodigoPartida });
        this.setState({ DescripcionPartida: vDescripcionPartida });

        this.props.fnChangeControlInput('HDF_RadioCodigoPartida', vCodigoPartida, vDescripcionPartida);

    }

    fnOpenModalEmpresa() {
        this.state.empresa = [];
        document.getElementById('HDF_RadioNroDocEmpresa').value = "";
        document.getElementById('HDF_RadioRazonSocialEmpresa').value = "";
        document.getElementById('HDF_RadioEmpresa').value = "";
        document.getElementById("FIL_Ruc").value = "";
        document.getElementById("FIL_RazonSocial").value = "";

        this.setState({
            visibleModalEmpresa: true
        });
    }

    fnConsultarEmpresa() {
        this.state.empresa = [];

        var sRadioID = document.getElementById('HDF_RadioEmpresa').value;

        if (sRadioID != "")
            if (document.getElementById(sRadioID).checked == true)
                document.getElementById(sRadioID).checked = false;

        var vRUC = document.getElementById("FIL_Ruc").value;
        var fRAZONSOCIAL = document.getElementById("FIL_RazonSocial").value;
        var vRAZONSOCIAL = fRAZONSOCIAL.toUpperCase();

        const url = `${API_URL}Comunes/ListarEmpresas?codigo=${vRUC}&descripcion=${vRAZONSOCIAL}`;

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    empresa: data.vResult
                });

                spinner.setAttribute('hidden', '');
            }).catch(error => {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación con el Backend');
            });
    }

    fnChangeCheckEmpresa = (e) => {
        var vRadioID = e.target.id;
        var vRadioNAME = e.target.name;
        var vRadioTEXT = e.target.className;

        document.getElementById('HDF_RadioNroDocEmpresa').value = vRadioNAME;
        document.getElementById('HDF_RadioRazonSocialEmpresa').value = vRadioTEXT;

        var sRadioID = document.getElementById('HDF_RadioEmpresa').value;

        if (sRadioID != "")
            if (document.getElementById(sRadioID).checked == true)
                document.getElementById(sRadioID).checked = false;

        document.getElementById('HDF_RadioEmpresa').value = vRadioID;
    }

    fncloseModalEmpresa() {
        this.setState({
            visibleModalEmpresa: false
        });

        var vNroDocEmpresa = document.getElementById('HDF_RadioNroDocEmpresa').value;
        var vRazonSocialEmpresa = document.getElementById('HDF_RadioRazonSocialEmpresa').value;

        this.setState({ NroDocEmpresa: vNroDocEmpresa });
        this.setState({ RazonSocialEmpresa: vRazonSocialEmpresa });

        this.props.fnChangeControlInput('HDF_RadioNroDocEmpresa', vNroDocEmpresa, vRazonSocialEmpresa);
    }

    render() {
        return (
            <React.Fragment>
                <div className="row">
                    <div className="col-md-6">
                        <div className="row">
                            <div className="col-sm-12">
                                <div className="form-group-reporte row">
                                    <label className="col-sm-2 col-form-label"><span className="label-red">Año inicio</span></label>
                                    <div className="col-sm-4">
                                        <select name="FIL_anioinicio" id="FIL_anioinicio" className="custom-select" value={this.props.paramsUrl.filtro_anioinicio} onChange={(e) => this.props.fnChangeControl(e)} >
                                            {this.state.anios.map(anio => <option key={anio.ANIO} value={anio.ANIO}>{anio.ANIO}</option>)}
                                        </select>
                                    </div>
                                    <label className="col-sm-2 col-form-label"><span className="label-red">Mes inicio</span></label>
                                    <div className="col-sm-4">
                                        <select name="FIL_mesinicio" id="FIL_mesinicio" className="custom-select" value={this.props.paramsUrl.filtro_mesinicio} onChange={(e) => this.props.fnChangeControl(e)} >
                                            {this.state.meses.map(mes => <option key={mes.VALOR} value={mes.VALOR} >{mes.TEXTO}</option>)}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="row"  >
                            <div className="col-sm-12">
                                <div className="form-group-reporte row">
                                    <label className="col-sm-2 col-form-label"><span className="label-red">Año fin</span></label>
                                    <div className="col-sm-4">
                                        <select name="FIL_aniofin" id="FIL_aniofin" className="custom-select" value={this.props.paramsUrl.filtro_aniofin} onChange={(e) => this.props.fnChangeControl(e)} >
                                            {this.state.anios.map(anio => <option key={anio.ANIO} value={anio.ANIO}>{anio.ANIO}</option>)}
                                        </select>
                                    </div>
                                    <label className="col-sm-2 col-form-label"><span className="label-red">Mes fin</span></label>
                                    <div className="col-sm-4">
                                        <select name="FIL_mesfin" id="FIL_mesfin" className="custom-select" value={this.props.paramsUrl.filtro_mesfin} onChange={(e) => this.props.fnChangeControl(e)} >
                                            {this.state.meses.map(mes => <option key={mes.VALOR} value={mes.VALOR} >{mes.TEXTO}</option>)}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-6">
                        <div className="row">
                            <div className="col-sm-12">
                                <div className="form-group-reporte row">
                                    <label className="col-sm-2 col-form-label"><span className="label-red">Mercado </span></label>
                                    <div className="col-sm-4">
                                        <select name="FIL_pais" id="FIL_pais" className="custom-select" value={this.props.paramsUrl.filtro_pais} onChange={(e) => this.props.fnChangeControl(e)} >
                                            {this.state.paises.map(pais => <option key={pais.PAIS_ID} value={pais.PAIS_ID} >{pais.DESCRIPCION}</option>)}
                                        </select>
                                    </div>
                                    <label className="col-sm-2 col-form-label"><span className="label-red">Región</span></label>
                                    <div className="col-sm-4">
                                        <select name="FIL_region" id="FIL_region" className="custom-select" value={this.props.paramsUrl.filtro_region} onChange={(e) => this.props.fnChangeControl(e)} >
                                            {this.state.regiones.map(region => <option key={region.DEPARTAMENTO} value={region.DEPARTAMENTO} >{region.DEPARTAMENTO}</option>)}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="row"  >
                            <div className="col-sm-12">
                                <div className="form-group-reporte row">
                                    <label className="col-sm-2 col-form-label"><span className="label-red">Sector</span></label>
                                    <div className="col-sm-4">
                                        <select name="FIL_tipo" id="FIL_tipo" className="custom-select" value={this.props.paramsUrl.filtro_tipo} onChange={(e) => this.props.fnChangeControl(e)} >
                                            {this.state.tipos.map(tipo => <option key={tipo.TIPO_ID} value={tipo.TIPO_ID} >{tipo.DESCRIPCION}</option>)}
                                        </select>
                                    </div>
                                    <label className="col-sm-2 col-form-label"><span className="label-red">Subsector</span></label>
                                    <div className="col-sm-4">
                                        <select name="FIL_sector" id="FIL_sector" className="custom-select" value={this.props.paramsUrl.filtro_sector} onChange={(e) => this.props.fnChangeControl(e)} >
                                            {this.state.sectores.map(sector => <option key={sector.TIPO_ID} value={sector.TIPO_ID} >{sector.DESCRIPCION}</option>)}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-md-6">
                        <div className="row">
                            <div className="col-sm-12">
                                <div className="form-group-reporte row">
                                    <label className="col-sm-2 col-form-label"><span className="label-red p-0">Partida</span></label>
                                    <div className="col-sm-7">
                                        <input name="FIL_codigoPartida" value={this.props.paramsUrl.filtro_partida_desc} className="form-control" id="FIL_codigoPartida" placeholder="Buscar partida" />
                                    </div>
                                    <div className="col-sm-3" style={{textAlign: "end"}}>
                                        <button style={NBTN1ESTILOS} type="button" id="FIL_ModalPartida" onClick={() => this.fnOpenModalPartida()} >Buscar partida</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div className="row"  >
                            <div className="col-sm-12">
                                <div className="form-group-reporte row">
                                    <label className="col-sm-2 col-form-label"><span className="label-red p-0">Empresa</span></label>
                                    <div className="col-sm-7">
                                        <input name="FIL_concatenadoEmpresa" value={this.props.paramsUrl.filtro_empresa_desc} className="form-control" id="FIL_concatenadoEmpresa" placeholder="Buscar empresa" />
                                    </div>
                                    <div className="col-sm-3" style={{textAlign: "end"}}>
                                        <button style={NBTN1ESTILOS} type="button" id="FIL_ModalEmpresa" onClick={() => this.fnOpenModalEmpresa()} >Buscar empresa</button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* <div className="row">
                    <div className="col-sm-12">
                        <div className="form-group-reporte mt-2">
                            <label htmlFor="formGroupExampleInput2"><span className="label-red">Descripción comercial</span></label>
                            <div className="row">
                                <div className="col-sm-6">
                                    <fieldset>
                                        <legend className="label-red">Términos a INCLUIR en la búsqueda</legend>
                                        <div className="col-sm-12">
                                            <div className="form-group-reporte form-row">
                                                <div className="col-sm-10">
                                                    <input name="FPB_descripcionproducto0" className="form-control parametro" id="FPB_descripcionproducto0" placeholder="producto 1" />
                                                </div>
                                                <div className="col-sm-2">
                                                    <select name="FPB_condicion1" id="FPB_condicion1" className="custom-select parametro" >
                                                        <option value="OR" >OR</option>
                                                        <option value="AND" >AND</option>
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="form-group-reporte form-row">
                                                <div className="col-sm-10">
                                                    <input name="FPB_descripcionproducto1" className="form-control parametro" id="FPB_descripcionproducto1" placeholder="producto 2" />
                                                </div>
                                                <div className="col-sm-2">
                                                    <select name="FPB_condicion2" id="FPB_condicion2" className="custom-select parametro" >
                                                        <option value="OR" >OR</option>
                                                        <option value="AND" >AND</option>
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="form-group-reporte form-row">
                                                <div className="col-sm-10">
                                                    <input name="FPB_descripcionproducto2" className="form-control parametro" id="FPB_descripcionproducto2" placeholder="producto 3" />
                                                </div>
                                            </div>
                                        </div>
                                    </fieldset>
                                </div>
                                <div className="col-sm-6">
                                    <fieldset>
                                        <legend className="label-red">Términos a DESCARTAR en la búsqueda</legend>
                                        <div className="col-sm-12">
                                            <div className="form-group-reporte form-row">
                                                <div className="col-sm-10">
                                                    <input name="FPB_edescripcionproducto0" className="form-control parametro" id="FPB_edescripcionproducto0" placeholder="producto 1" />
                                                </div>
                                                <div className="col-sm-2">
                                                    <select name="FPB_econdicion1" id="FPB_econdicion1" className="custom-select parametro" >
                                                        <option value="OR" >OR</option>
                                                        <option value="AND" >AND</option>
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="form-group-reporte form-row">
                                                <div className="col-sm-10">
                                                    <input name="FPB_edescripcionproducto1" className="form-control parametro" id="FPB_edescripcionproducto1" placeholder="producto 2" />
                                                </div>
                                                <div className="col-sm-2">
                                                    <select name="FPB_econdicion2" id="FPB_econdicion2" className="custom-select parametro" >
                                                        <option value="OR" >OR</option>
                                                        <option value="AND" >AND</option>
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="form-group-reporte form-row">
                                                <div className="col-sm-10">
                                                    <input name="FPB_edescripcionproducto2" className="form-control parametro" id="FPB_edescripcionproducto2" placeholder="producto 3" />
                                                </div>
                                            </div>
                                        </div>
                                    </fieldset>
                                </div>
                            </div>
                        </div>
                    </div>
                </div> */}
                <section>
                    <Modal visible={this.state.visibleModalPartida} width="800" height="470" align="center" effect="fadeInUp" onClickAway={() => this.fnOpenModalPartida()}>
                        <div className='p-4'>
                            <h3 align="center" style={{ color: 'red', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Verdana' }}>SELECCION DE PARTIDA</h3>
                            <br></br>
                            <div  style={{textAlign: "left"}}>
                                <label style={{ paddingLeft: '110px', fontSize: '12px', fontFamily: 'Verdana' }}>CODIGO :</label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                <label>
                                    <input name="FIL_Partida" style={{ width: '250px' }} className="form-control" id="FIL_Partida" placeholder="Ingrese codigo de Partida" maxLength="10" />
                                </label>
                                <label style={{ paddingLeft: '25px', fontSize: '10px', fontFamily: 'Verdana' }}>(primeros dígitos)
                                </label>
                            </div>
                            <div  style={{textAlign: "left"}}>
                                <label style={{ paddingLeft: '110px', fontSize: '12px', fontFamily: 'Verdana' }}>DESCRIPCION :</label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                <label>
                                    <input name="FIL_Descripcion" style={{ width: '250px' }} className="form-control" id="FIL_Descripcion" placeholder="Ingrese descripcion de Partida" maxLength="50" />
                                </label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                <label>
                                    <button style={NBTN1ESTILOS} type="button" id="FIL_ConsultarPartida" onClick={() => this.fnConsultarPartida()} >CONSULTAR</button>
                                </label>
                            </div>
                            <div id="divPartida" className='mb-4' style={{ overflowY: 'auto', height: '214px' }} >
                                <input type="hidden" defaultValue="" id="HDF_RadioPartida" />
                                <input type="hidden" defaultValue="" id="HDF_RadioCodigoPartida" />
                                <input type="hidden" defaultValue="" id="HDF_RadioDescripcionPartida" />
                                <table className="table table-bordered mb-0">
                                    <thead>
                                        <tr key="1">
                                            <th scope="col">Sel</th>
                                            <th scope="col">Código</th>
                                            <th scope="col">Descripción</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {this.state.partidas.map((resu, index) =>
                                            <tr key={index + 1}>
                                                <td><input type="radio" id={`SEL_RadioPartida_${index + 1}`} className={resu.DESCRIPCION} name={resu.PARTIDA} value={index + 1} onChange={this.fnChangeCheckPartida.bind()} /></td>
                                                <td>{resu.PARTIDA}</td>
                                                <td>{resu.DESCRIPCION}</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                            <div className='text-center'>
                                <button style={NBTN2ESTILOS} type="button" id="BTN_PartidaSeleccionar" onClick={() => this.fncloseModalPartida()} >SELECCIONAR Y CERRAR</button>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                            </div>
                        </div>
                    </Modal>
                </section>
                <section>
                    <Modal visible={this.state.visibleModalEmpresa} width="700" height="470" align="center" effect="fadeInUp" onClickAway={() => this.fnOpenModalEmpresa()}>
                        <div className='p-4'>
                            <h3 align="center" style={{ color: 'red', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Verdana' }}>SELECCION DE EMPRESA</h3>
                            <br></br>
                            <div style={{textAlign: "left"}}>
                                <label style={{ paddingLeft: '70px', fontSize: '12px', fontFamily: 'Verdana' }}>RUC :</label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                <label>
                                    <input name="FIL_Ruc" style={{ width: '220px' }} className="form-control" id="FIL_Ruc" placeholder="Ingrese nro. RUC" />
                                </label>
                                <label style={{ paddingLeft: '20px', fontSize: '10px', fontFamily: 'Verdana' }}>(primeros dígitos del RUC)
                                </label>
                            </div>
                            <div style={{textAlign: "left"}}>
                                <label style={{ paddingLeft: '70px', fontSize: '12px', fontFamily: 'Verdana' }}>RAZON SOCIAL :</label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                <label>
                                    <input name="FIL_RazonSocial" style={{ width: '220px' }} className="form-control" id="FIL_RazonSocial" placeholder="Ingrese Razón Social" />
                                </label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                <label>
                                    <button style={NBTN1ESTILOS} type="button" id="FIL_ConsultarEmpresa" onClick={() => this.fnConsultarEmpresa()} >CONSULTAR</button>
                                </label>
                            </div>
                            <div id="divEmpresa" className='mb-4' style={{ overflowY: 'auto', height: '214px' }} >
                                <input type="hidden" defaultValue="" id="HDF_RadioEmpresa" />
                                <input type="hidden" defaultValue="" id="HDF_RadioNroDocEmpresa" />
                                <input type="hidden" defaultValue="" id="HDF_RadioRazonSocialEmpresa" />
                                <input type="hidden" defaultValue="" id="HDF_RadioConcatenadoEmpresa" />
                                <table className="table table-bordered mb-0">
                                    <thead>
                                        <tr key="1">
                                            <th scope="col">Sel</th>
                                            <th scope="col">Nro. RUC</th>
                                            <th scope="col">Razon Social</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {this.state.empresa.map((resu, index) =>
                                            <tr key={index + 1}>
                                                <td><input type="radio" id={`SEL_RadioEmpresa_${index + 1}`} className={resu.DESCRIPCION} name={resu.RUC} value={index + 1} onChange={this.fnChangeCheckEmpresa.bind()} /></td>
                                                <td>{resu.RUC}</td>
                                                <td>{resu.DESCRIPCION}</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                            <div className='text-center' >
                                <button style={NBTN2ESTILOS} type="button" id="BTN_EmpresaSeleccionar" onClick={() => this.fncloseModalEmpresa()} >SELECCIONAR Y CERRAR</button>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                            </div>
                        </div>
                    </Modal>
                </section>
            </React.Fragment>
        );
    }
}