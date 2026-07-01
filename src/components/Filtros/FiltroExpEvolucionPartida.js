import React, { Component } from 'react';
import axios from 'axios';
import { API_URL, MESES, ICONTINENTES, IBLOQUES, ACTUALIZADO_AL_MES, ACTUALIZADO_AL_ANIO, NBTN1ESTILOS, NBTN2ESTILOS } from '../../Constantes';
import Modal from 'react-awesome-modal';
import FiltroUbigeoFiscal from '../Filtros/FiltroUbigeoFiscal';

export default class FiltroExpEvolucionPartida extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            anios1: []
            , anios2: []
            , meses1: []
            , meses2: []
            , Empresa: []
            , Partidas: []
            , Continentes: []
            , Bloques: []
            , Ubigeos: []
            , Paises: []
            , Continente: ""
            , Bloque: ""
            , NroDocEmpresa: ""
            , RazonSocialEmpresa: ""
            , CodigoPartida: ""
            , DescripcionPartida: ""
            , Partida: ""
            , Pais: "00"
            , AnioInicial: "1994"
            , AnioFinal: "2020"
            , MesInicial: "01"
            , MesFinal: "03"
            , visible: false
        }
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
            , Bloques: IBLOQUES
            , Continentes: ICONTINENTES
            //
            , AnioInicial: this.props.ValoresURL.AnioInicialURL
            , AnioFinal: this.props.ValoresURL.AnioFinalURL
            , CodigoPartida: this.props.ValoresURL.CodigoPartidaURL
            , DescripcionPartida: this.props.ValoresURL.DescripcionPartidaURL
            , Bloque: this.props.ValoresURL.CodigoBloqueURL
            , Continente: this.props.ValoresURL.CodigoContinenteURL
            , Pais: this.props.ValoresURL.CodigoPaisURL
            , codigoUbigeo: this.props.ValoresURL.CodigoUbigeoURL
        });

        this.fnPaisListar();
    }

    fnChangeAnio1(e) {
        this.setState({
            AnioInicial: e.target.value
        });
        try {
            this.props.fnChangeAnioInicio(e.target.value);
        } catch (error) { }
    }

    fnChangeAnio2(e) {
        this.setState({
            AnioFinal: e.target.value
        });
        try {
            this.props.fnChangeAnioFin(e.target.value);
        } catch (error) { }
    }

    fnChangeBloque(e) {
        this.setState({
            Bloque: e.target.value
        });
    }

    fnChangeContinente(e) {
        this.setState({
            Continente: e.target.value
        });
    }

    fnChangeUbigeo(e) {
        this.setState({
            codigoUbigeo: e.target.value
        });
    }

    fnChangePais(e) {
        this.setState({
            Pais: e.target.value
        });
    }


    // fnUbigeoListar = () => {
    //     var url = `${API_URL}Comunes?TIPOCONSULTA=EjecutarDepartamento`;
    //     axios.get(url).then(res => res.data)
    //         .then((data) => {
    //             this.setState({
    //                 Ubigeos: data.vResult
    //             });
    //         }).catch(error => {
    //             alert('Error de comunicación con el Backend');
    //         });
    // }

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


    ////////////////////////////////////////////////////////////////////////////////////////////////////////////
    ///////////////////////////////////////// INICIO - MODAL "PARTIDAS" ////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////////////////////////////

    fnOpenModalPartida() {

        this.state.Partidas = [];
        document.getElementById('HDF_RadioCodigoPartida').value = "";
        document.getElementById('HDF_RadioDescripcionPartida').value = "";
        document.getElementById('HDF_RadioPartida').value = "";
        document.getElementById("FIL_Partida").value = "";
        document.getElementById("FIL_Descripcion").value = "";

        this.setState({
            visible: true
            //    , OcultarTabla : true
        });
    }

    fncloseModalPartida() {
        this.setState({
            visible: false
        });

        var vCodigoPartida = document.getElementById('HDF_RadioCodigoPartida').value;
        var vDescripcionPartida = document.getElementById('HDF_RadioDescripcionPartida').value;
        this.setState({ CodigoPartida: vCodigoPartida });
        this.setState({ DescripcionPartida: vDescripcionPartida });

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
        var vPartidaTEXT = e.target.className;

        document.getElementById('HDF_RadioCodigoPartida').value = vPartidaNAME;
        document.getElementById('HDF_RadioDescripcionPartida').value = vPartidaTEXT;

        var sPartidaID = document.getElementById('HDF_RadioPartida').value;

        if (sPartidaID != "")
            if (document.getElementById(sPartidaID).checked == true)
                document.getElementById(sPartidaID).checked = false;

        document.getElementById('HDF_RadioPartida').value = vPartidaID;
    }



    ////////////////////////////////////////////////////////////////////////////////////////////////////////////
    ////////////////////////////////////////// FIN - MODAL "PARTIDAS" //////////////////////////////////////////
    ////////////////////////////////////////////////////////////////////////////////////////////////////////////


    render() {

        return (
            <React.Fragment>

                {/*////////////////////////////////////////////////////////////////*/}
                {/*/////////////////////// MODAL - "EMPRESAS"//////////////////////*/}
                {/*////////////////////////////////////////////////////////////////*/}
                <section>
                    <Modal visible={this.state.visible} width="800" height="470" align="center" effect="fadeInUp" onClickAway={() => this.fnOpenModalPartida()}>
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
                                                <td><input type="radio" id={`SEL_RadioPartida_${resu.INDICE}`} name={resu.PARTIDA} className={resu.DESCRIPCION} value={resu.INDICE} onChange={this.fnChangeCheckPartida.bind()} /></td>
                                                <td>{resu.PARTIDA}</td>
                                                <td>{resu.DESCRIPCION}</td>
                                                <td>{resu.PARTIDA_VIGENCIA}</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>

                            <div className='text-center'>
                                <button style={NBTN2ESTILOS} type="button" id="BTN_Seleccionar" onClick={() => this.fncloseModalPartida()} >SELECCIONAR Y CERRAR</button>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                            </div>

                        </div>
                    </Modal>
                </section>



                <div className="row">
                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">AÑO INICIAL:</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_anioinicio" id="FIL_anioinicio" value={this.props.paramsUrl.filtro_anioinicio} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {this.state.anios1.map(anio => <option key={anio.VALOR} value={anio.VALOR}>{anio.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">AÑO FINAL:</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_aniofin" id="FIL_aniofin" value={this.props.paramsUrl.filtro_aniofin} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {this.state.anios2.map(anio => <option key={anio.VALOR} value={anio.VALOR}>{anio.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">BLOQUE:</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_Bloque" id="FIL_Bloque" value={this.props.paramsUrl.filtro_bloque} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    {this.state.Bloques.map(bloques => <option key={bloques.VALOR} value={bloques.VALOR} >{bloques.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>
                </div>





                <div className="row">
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
                    <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">PAIS:</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_Pais" id="FIL_Pais" value={this.props.paramsUrl.filtro_pais} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    <option value="" defaultValue>Seleccione un país</option>
                                    {this.state.Paises.map(paises => <option key={paises.VALOR} value={paises.VALOR} >{paises.TEXTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div>

                    <FiltroUbigeoFiscal paramsUrl={this.props.paramsUrl} fnChangeControl={this.props.fnChangeControl} />
                    {/* <div className='col-sm-4'>
                        <div class="form-group form-row">
                            <label className="col-sm-3 col-form-label"><span className="label-red">UBIGEO :</span></label>
                            <div className="col-sm-9">
                                <select name="FIL_Ubigeo" id="FIL_Ubigeo" value={this.props.paramsUrl.filtro_ubigeo} onChange={(e) => this.props.fnChangeControl(e)} className="custom-select" >
                                    <option value="00">Seleccionar ubigeo</option>
                                    {this.state.Ubigeos.map(ubig => <option key={ubig.CODIGO_DEPARTAMENTO} value={ubig.CODIGO_DEPARTAMENTO} >{ubig.DEPARTAMENTO}</option>)}
                                </select>
                            </div>
                        </div>
                    </div> */}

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
                </div>


                <div className="row">
                    <div className="col-sm-12">
                        <div className="form-group mt-2">
                            <div className="form-row">
                                <div className="col-sm-3">
                                    <input name="FIL_descripcionPartida" value={this.props.paramsUrl.filtro_partidadescripcion} className="form-control" hidden={true} id="FIL_descripcionPartida" placeholder="razon social" />
                                </div>

                            </div>
                        </div>
                    </div>
                </div>


            </React.Fragment>

        )
    }
}