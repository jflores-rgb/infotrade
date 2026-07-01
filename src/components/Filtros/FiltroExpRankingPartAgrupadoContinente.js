import React, { Component } from 'react';
import axios from 'axios';
import { API_URL, MESES, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_ANIO, NADM1ESTILOS, ICONTINENTES, EGRUPO, SECTOR, SECTOR_PROMPERU, NBTN1ESTILOS, NBTN2ESTILOS } from '../../Constantes';
import Modal from 'react-awesome-modal';
import FiltroUbigeoFiscal from '../Filtros/FiltroUbigeoFiscal';

export default class FiltroExpRankingPartAgrupadoBloque extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            anios1: []
            , meses1: []
            , meses2: []
            , Empresa: []
            , Paises: []
            , grupo: []
            , sector: []
            , sectorPP: []
            , Continentes: []
            , departamentos: []
            , Bloque: "00"
            , codigoGrupo: "00"
            , codigoSector: "00"
            , codigoSectorPP: "00"
            , codigoUbigeo: "00"
            , NroDocEmpresa: ""
            , RazonSocialEmpresa: ""
            , ConcatenadoEmpresa: ""
            , Pais: "00"
            , AnioInicial: "2020"
            , MesInicial: "01"
            , MesFinal: "01"
            , option: 'Partida'
            , checkedEmpresa: ''
            , visibleModalEmpresa: false
            , valoresURL: [{
                CodigoPaisURL: ""
                , PaisURL: ""
                , TipoProcesoURL: ""
                , AnioURL: ""
                , MesInicialURL: ""
                , MesFinURL: ""
            }]
        }
        this.fnConsultarEmpresa = this.fnConsultarEmpresa.bind(this);
    }

    fnPaisListar = () => {
        var url = `${API_URL}Comunes?TIPOCONSULTA=EjecutarPais`;
        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    Paises: data.vResult
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });

        // this.fnUbigeoListar();
    }
    componentDidMount() {
        this.fnPaisListar();
        const url = `${API_URL}Comunes?TIPOCONSULTA=EjecutarCargaAnios`;
        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    anios1: data.vResult
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });

        // const VALORES_URL = [
        //     {
        //           pCodigoPais: this.props.ValoresURL.CodigoPaisURL
        //         , pPais: this.props.ValoresURL.PaisURL
        //         , pTipoProceso: this.props.ValoresURL.TipoProcesoURL
        //         , pAnio: this.props.ValoresURL.AnioURL
        //         , pMesInicial: this.props.ValoresURL.MesInicialURL
        //         , pMesFin: this.props.ValoresURL.MesFinalURL
        //     }];

        this.setState({
            meses1: MESES
            , meses2: MESES
            , Continentes: ICONTINENTES
            , grupo: EGRUPO
            , sector: SECTOR
            , sectorPP: SECTOR_PROMPERU
            //   , valoresURL: VALORES_URL
            , codigoGrupo: this.props.ValoresURL.CodigoGrupoURL
            , codigoSector: this.props.ValoresURL.CodigoSectorURL
            , codigoUbigeo: this.props.ValoresURL.CodigoUbigeoURL
            , Continente: this.props.ValoresURL.CodigoContinenteURL
            , NroDocEmpresa: this.props.ValoresURL.RucURL
            , RazonSocialEmpresa: this.props.ValoresURL.RazonSocialURL
        });

        if (this.props.ValoresURL.RucURL != '') {
            let vConcatenadoEmpresa = this.props.ValoresURL.RucURL + " - " + this.props.ValoresURL.RazonSocialURL;
            this.setState({ ConcatenadoEmpresa: vConcatenadoEmpresa });
        }

        // this.fnUbigeoListar();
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

    fnChangePais(e) {
        this.setState({
            Pais: e.target.value
        });
    }

    fnChangeUbigeo(e) {
        this.setState({
            codigoUbigeo: e.target.value
        });
    }

    fnCambiarOpcion = (e) => {
        this.setState({
            option: e.target.value
        })
        this.setState({ DataValue: "" });

        if (e.target.value == "Empresa") {

        }


        if (e.target.value == "Pais") {

        }

        if (e.target.value == "Partida") {

        }
    }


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
        this.props.fnChangeControlInput("HDF_RadioNroDocEmpresa", vNroDocEmpresa, vRazonSocialEmpresa);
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


    // fnUbigeoListar = () => {
    //     var url = `${API_URL}Comunes?TIPOCONSULTA=EjecutarDepartamento`;
    //     axios.get(url).then(res => res.data)
    //         .then((data) => {
    //             this.setState({
    //                 departamentos: data.vResult
    //             });
    //         }).catch(error => {
    //             alert('Error de comunicación con el Backend');
    //         });
    // }


    fnChangeControl(e) {
        const VALORES_URL = [
            {
                pAnio: (e.target.id == "FIL_anioinicio" ? e.target.value : this.state.valoresURL[0].pAnio)
                , pMesInicial: (e.target.id == "FIL_mesinicio" ? e.target.value : this.state.valoresURL[0].pMesInicial)
                , pMesFin: (e.target.id == "FIL_mesfin" ? e.target.value : this.state.valoresURL[0].pMesFin)
                // , pPlabraexacta: (e.target.id == "FPB_palabraexacta" ? e.target.checked : this.state.valoresURL[0].pPlabraexacta)
            }
        ];
        this.setState({
            valoresURL: VALORES_URL
        });
    }

    fnChangeContinente(e) {
        this.setState({
            Continente: e.target.value
        });
    }

    render() {

        return (
            <React.Fragment>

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

                            <div id="divEmpresa" className='mb-4' style={{ overflowY: 'auto', height: '214px' }}  >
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
                                <button style={NBTN2ESTILOS} type="button" id="FAD_actualizarEstado" onClick={() => this.fncloseModalEmpresa()} >SELECCIONAR Y CERRAR</button>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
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
                    {/* <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">GRUPO :</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_grupo" id="FIL_grupo" value={this.props.paramsUrl.filtro_grupo} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {this.state.grupo.map(grupo => <option key={grupo.VALOR} value={grupo.VALOR}>{grupo.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div> */}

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
                    {/* <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">UBIGEO :</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_Ubigeo" id="FIL_Ubigeo" value={this.props.paramsUrl.filtro_ubigeo} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    <option value="00">Seleccionar ubigeo</option>
                                    {this.state.departamentos.map(dep => <option key={dep.CODIGO_DEPARTAMENTO} value={dep.CODIGO_DEPARTAMENTO} >{dep.DEPARTAMENTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div> */}
                    <FiltroUbigeoFiscal paramsUrl={this.props.paramsUrl} fnChangeControl={this.props.fnChangeControl} />
                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">CONTINENTE:</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_Continente" id="FIL_Continente" value={this.props.paramsUrl.filtro_continente} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {this.state.Continentes.map(continentes => <option key={continentes.VALOR} value={continentes.VALOR} >{continentes.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                </div>



                <div className="row">


                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">FOB Minimo:</span></label>
                            <div className="col-sm-9">
                                <input name="FIL_valorFOB" className="form-control" value={this.props.paramsUrl.filtro_fob} onChange={(e) => this.props.fnChangeControl(e)} id="FIL_valorFOB" placeholder="" />
                            </div>
                        </div>
                    </div>

                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">PAIS:</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_Pais" id="FIL_Pais" value={this.props.paramsUrl.filtro_pais} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    <option value="" defaultValue>Todos los paises</option>
                                    {this.state.Paises.map(paises => <option key={paises.VALOR} value={paises.VALOR} >{paises.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>




                </div>

                <div className="row">
                    <div className='col-sm-6'>
                        <div class="form-group form-row">
                            <label className="col-sm-2 col-form-label"><span className="label-red">EMPRESA:</span></label>
                            <div className="col-sm-6">
                                <input name="FIL_concatenadoEmpresa" value={this.props.paramsUrl.filtro_ruc + "-" + this.props.paramsUrl.filtro_rucdescripcion} className="form-control" id="FIL_concatenadoEmpresa" placeholder="Click al Boton Seleccionar" />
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
                                    <input name="FIL_nroDocumentoEmpresa" value={this.state.NroDocEmpresa} className="form-control" hidden={true} id="FIL_nroDocumentoEmpresa" placeholder="" />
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
                                    <input name="FIL_razonSocialEmpresa" value={this.state.RazonSocialEmpresa} className="form-control" hidden={true} id="FIL_razonSocialEmpresa" placeholder="" />
                                </div>

                            </div>
                        </div>
                    </div>
                </div>


            </React.Fragment>

        )
    }
}