import React, { Component } from 'react';
import axios from 'axios';
import { API_URL, MESES, FN_RECUPERA_TOKEN } from '../../Constantes';
import Modal from "react-awesome-modal";


export default class Filtropartidasbolsamultiplesanios extends React.Component {

    constructor() {
        super();
        this.state = {
            anios: []
            , meses: []
            , mercados: []
            , ubigeos: []
            , openModalRegistrarBusqueda: false
            , openModalListarBusqueda: false
            , listaBusqueda: []
            , busquedaSeleccionada: null
            , mensajeError: null
        }
    }

    componentDidMount() {

        const urlAnios = `${API_URL}Comunes?TipoConsulta=EjecutarCargaAnios`;
        axios.get(urlAnios).then(res => res.data)
            .then((data) => {
                this.setState({
                    anios: data.vResult
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });

        const urlPais = `${API_URL}Comunes?TIPOCONSULTA=EjecutarPais`;
        axios.get(urlPais).then(res => res.data)
            .then((data) => {
                this.setState({
                    mercados: [{ VALOR: "00", TEXTO: "TODOS" }, ...data.vResult]
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });

        const urlUbigeo = `${API_URL}Comunes?TipoConsulta=EjecutarDepartamento`;
        axios.get(urlUbigeo).then(res => res.data)
            .then((data) => {
                this.setState({
                    ubigeos: [{ CODIGO_DEPARTAMENTO: "00", DEPARTAMENTO: "TODOS" }, ...data.vResult]
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });

        this.fnListarBusqueda();

        this.setState({
            meses: MESES
        });
    }

    fnListarBusqueda(fn = null, params = null) {

        let datosSession = FN_RECUPERA_TOKEN();
        let vUsuario = datosSession.username.split('@')[0].toUpperCase();

        const vRuta = window.location.href;
        const urlListaBusqueda = `${API_URL}Busqueda/ListarBusqueda?pUsuario=${vUsuario}&pRuta=${vRuta}`;
        axios.get(urlListaBusqueda).then(res => res.data)
            .then((data) => {
                console.log(data.vResult);
                this.setState({
                    listaBusqueda: data.vResult
                }, () => {
                    if (typeof fn == "function") {
                        fn(...params);
                    }
                });
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });
    }

    fnOpenModalRegistrarBusqueda() {
        let { busquedaSeleccionada } = this.state;
        if (busquedaSeleccionada != null) {
            document.getElementById("FPB_nombrebusqueda").value = busquedaSeleccionada.NOMBRE;
        }
        this.setState({
            openModalRegistrarBusqueda: true
        });
    }

    fnCloseModalRegistrarBusqueda() {
        this.setState({
            openModalRegistrarBusqueda: false
        }, () => {
            document.getElementById("FPB_nombrebusqueda").value = "";
        });
    }

    fnGuardarBusqueda() {
        let { busquedaSeleccionada, listaBusqueda } = this.state;

        if (listaBusqueda.length >= 15 && busquedaSeleccionada == null) {
            this.setState({
                mensajeError: "<li>Máximo 15 registros de búsqueda</li>"
            });
            return;
        }

        let datosSession = FN_RECUPERA_TOKEN();
        let vUsuario = datosSession.username.split('@')[0].toUpperCase();
        let vBQID = busquedaSeleccionada == null ? 0 : busquedaSeleccionada.BQ_ID;
        let vRuta = busquedaSeleccionada == null ? window.location.href : busquedaSeleccionada.RUTA;
        let vNombre = document.getElementById("FPB_nombrebusqueda").value;
        let vParametros = Array.from(document.querySelectorAll(".parametro")).map(x => {
            let vParametro = busquedaSeleccionada == null ? null : (busquedaSeleccionada.LISTAPARAMETRO || []).find(y => y.INPUT_ID == x.id);
            let vBQDID = vParametro == null ? 0 : vParametro.BQD_ID;
            return {
                bqdid: vBQDID,
                inputid: x.id,
                inputtipo: x.type,
                inputvalor: ["radio", "checkbox"].includes(x.type) ? x.checked : x.value
            };
        });
        let vBody = {
            username: vUsuario,
            bqid: vBQID,
            ruta: vRuta,
            nombre: vNombre,
            parametros: [...vParametros]
        };
        const urlGuardarBusqueda = `${API_URL}Busqueda/GuardarBusqueda`;
        const configGuardarBusqueda = { headers: { 'Accept': 'application/json' } };
        axios.post(urlGuardarBusqueda, vBody, configGuardarBusqueda).then(res => res.data)
            .then((data) => {
                if (data.CodigoRetorno == 0) {
                    this.fnCloseModalRegistrarBusqueda();
                    this.fnListarBusqueda(this.fnSeleccionarBusqueda.bind(this), [vBQID]);
                    return;
                }

                if((data.MensajeError || '') != ''){
                    this.setState({
                        mensajeError: data.MensajeError
                    });
                }
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });
    }

    fnLimpiarBusquedaSeleccionada() {
        this.setState({
            busquedaSeleccionada: null
        })
        let vParametros = Array.from(document.querySelectorAll(".parametro"));
        for (let vElemento of vParametros) {
            switch (vElemento.type.toUpperCase()) {
                case "CHECKBOX":
                    vElemento.checked = false;
                    break;
                case "RADIO":
                    vElemento.checked = false;
                    document.querySelector(`input[name='${vElemento.name}']:first-of-type`).checked = true;
                    break;
                case "SELECT-ONE":
                    vElemento.querySelector("option:first-of-type").selected = true;
                    break;
                default: vElemento.value = "";
                    break;
            }
        };
    }

    fnOpenModalListarBusqueda() {
        this.setState({
            openModalListarBusqueda: true
        });
    }

    fnCloseModalListarBusqueda() {
        this.setState({
            openModalListarBusqueda: false
        });
    }

    fnSeleccionarBusqueda(id) {
        let { listaBusqueda } = this.state;
        let vBusquedaSeleccionada = listaBusqueda.find(x => x.BQ_ID == id);
        if (vBusquedaSeleccionada == null) return;
        this.setState({
            busquedaSeleccionada: { ...vBusquedaSeleccionada }
        });

        let vListaParametro = (vBusquedaSeleccionada.LISTAPARAMETRO || []);

        for (let vItemParametro of vListaParametro) {
            let vElemento = document.getElementById(vItemParametro.INPUT_ID);
            switch (vItemParametro.INPUT_TIPO.toUpperCase()) {
                case "RADIO":
                case "CHECKBOX":
                    vElemento.checked = vItemParametro.INPUT_VALOR === true || vItemParametro.INPUT_VALOR === "true";
                    break;
                default:
                    vElemento.value = vItemParametro.INPUT_VALOR;
                    break;
            }
        }

        this.fnCloseModalListarBusqueda();
        this.props.fnLimpiarResultados();
    }

    fnCloseModalValidacion() {
        this.setState({
            mensajeError: null
        });
    }

    fnEliminarBusqueda(id) {
        let vConfirmacion = window.confirm("¿Está seguro que desea eliminar el registro?");

        if(!vConfirmacion) return;

        let datosSession = FN_RECUPERA_TOKEN();
        let vUsuario = datosSession.username.split('@')[0].toUpperCase();
        let vRuta = window.location.href;
        let vBody = {
            username: vUsuario,
            bqid: id,
            ruta: vRuta,
        };
        const urlGuardarBusqueda = `${API_URL}Busqueda/EliminarBusqueda`;
        const configGuardarBusqueda = { headers: { 'Accept': 'application/json' } };
        axios.post(urlGuardarBusqueda, vBody, configGuardarBusqueda).then(res => res.data)
            .then((data) => {
                if (data.CodigoRetorno == 0) {
                    this.fnListarBusqueda();
                    return;
                }

                if((data.MensajeError || '') != ''){
                    this.setState({
                        mensajeError: data.MensajeError
                    });
                }
            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });
    }

    render() {
        const { busquedaSeleccionada, openModalRegistrarBusqueda, openModalListarBusqueda, anios, meses, mercados, ubigeos, listaBusqueda, mensajeError } = this.state;

        return (

            <React.Fragment>
                <Modal visible={openModalListarBusqueda} align="center" effect="fadeInUp" onClickAway={() => this.fnCloseModalListarBusqueda()}>
                    <div className="container">
                        <br></br>
                        <h2 align="center" style={{ color: 'red', fontWeight: 'bold', fontSize: '15px' }}>Mis búsquedas</h2>
                        <br></br>
                        <div style={{ display: "flex", justifyContent: "center" }}>
                            <table className="table table-bordered">
                                <thead>
                                    <tr key="">
                                        <th scope="col">#</th>
                                        <th scope="col">Nombre de búsqueda</th>
                                        <th scope="col">Opciones</th>
                                    </tr>

                                </thead>
                                <tbody>

                                    {listaBusqueda.map((item, i) =>
                                        <tr key={item.BQ_ID}>
                                            <td className="">{(i + 1)}</td>
                                            <td className="">{item.NOMBRE}</td>
                                            <td className="text-center">
                                                <a className="btn btn-xs btn-default btnSeleccionarBusqueda" href="javascript:void(0)" onClick={() => this.fnSeleccionarBusqueda(item.BQ_ID)} style={{ padding: ".125rem .25rem" }}><i className="fa fa-check"></i></a>
                                                &nbsp;
                                                <a className="btn btn-xs btn-danger btnEliminarBusqueda" href="javascript:void(0)" onClick={() => this.fnEliminarBusqueda(item.BQ_ID)} style={{ padding: ".125rem .25rem" }}><i className="fa fa-trash" style={{ color: "white" }}></i></a>
                                            </td>
                                        </tr>
                                    )}
                                    {listaBusqueda.length == 0 ? <tr><td className="text-center" colSpan={3}>No hay información</td></tr> : null}
                                </tbody>
                            </table>
                        </div>
                        <br />
                        <div className="form-row" style={{ padding: '10', justifyContent: "center" }} >
                            <button style={{ borderRadius: '100px', fontWeight: 'bold', color: 'white', borderColor: 'red', width: '150px', backgroundColor: 'red' }} type="button" onClick={() => this.fnCloseModalListarBusqueda()} >Cerrar</button>
                        </div>
                        <br />
                    </div>
                </Modal>
                <Modal visible={openModalRegistrarBusqueda} align="center" effect="fadeInUp" onClickAway={() => this.fnCloseModalRegistrarBusqueda()}>
                    <div className="container">
                        <br></br>
                        <h2 align="center" style={{ color: 'red', fontWeight: 'bold', fontSize: '15px' }}>{busquedaSeleccionada == null ? "Nueva" : "Editar"} Búsqueda</h2>
                        <br></br>


                        <div style={{ display: "flex", justifyContent: "center" }}>
                            <label className="col-sm-6 col-form-label"><span className="label-red">Nombre de búsqueda</span></label>

                            <div className="col-sm-6">
                                <input name="FPB_nombrebusqueda" className="form-control" id="FPB_nombrebusqueda" placeholder="Ingrese nombre de búsqueda" />
                            </div>
                        </div>
                        <br />
                        <div className="form-row" style={{ padding: '10', justifyContent: "center" }} >
                            <button style={{ borderRadius: '100px', fontWeight: 'bold', color: 'white', borderColor: 'red', width: '150px', backgroundColor: 'red' }} type="button" onClick={() => this.fnGuardarBusqueda()} >Guardar</button>

                            &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;

                            <button style={{ borderRadius: '100px', fontWeight: 'bold', color: 'white', borderColor: 'red', width: '150px', backgroundColor: 'red' }} type="button" onClick={() => this.fnCloseModalRegistrarBusqueda()} >Cancelar</button>
                        </div>
                        <br />
                    </div>
                </Modal>
                <Modal visible={mensajeError != null} align="center" effect="fadeInUp" onClickAway={() => this.fnCloseModalValidacion()}>
                    <div className="container">
                        <br></br>
                        <h2 align="center" style={{ color: 'red', fontWeight: 'bold', fontSize: '15px' }}>Mensaje de Validación</h2>
                        <br></br>
                        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
                            <p>Debe revisar la(s) siguiente(s) observacion(es)</p>
                            <ol dangerouslySetInnerHTML={{__html: mensajeError}}></ol>
                        </div>
                        <br />
                        <div className="form-row" style={{ padding: '10', justifyContent: "center" }} >
                            <button style={{ borderRadius: '100px', fontWeight: 'bold', color: 'white', borderColor: 'red', width: '150px', backgroundColor: 'red' }} type="button" onClick={() => this.fnCloseModalValidacion()} >Cerrar</button>
                        </div>
                        <br />
                    </div>
                </Modal>
                <div className="row">
                    <div className="col-sm-9">
                        { busquedaSeleccionada != null ? <div className="row">
                            <div className="col-sm-8">
                                <h3 id='lblTituloBusqueda'>{busquedaSeleccionada.NOMBRE}</h3>
                            </div>
                        </div> : null}
                        <div className="row">
                            <div className="col-sm-8">
                                <div className="form-group form-row">
                                    <label className="col-sm-4 col-form-label"><span className="label-red">Periodo inicial:</span></label>
                                    <div className="col-sm-8 form-row">
                                        <div className="col-sm-6">
                                            <select name="FPB_anioinicio" id="FPB_anioinicio" className="custom-select parametro" >
                                                {anios.map(anio => <option key={anio.VALOR} value={anio.VALOR}>{anio.TEXTO}</option>)}
                                            </select>
                                        </div>
                                        <div className="col-sm-6">
                                            <select name="FPB_mesinicio" id="FPB_mesinicio" className="custom-select parametro">
                                                {meses.map(mes => <option key={mes.VALOR} value={mes.VALOR}>{mes.TEXTO}</option>)}
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-sm-4">
                                <div className="form-group form-row">
                                    <label className="col-sm-5 col-form-label"><span className="label-red">Mercado:</span></label>
                                    <div className="col-sm-7">
                                        <select name="FPB_mercado" id="FPB_mercado" className="custom-select parametro" >
                                            {mercados.map(mercado => <option key={mercado.VALOR} value={mercado.VALOR}>{mercado.TEXTO}</option>)}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="row">
                            <div className="col-sm-8">
                                <div className="form-group form-row">
                                    <label className="col-sm-4 col-form-label"><span className="label-red">Periodo final:</span></label>
                                    <div className="col-sm-8 form-row">
                                        <div className="col-sm-6">

                                            <select name="FPB_aniofin" id="FPB_aniofin" className="custom-select parametro" >
                                                {anios.map(anio => <option key={anio.VALOR} value={anio.VALOR}>{anio.TEXTO}</option>)}
                                            </select>

                                        </div>
                                        <div className="col-sm-6">
                                            <select name="FPB_mesfin" id="FPB_mesfin" className="custom-select parametro" >
                                                {meses.map(mes => <option key={mes.VALOR} value={mes.VALOR}>{mes.TEXTO}</option>)}
                                            </select>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-sm-4">
                                <div className="form-group form-row">
                                    <label className="col-sm-5 col-form-label"><span className="label-red">Ubigeo:</span></label>
                                    <div className="col-sm-7">
                                        <select name="FPB_ubigeo" id="FPB_ubigeo" className="custom-select parametro" >
                                            {ubigeos.map(ubigeo => <option key={ubigeo.CODIGO_DEPARTAMENTO} value={ubigeo.CODIGO_DEPARTAMENTO}>{ubigeo.DEPARTAMENTO}</option>)}
                                        </select>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="col-sm-3">
                        <div className="form-group">
                            <button className="btn btn-danger px-3 btn-sm" style={{minWidth:215}} type="button" onClick={() => this.fnOpenModalListarBusqueda()}>Mis búsquedas</button>
                        </div>
                        <div className="form-group">
                            <button className="btn btn-default px-3 btn-sm" style={{minWidth:215}} type="button" onClick={() => this.fnOpenModalRegistrarBusqueda()}>Guardar búsqueda</button>
                        </div>
                        <div className={`form-group ${busquedaSeleccionada == null ? 'd-none' : ''}`}>
                            <button className="btn btn-info px-3 btn-sm" style={{minWidth:215}} type="button" onClick={() => this.fnLimpiarBusquedaSeleccionada()}>Limpiar búsqueda</button>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-sm-12">
                        <div className="form-group mt-2">
                            <label htmlFor="formGroupExampleInput2"><span className="label-red">Descripción de productos</span></label>
                            <div className="row">
                                <div className="col-sm-6">
                                    <fieldset>
                                        <legend className="label-red">Términos a INCLUIR en la búsqueda</legend>
                                        <div className="col-sm-12">
                                            <div className="form-group form-row">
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
                                            <div className="form-group form-row">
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
                                            <div className="form-group form-row">
                                                <div className="col-sm-10">
                                                    <input name="FPB_descripcionproducto2" className="form-control parametro" id="FPB_descripcionproducto2" placeholder="producto 3" />
                                                </div>
                                                <div className="col-sm-2">
                                                    <select name="FPB_condicion3" id="FPB_condicion3" className="custom-select parametro" >
                                                        <option value="OR" >OR</option>
                                                        <option value="AND" >AND</option>
                                                    </select>
                                                </div>
                                            </div>
                                            <div className="form-group form-row">
                                                <div className="col-sm-10">
                                                    <input name="FPB_descripcionproducto3" className="form-control parametro" id="FPB_descripcionproducto3" placeholder="producto 4" />
                                                </div>
                                                <div className="col-sm-2">
                                                    <div className="custom-control custom-checkbox">
                                                        <input name="FPB_palabraexacta" id="FPB_palabraexacta" type="checkbox" className="custom-control-input parametro" />
                                                        <label className="custom-control-label" htmlFor="FPB_palabraexacta">Palabra exacta</label>
                                                    </div>

                                                </div>
                                            </div>
                                        </div>
                                    </fieldset>
                                </div>
                                <div className="col-sm-6">
                                    <fieldset>
                                        <legend className="label-red">Términos a DESCARTAR en la búsqueda</legend>
                                        <div className="col-sm-12">
                                            <div className="form-group form-row">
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
                                            <div className="form-group form-row">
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
                                            <div className="form-group form-row">
                                                <div className="col-sm-10">
                                                    <input name="FPB_edescripcionproducto2" className="form-control parametro" id="FPB_edescripcionproducto2" placeholder="producto 3" />
                                                </div>
                                                <div className="col-sm-2">
                                                    <div className="custom-control custom-checkbox">
                                                        <input name="FPB_epalabraexacta" id="FPB_epalabraexacta" type="checkbox" className="custom-control-input parametro" />
                                                        <label className="custom-control-label" htmlFor="FPB_epalabraexacta">Palabra exacta</label>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </fieldset>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="row">
                    <div className="col-sm-12">
                        <div className="form-group form-row">
                            <label className="col-sm-1 col-form-label"><span className="label-red">Partidas</span></label>
                            <div className="col-sm-6">
                                <input name="FPB_partidas" id="FPB_partidas" className="form-control parametro" placeholder="ingrese las partidas separadas por comas" />
                            </div>

                            <div className="col-sm-2">
                                <div className="form-group">
                                    <div className="custom-control custom-checkbox">
                                        <input type="radio" value="I" name="FPB_partidasincluir" id="FPB_partidasincluir" className="custom-control-input parametro" defaultChecked />
                                        <label className="custom-control-label" htmlFor="FPB_partidasincluir">Incluir partidas</label>
                                    </div>
                                </div>
                            </div>

                            <div className="col-sm-3">
                                <div className="form-group">
                                    <div className="custom-control custom-checkbox">
                                        <input type="radio" value="N" name="FPB_partidasincluir" id="FPB_partidasNOincluir" className="custom-control-input parametro" />
                                        <label className="custom-control-label" htmlFor="FPB_partidasNOincluir">No Incluir partidas</label>

                                        <input defaultValue="1" id="FPB_paginacion" />
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>

            </React.Fragment>

        )
    }
}