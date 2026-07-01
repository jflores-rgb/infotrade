import React, { Component } from 'react';
import axios from 'axios';
import { API_URL, MESES, PERIODO, NBTN1ESTILOS, NBTN2ESTILOS } from '../../Constantes';
import Autocomplete from 'react-autocomplete';
import { renderDataEmpresa } from '../../DataAutocomplete';
import Modal from 'react-awesome-modal';


export default class FiltroExportacionEmpExpPorEmp extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            anios: []
            , meses: []
            , periodo: []
            , Empresa: []
            , EmpresaFiltro: []
            , DataValue: ''
            , dRazonSocial: ''
            , dPalabraExacta: ''
            , valoresURL: [{
                RazonSocialURL: ""
                , PalabraExactaURL: ""
                , RucURL: ""
                , AnioURL: ""
                , MesInicialURL: ""
                , MesFinURL: ""
                , MesFinalURL: ""
            }]
            , visibleModalEmpresa: false
            , NroDocEmpresa: ""
            , RazonSocialEmpresa: ""
            , ConcatenadoEmpresa: ""
            , Anio: ""
            , MesFinal: ""

        }
        console.log(this.props.ValoresURL);
        this.state.Anio = this.props.ValoresURL.AnioURL;
        this.state.MesFinal = (this.props.ValoresURL.MesInicialURL == this.props.ValoresURL.MesFinURL) ? this.props.ValoresURL.MesInicialURL : '00'
        this.state.NroDocEmpresa = this.props.ValoresURL.RucURL;
        this.state.RazonSocialEmpresa = this.props.ValoresURL.RazonSocialURL;
        if (this.state.NroDocEmpresa != '' && this.state.RazonSocialURL != '')
            this.state.ConcatenadoEmpresa = this.state.NroDocEmpresa + " - " + this.state.RazonSocialEmpresa;
    }

    componentDidMount() {
        const url = `${API_URL}Comunes?TIPOCONSULTA=EjecutarCargaAnios`;
        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    anios: data.vResult
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });

        this.fnEmpresasListar();

        this.setState({ dRazonSocial: this.props.ValoresURL.RazonSocialURL });
        this.setState({ dPalabraExacta: this.props.ValoresURL.PalabraExactaURL });

        this.setState({
            meses: MESES,
            periodo: PERIODO
        });
    }

    fnEmpresasListar = () => {
        var url = `${API_URL}Comunes?TIPOCONSULTA=EjecutarEmpresa`;
        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    Empresa: data.vResult
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });
    }

    fnAutocompleteSelect = (e) => {
        var sValue = e.DataValue;
        this.setState({ DataValue: sValue });
        //document.getElementById("FEP_DataValue").value = sValue;                                  
    }

    fnOpenModalEmpresa() {

        this.state.EmpresaFiltro = [];
        document.getElementById('HDF_RadioNroDocEmpresa').value = "";
        document.getElementById('HDF_RadioRazonSocialEmpresa').value = "";
        document.getElementById('HDF_RadioEmpresa').value = "";
        document.getElementById("FIL_Ruc").value = "";
        document.getElementById("FIL_RazonSocial").value = "";
        //document.getElementById("FIL_nroDocumentoEmpresa").value = "";
        //document.getElementById("FIL_razonSocialEmpresa").value = "";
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

        this.state.EmpresaFiltro = [];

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
                    EmpresaFiltro: data.vResult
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

    render() {

        var sRazonSocial = this.state.dRazonSocial;
        var sPalabraExacta = this.state.dPalabraExacta;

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
                                <label style={{ paddingLeft: '70px', fontSize: '12px', fontFamily: 'Verdana' }}>RUC :</label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                <label>
                                    <input name="FIL_Ruc" style={{ width: '220px' }} className="form-control" id="FIL_Ruc" placeholder="Ingrese nro. RUC" />
                                </label>
                                <label style={{ paddingLeft: '20px', fontSize: '10px', fontFamily: 'Verdana' }}>(primeros dígitos del RUC)
                                </label>
                            </div>

                            <div>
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
                                        {this.state.EmpresaFiltro.map(resu =>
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
                    <div className='col-sm-6'>
                        <div class="form-group form-row">
                            <label className="col-sm-2 col-form-label"><span className="label-red">EMPRESA:</span></label>
                            <div className="col-sm-6">
                                <input name="FIL_concatenadoEmpresa" value={this.props.paramsUrl.filtro_ruc + ' - ' + this.props.paramsUrl.filtro_rucdescripcion} className="form-control" id="FIL_concatenadoEmpresa" placeholder="Click al Boton Seleccionar" />
                            </div>
                            <div className="col-sm-4">
                                <button style={NBTN1ESTILOS} type="button" id="FIL_ModalEmpresa" onClick={() => this.fnOpenModalEmpresa()} >SELECCIONAR</button>
                            </div>
                            <input name="FIL_nroDocumentoEmpresa" value={this.state.NroDocEmpresa} className="form-control" hidden={true} id="FIL_nroDocumentoEmpresa" />
                            <div className="autocomplete-wrapper" hidden={true}>
                                <Autocomplete
                                    value={this.state.DataValue}
                                    items={this.state.Empresa}
                                    placeholder={this.state.place}
                                    getItemValue={item => item.TEXTO}
                                    shouldItemRender={renderDataEmpresa}
                                    renderMenu={item => (
                                        <div className="dropdown">
                                            {item}
                                        </div>
                                    )}
                                    renderItem={(item, isHighlighted) =>
                                        <div className={`item ${isHighlighted ? 'selected-item' : ''}`}>
                                            {item.VALOR} / {item.TEXTO}
                                        </div>
                                    }
                                    onChange={(event, DataValue) => this.setState({ DataValue })}
                                    onSelect={DataValue => this.fnAutocompleteSelect({ DataValue })} />
                            </div>

                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">AÑO:</span></label>
                            <div className="col-sm-9">
                                <select name="FPB_anioinicio" id="FPB_anioinicio" className="custom-select" value={this.props.paramsUrl.filtro_anio} onChange={(e) => this.props.fnChangeControl(e)}>
                                    {this.state.anios.map(anio => <option key={anio.VALOR} value={anio.VALOR}>{anio.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>


                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">PERIODO:</span></label>
                            <div className="col-sm-9">
                                <select name="FPB_periodo" id="FPB_periodo" className="custom-select" value={this.props.paramsUrl.filtro_periodo} onChange={(e) => this.props.fnChangeControl(e)}>
                                    {this.state.periodo.map(periodo => <option key={periodo.VALOR} value={periodo.VALOR}>{periodo.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>



                </div>





            </React.Fragment >
        )
    }
}