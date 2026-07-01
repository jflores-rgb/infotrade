import React, { Component } from 'react';
import axios from 'axios';
import { API_URL, MESES, BLOQUES, NADM1ESTILOS, GRUPO, SECTOR, SECTOR_PROMPERU, NBTN1ESTILOS, NBTN2ESTILOS } from '../../Constantes';
import Modal from 'react-awesome-modal';

export default class FiltroImpRankingPais extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            anios1: []
            , meses1: []
            , meses2: []
            , Paises: []
            , Empresa: []
            , Partidas: []
            , Bloques: []
            , grupo: []
            , sector: []
            , sectorPP: []
            , departamento: []
            , codigoGrupo: "00"
            , codigoSector: "00"
            , codigoSectorPP: "00"
            , CodigoPartida: ""
            , NroDocEmpresa: ""
            , RazonSocialEmpresa: ""
            , ConcatenadoEmpresa: ""
            , Bloque: "TODOS"
            , AnioInicial: "2020"
            , MesInicial: "01"
            , MesFinal: "01"
            , option: 'Partida'
            , checkedEmpresa: ''
            , visibleModalPartida: false
            , visibleModalEmpresa: false
            , valoresURL: [{
                CodigoPaisURL: ""
                , CodigoBloqueURL: ""
                , CodigoPartidaURL: ""
                , PartidaURL: ""
                , NumeroDocumentoURL: ""
                , RazonSocialURL: ""
                , AnioURL: ""
                , MesInicialURL: ""
                , MesFinURL: ""
                , IndicadorURL: ""
            }]
        }
        this.fnConsultarPartida = this.fnConsultarPartida.bind(this);
    }

    componentDidMount() {
        const url = `${API_URL}Comunes?TIPOCONSULTA=EjecutarCargaAnios`;
        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    anios1: data.vResult
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });

        this.fnDepartamentoListar();

        // const VALORES_URL = [
        //     {
        //         pCodigoPais: this.props.ValoresURL.CodigoPaisURL
        //         , pPais: this.props.ValoresURL.PaisURL
        //         , pTipoProceso: this.props.ValoresURL.TipoProcesoURL
        //         , pAnio: this.props.ValoresURL.AnioURL
        //         , pMesInicial: this.props.ValoresURL.MesInicialURL
        //         , pMesFin: this.props.ValoresURL.MesFinURL
        //     }];

        // var qCodigoPartida = this.props.ValoresURL.CodigoPartidaURL;
        // var qDescripcionPartida = this.props.ValoresURL.PartidaURL;
        // this.setState({ CodigoPartida: qCodigoPartida });
        // this.setState({ DescripcionPartida: qDescripcionPartida });

        // var qNumeroDocumento = this.props.ValoresURL.NumeroDocumentoURL;
        // var qRazonSocial = this.props.ValoresURL.RazonSocialURL;
        // var qConcatenadoEmpresa = "";

        // if (qNumeroDocumento != "") {
        //     qConcatenadoEmpresa = qNumeroDocumento + " - " + qRazonSocial;
        // }
        // this.setState({ NroDocEmpresa: qNumeroDocumento });
        // this.setState({ RazonSocialEmpresa: qRazonSocial });
        // this.setState({ ConcatenadoEmpresa: qConcatenadoEmpresa });

        this.setState({
            meses1: MESES
            , meses2: MESES
            , Bloques: BLOQUES
            , grupo: GRUPO
            , sector: SECTOR
            , sectorPP: SECTOR_PROMPERU
            // , valoresURL: VALORES_URL
        });
    }

    fnChangeGrupo(e) {
        this.setState({
            codigoGrupo: e.target.value
        });
    }

    fnChangeSector(e) {
        this.setState({
            codigoSector: e.target.value
        });
    }

    fnChangeSectorPP(e) {
        this.setState({
            codigoSectorPP: e.target.value
        });
    }

    fnChangeBloque(e) {
        this.setState({
            Bloque: e.target.value
        });
    }


    fnDepartamentoListar = () => {
        var url = `${API_URL}Comunes?TIPOCONSULTA=EjecutarDepartamento`;
        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    departamento: [{ CODIGO_DEPARTAMENTO: "00", DEPARTAMENTO: "TODOS LOS DEPARTAMENTOS" }, ...data.vResult]
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });
    }


    fnChangeControl(e) {
        const VALORES_URL = [
            {
                pCodigoPais: (e.target.id == "FIL_anioinicio" ? e.target.value : this.state.valoresURL[0].pCodigoPais)
                , pAnio: (e.target.id == "FIL_anioinicio" ? e.target.value : this.state.valoresURL[0].pAnio)
                , pMesInicial: (e.target.id == "FIL_mesinicio" ? e.target.value : this.state.valoresURL[0].pMesInicial)
                , pMesFin: (e.target.id == "FIL_mesfin" ? e.target.value : this.state.valoresURL[0].pMesFin)
                // , pPlabraexacta: (e.target.id == "FPB_palabraexacta" ? e.target.checked : this.state.valoresURL[0].pPlabraexacta)
            }
        ];
        this.setState({
            valoresURL: VALORES_URL
        });
        try {
            this.props.fnChangeAnioInicio((e.target.id == "FIL_anioinicio" ? e.target.value : this.state.valoresURL[0].pAnio));
        } catch (error) { }
    }


    ////////////////////////////////////////////////////////////////////////////////////////////////////////////
    //////////////////////////////////////// INICIO - MODAL "PARTIDAS" /////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////////////////////////////

    fnOpenModalPartida() {

        this.state.Partidas = [];
        document.getElementById('HDF_RadioCodigoPartida').value = "";
        document.getElementById('HDF_RadioPartida').value = "";
        document.getElementById("FIL_Partida").value = "";
        document.getElementById("FIL_Descripcion").value = "";

        this.setState({
            visibleModalPartida: true
            //    , OcultarTabla : true
        });
    }

    fncloseModalPartida() {
        this.setState({
            visibleModalPartida: false
        });

        var vCodigoPartida = document.getElementById('HDF_RadioCodigoPartida').value;
        var vDescripcionPartida = document.getElementById('HDF_RadioDescripcionPartida').value;

        this.setState({ CodigoPartida: vCodigoPartida });

        this.props.fnChangeControlInput('HDF_RadioCodigoPartida', vCodigoPartida, vDescripcionPartida);
    }


    fnConsultarPartida() {

        this.state.Partidas = [];

        var sPartidaID = document.getElementById('HDF_RadioPartida').value;

        if (sPartidaID != "")
            if (document.getElementById(sPartidaID).checked == true)
                document.getElementById(sPartidaID).checked = false;

        var vPARTIDA = document.getElementById("FIL_Partida").value;
        var fDESCRIPCION = document.getElementById("FIL_Descripcion").value;
        var vDESCRIPCION = fDESCRIPCION.toUpperCase();

        const url = `${API_URL}Comunes?TIPOCONSULTA=EjecutarBuscarDatosPartida&PARTIDA=` + vPARTIDA + `&DESCRIPCION=` + vDESCRIPCION;

        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    Partidas: data.vResult
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });
    }

    fnChangeCheckPartida = (e) => {

        var vPartidaID = e.target.id;
        var vPartidaNAME = e.target.name;
        var vPartidaVALUE = e.target.value;
        var vRadioTEXT = e.target.className;

        document.getElementById('HDF_RadioCodigoPartida').value = vPartidaNAME;
        document.getElementById('HDF_RadioDescripcionPartida').value = vRadioTEXT;

        var sPartidaID = document.getElementById('HDF_RadioPartida').value;

        if (sPartidaID != "")
            if (document.getElementById(sPartidaID).checked == true)
                document.getElementById(sPartidaID).checked = false;

        document.getElementById('HDF_RadioPartida').value = vPartidaID;
    }

    ////////////////////////////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////// FIN - MODAL "PARTIDAS" //////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////////////////////////////




    ////////////////////////////////////////////////////////////////////////////////////////////////////////////
    ///////////////////////////////////////// INICIO - MODAL "EMPRESAS" ////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////////////////////////////

    fnOpenModalEmpresa() {

        this.state.Empresa = [];
        document.getElementById('HDF_RadioNroDocEmpresa').value = "";
        document.getElementById('HDF_RadioRazonSocialEmpresa').value = "";
        document.getElementById('HDF_RadioEmpresa').value = "";
        document.getElementById("FIL_Ruc").value = "";
        document.getElementById("FIL_RazonSocial").value = "";
        document.getElementById("FIL_nroDocumentoEmpresa").value = "";
        document.getElementById("FIL_razonSocialEmpresa").value = "";
        document.getElementById("FIL_concatenadoEmpresa").value = "";

        this.setState({
            visibleModalEmpresa: true
            //    , OcultarTabla : true
        });
    }


    fncloseModalEmpresa() {
        this.setState({
            visibleModalEmpresa: false
        });

        var vNroDocEmpresa = document.getElementById('HDF_RadioNroDocEmpresa').value;
        var vRazonSocialEmpresa = document.getElementById('HDF_RadioRazonSocialEmpresa').value;
        var vConcatenadoEmpresa = "";
        if (vNroDocEmpresa != "") {
            vConcatenadoEmpresa = vNroDocEmpresa + " - " + vRazonSocialEmpresa;
        }
        this.setState({ NroDocEmpresa: vNroDocEmpresa });
        this.setState({ RazonSocialEmpresa: vRazonSocialEmpresa });
        this.setState({ ConcatenadoEmpresa: vConcatenadoEmpresa });

        this.props.fnChangeControlInput('HDF_RadioNroDocEmpresa', vNroDocEmpresa, vRazonSocialEmpresa);
    }


    fnConsultarEmpresa() {

        this.state.Empresa = [];

        var sRadioID = document.getElementById('HDF_RadioEmpresa').value;

        if (sRadioID != "")
            if (document.getElementById(sRadioID).checked == true)
                document.getElementById(sRadioID).checked = false;

        var vRUC = document.getElementById("FIL_Ruc").value;
        var fRAZONSOCIAL = document.getElementById("FIL_RazonSocial").value;
        var vRAZONSOCIAL = fRAZONSOCIAL.toUpperCase();

        const url = `${API_URL}Comunes?TIPOCONSULTA=EjecutarBuscarDatosEmpresa&NUMERODOCUMENTO=` + vRUC + `&RAZONSOCIAL=` + vRAZONSOCIAL;

        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    Empresa: data.vResult
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });
    }


    fnChangeCheckEmpresa = (e) => {

        var vRadioID = e.target.id;
        var vRadioNAME = e.target.name;
        var vRadioVALUE = e.target.value;
        var vRadioTEXT = e.target.className;

        document.getElementById('HDF_RadioNroDocEmpresa').value = vRadioNAME;
        document.getElementById('HDF_RadioRazonSocialEmpresa').value = vRadioTEXT;

        var sRadioID = document.getElementById('HDF_RadioEmpresa').value;

        if (sRadioID != "")
            if (document.getElementById(sRadioID).checked == true)
                document.getElementById(sRadioID).checked = false;

        document.getElementById('HDF_RadioEmpresa').value = vRadioID;
    }

    ////////////////////////////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////// FIN - MODAL "EMPRESAS" //////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////////////////////////////


    render() {

        const { departamento } = this.state;

        return (
            <React.Fragment>

                {/*////////////////////////////////////////////////////////////////*/}
                {/*/////////////////////// MODAL - "PARTIDAS"//////////////////////*/}
                {/*////////////////////////////////////////////////////////////////*/}
                <section>
                    <Modal visible={this.state.visibleModalPartida} width="800" height="470" align="center" effect="fadeInUp" onClickAway={() => this.fnOpenModalPartida()}>
                        <div className='p-4'>
                            <h3 align="center" style={{ color: 'red', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Verdana' }}>SELECCION DE PARTIDAS</h3>
                            <br></br>

                            <div>
                                <label style={{ paddingLeft: '110px', fontSize: '12px', fontFamily: 'Verdana' }}>CODIGO:</label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                <label>
                                    <input name="FIL_Partida" style={{ width: '250px' }} className="form-control" id="FIL_Partida" placeholder="Ingrese codigo de Partida" />
                                </label>
                                <label style={{ paddingLeft: '25px', fontSize: '10px', fontFamily: 'Verdana' }}>(primeros dígitos)
                                </label>
                            </div>

                            <div>
                                <label style={{ paddingLeft: '110px', fontSize: '12px', fontFamily: 'Verdana' }}>DESCRIPCION:</label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                <label>
                                    <input name="FIL_Descripcion" style={{ width: '250px' }} className="form-control" id="FIL_Descripcion" placeholder="Ingrese descripcion de Partida" />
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
                                            <th scope="col">Vigencia</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {this.state.Partidas.map(resu =>
                                            <tr key={resu.INDICE}>
                                                <td><input type="radio" id={`SEL_RadioPartida_${resu.INDICE}`} className={resu.DESCRIPCION} name={resu.PARTIDA} value={resu.INDICE} onChange={this.fnChangeCheckPartida.bind()} /></td>
                                                <td>{resu.PARTIDA}</td>
                                                <td>{resu.DESCRIPCION}</td>
                                                <td>{resu.PARTIDA_VIGENCIA}</td>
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


                {/*////////////////////////////////////////////////////////////////*/}
                {/*/////////////////////// MODAL - "EMPRESAS"//////////////////////*/}
                {/*////////////////////////////////////////////////////////////////*/}
                <section>
                    <Modal visible={this.state.visibleModalEmpresa} width="700" height="470" align="center" effect="fadeInUp" onClickAway={() => this.fnOpenModalEmpresa()}>
                        <div className='p-4'>
                            <h3 align="center" style={{ color: 'red', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Verdana' }}>SELECCION DE EMPRESA</h3>
                            <br></br>

                            <div>
                                <label style={{ paddingLeft: '70px', fontSize: '12px', fontFamily: 'Verdana' }}>RUC:</label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                <label>
                                    <input name="FIL_Ruc" style={{ width: '220px' }} className="form-control" id="FIL_Ruc" placeholder="Ingrese nro. RUC" />
                                </label>
                                <label style={{ paddingLeft: '20px', fontSize: '10px', fontFamily: 'Verdana' }}>(primeros dígitos del RUC)
                                </label>
                            </div>

                            <div>
                                <label style={{ paddingLeft: '70px', fontSize: '12px', fontFamily: 'Verdana' }}>RAZON SOCIAL:</label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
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
                                        {this.state.Empresa.map(resu =>
                                            <tr key={resu.INDICE}>
                                                <td><input type="radio" id={`SEL_RadioEmpresa_${resu.INDICE}`} className={resu.RAZONSOCIAL} name={resu.RUC} value={resu.INDICE} onChange={this.fnChangeCheckEmpresa.bind()} /></td>
                                                <td>{resu.RUC}</td>
                                                <td>{resu.RAZONSOCIAL}</td>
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




                <div className="row">
                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">AÑO:</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_anioinicio" id="FIL_anioinicio" value={this.props.paramsUrl.filtro_anio} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {this.state.anios1.map(anio => <option key={anio.VALOR} value={anio.VALOR}>{anio.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">MES INICIO:</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_mesinicio" id="FIL_mesinicio" value={this.props.paramsUrl.filtro_mesinicio} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {this.state.meses1.map(mes => <option key={mes.VALOR} value={mes.VALOR} >{mes.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">MES FIN:</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_mesfin" id="FIL_mesfin" value={this.props.paramsUrl.filtro_mesfin} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {this.state.meses2.map(mes => <option key={mes.VALOR} value={mes.VALOR} >{mes.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                </div>


                <div className="row">

                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">GRUPO:</span></label>

                            <div className="col-sm-9">
                                <select name="FIL_grupo" id="FIL_grupo" value={this.props.paramsUrl.filtro_grupo} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {this.state.grupo.map(grupo => <option key={grupo.VALOR} value={grupo.VALOR}>{grupo.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">SECTOR:</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_sector" id="FIL_sector" value={this.props.paramsUrl.filtro_sector} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {this.state.sector.map(sector => <option key={sector.VALOR} value={sector.VALOR} >{sector.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">SECTOR PROMPERU:</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_sectorPP" id="FIL_sectorPP" value={this.props.paramsUrl.filtro_sector_promperu} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {this.state.sectorPP.map(sectorPP => <option key={sectorPP.VALOR} value={sectorPP.VALOR} >{sectorPP.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                </div>





                <div className="row">

                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">BLOQUE :</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_Bloque" id="FIL_Bloque" value={this.props.paramsUrl.filtro_bloque} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {this.state.Bloques.map(bloques => <option key={bloques.VALOR} value={bloques.VALOR} >{bloques.TEXTO}</option>)}
                                </select>
                            </div>

                        </div>
                    </div>
                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">FOB Minimo:</span></label>
                            <div className="col-sm-9">
                                <input name="FIL_valorFOB" className="form-control" id="FIL_valorFOB" placeholder="" value={this.props.paramsUrl.filtro_fob} onChange={(e) => this.props.fnChangeControl(e)} />
                            </div>
                        </div>
                    </div>
                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">UBIGEO FISCAL:</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_valorDEP" id="FIL_valorDEP" value={this.props.paramsUrl.filtro_departamento_fiscal} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {departamento.map(item => <option key={item.CODIGO_DEPARTAMENTO} value={item.CODIGO_DEPARTAMENTO}>{item.DEPARTAMENTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                </div>




                <div className="row">

                    <div className='col-sm-6'>
                        <div class="form-group form-row">
                            <label className="col-sm-2 col-form-label"><span className="label-red">PARTIDA:</span></label>
                            <div className="col-sm-6">
                                <input name="FIL_codigoPartida" value={this.props.paramsUrl.filtro_partida} className="form-control" id="FIL_codigoPartida" placeholder="Todas las partidas" />
                            </div>
                            <div className="col-sm-4">
                                <button style={NBTN1ESTILOS} type="button" id="FIL_ModalPartida" onClick={() => this.fnOpenModalPartida()} >PARTIDA</button>
                            </div>

                        </div>
                    </div>
                    <div className='col-sm-6'>
                        <div class="form-group form-row">
                            <label className="col-sm-2 col-form-label"><span className="label-red">EMPRESA:</span></label>
                            <div className="col-sm-6">
                                <input name="FIL_concatenadoEmpresa" value={this.props.paramsUrl.filtro_ruc + ' - ' + this.props.paramsUrl.filtro_rucdescripcion} className="form-control" id="FIL_concatenadoEmpresa" placeholder="Click al Boton Seleccionar" />
                            </div>
                            <div className="col-sm-4">
                                <button style={NBTN1ESTILOS} type="button" id="FIL_ModalEmpresa" onClick={() => this.fnOpenModalEmpresa()} >SELECCIONAR</button>
                            </div>

                        </div>
                    </div>
                </div>




                <div className="row">
                    <div className="col-sm-12">
                        <div className="form-group mt-2">
                            <div className="form-row">

                                <div className="col-sm-3">
                                    <input name="FIL_nroDocumentoEmpresa" value={this.props.paramsUrl.filtro_ruc} className="form-control" hidden={true} id="FIL_nroDocumentoEmpresa" placeholder="" />
                                </div>

                            </div>
                        </div>
                    </div>
                </div>

                <div className="row">
                    <div className="col-sm-12">
                        <div className="form-group mt-2">
                            <div className="form-row">

                                <div className="col-sm-3">
                                    <input name="FIL_razonSocialEmpresa" value={this.state.filtro_rucdescripcion} className="form-control" hidden={true} id="FIL_razonSocialEmpresa" placeholder="" />
                                </div>

                            </div>
                        </div>
                    </div>
                </div>


            </React.Fragment>

        )
    }
}