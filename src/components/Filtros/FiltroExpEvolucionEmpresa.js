import React, { Component } from 'react';
import axios from 'axios';
import { API_URL, MESES, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_ANIO, NBTN1ESTILOS, NBTN2ESTILOS } from '../../Constantes';
import Modal from 'react-awesome-modal';

export default class FiltroExpEvolucionEmpresa extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            anios1: []
            , anios2: []
            , meses1: []
            , meses2: []
            , Empresa: []
            , NroDocEmpresa: ""
            , RazonSocialEmpresa: ""
            , ConcatenadoEmpresa: ""
            , Pais: "US"
            , AnioInicial: "1994"
            , AnioFinal: "2020"
            , MesInicial: "01"
            , MesFinal: "03"
            , visibleModalEmpresa: false
        }

        this.state.NroDocEmpresa = this.props.ValoresURL.RucUrl;
        this.state.RazonSocialEmpresa = this.props.ValoresURL.RazonSocialURL;
        if (this.state.NroDocEmpresa != '' && this.state.RazonSocialURL != '')
            this.state.ConcatenadoEmpresa = this.state.NroDocEmpresa + " - " + this.state.RazonSocialEmpresa;

    }

    componentDidMount() {
        const url = `${API_URL}Comunes?TIPOCONSULTA=EjecutarCargaDeAnios`;
        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    anios1: data.vResult,
                    anios2: data.vResult
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });

        this.setState({
            meses1: MESES
            , meses2: MESES
            , AnioInicial: this.props.ValoresURL.AnioInicioURL
            , AnioFinal: this.props.ValoresURL.AnioFinURL
        });
    }

    fnChangeAnio1(e) {
        this.setState({
            AnioInicial: e.target.value
        });
    }

    fnChangeAnio2(e) {
        this.setState({
            AnioFinal: e.target.value
        });
    }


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
        // document.getElementById("FIL_nroDocumentoEmpresa").value = "";
        // document.getElementById("FIL_razonSocialEmpresa").value = "";
        // document.getElementById("FIL_concatenadoEmpresa").value = "";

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
        const EMPRESA_VALUE =  (this.props.paramsUrl.filtro_ruc == undefined || this.props.paramsUrl.filtro_ruc == "") ? "" : `${this.props.paramsUrl.filtro_ruc} - ${this.props.paramsUrl.filtro_rucdescripcion}`;
        return (
            <React.Fragment>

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
                    <div className='col-sm-3'>
                        <div class="form-group form-row">
                            <label className="col-sm-5 col-form-label"><span className="label-red">AÑO INICIAL:</span></label>
                            <div className="col-sm-7">
                                <select name="FIL_anioinicio" id="FIL_anioinicio" value={this.props.paramsUrl.filtro_anioinicio} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {this.state.anios1.map(anio => <option key={anio.VALOR} value={anio.VALOR}>{anio.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className='col-sm-3'>
                        <div class="form-group form-row">
                            <label className="col-sm-5 col-form-label"><span className="label-red">AÑO FINAL:</span></label>
                            <div className="col-sm-7">
                                <select name="FIL_aniofin" id="FIL_aniofin" value={this.props.paramsUrl.filtro_aniofin} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {this.state.anios2.map(anio => <option key={anio.VALOR} value={anio.VALOR}>{anio.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                    <div className='col-sm-6'>
                        <div class="form-group form-row">
                            <label className="col-sm-2 col-form-label"><span className="label-red">EMPRESA:</span></label>
                            <div className="col-sm-6">
                                <input name="FIL_concatenadoEmpresa" value={EMPRESA_VALUE} className="form-control" id="FIL_concatenadoEmpresa" placeholder="Click al Boton Seleccionar" />
                            </div>
                            <div className="col-sm-4">
                                <button style={NBTN1ESTILOS} type="button" id="FIL_ModalEmpresa" onClick={() => this.fnOpenModalEmpresa()} >SELECCIONAR</button>
                            </div>
                        </div>
                    </div>
                </div>

                {this.state.RazonSocialEmpresa != '' ?
                    <div className="row">
                        <div className="col-sm-12">
                            <div className="form-group mt-2">
                                <div className="form-row">
                                    <div className="col-sm-3">
                                        <input name="FIL_razonSocialEmpresa" value={this.state.RazonSocialEmpresa} className="form-control" hidden={true} id="FIL_razonSocialEmpresa" placeholder="razon social" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div> : null}


                {this.state.NroDocEmpresa != '' ?
                    <div className="row">
                        <div className="col-sm-12">
                            <div className="form-group mt-2">
                                <div className="form-row">

                                    <div className="col-sm-3">
                                        <input name="FIL_nroDocumentoEmpresa" value={this.state.NroDocEmpresa} className="form-control" hidden={true} id="FIL_nroDocumentoEmpresa" placeholder="" />
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div> : null}

                {this.state.RazonSocialEmpresa != '' ?
                    <div className="row">
                        <div className="col-sm-12">
                            <div className="form-group mt-2">
                                <div className="form-row">

                                    <div className="col-sm-3">
                                        <input name="FIL_razonSocialEmpresa" value={this.state.RazonSocialEmpresa} className="form-control" hidden={true} id="FIL_razonSocialEmpresa" placeholder="" />
                                    </div>

                                </div>
                            </div>
                        </div>
                    </div> : null}


            </React.Fragment>

        )
    }
}