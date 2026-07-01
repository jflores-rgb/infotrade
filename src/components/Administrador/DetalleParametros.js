import React from 'react';
import axios from 'axios';
import { FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, API_URL, FN_FORMATEAR_NUMERO, FN_ES_NUMERO, FN_GENERA_AUDITORIA, TIPO_PARAMETRO } from '../../Constantes';
import HeaderReportesB from '../Comunes/HeaderReportesB';
import FooterSesion from '../Comunes/FooterSesion';
import MenuLateral from '../Comunes/MenuLateral';
import { json2excel } from '../../utils/json2excel';
import ReactGA from 'react-ga';
import "suneditor/dist/css/suneditor.min.css";
import ReactHtmlParser from 'react-html-parser'
import { fnRegistrarAuditoria } from '../Utils/helpers';


let cancelToken;

export default class DetalleParametros extends React.Component {
    constructor(props) {
        super(props);
        this.state = {
            filter: "",
            resultado: []
            , resultadoAE: []
            , resultadototales: []
            , UsuarioNavegacion: []
            , dTotalRegistros: 0
            , Ocultar: true
            , Oculto: "true"
            , dRazonSocial: ""
            , dPalabraExacta: ""
            , visible: false
            , dmCorreo: ""
            , dmUsuario: ""

            , visibleNav: false
            , dmCorreoNav: ""
            , dmUsuarioNav: ""
            , dmTipoUsuarioNav: ""

            , ExisteValoresURL: 0
            , valoresURL: [{
                RazonSocialURL: ""
                , PalabraExactaURL: ""
            }],
            visibleEdit: false,
            data: {
                id: "",
                codigo: "",
                tipo: "",
                tipoParametroStr: "",
                descripcion: "",
                valor: "",
                valorSource: '',
            },
            flagEditar: false,
            activeSource: false,
            listTipoDominio: [],
            filter: '',
            tipoDominio: '0',
            ListaResultados: [],
        }

        var styles = {
            root: {
                display: "flex",
                justify: "center",
            },
        }

        // this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);

        // var vURL = decodeURIComponent(this.props.location.search.substring(1));
        // var vValores = vURL.split(SEPARADOR);
        // if (vValores.length == 2) {     
        //     this.state.valoresURL[0].RazonSocialURL = vValores[0];    
        //     this.state.valoresURL[0].PalabraExactaURL = vValores[1];
        //     this.state.ExisteValoresURL = 1;  
        //     this.state.Oculto = "";  
        // }
    }

    fnActualizarHTML() {
        if (window.confirm("Esta seguro de realizar la actualización?")) {


            const url = `${API_URL}Comunes/GuardarParametro`;

            const spinner = document.getElementById("spinner");
            spinner.removeAttribute('hidden');
            var datosSession = FN_RECUPERA_TOKEN();
            let data = this.state.data;
            if (document.querySelector(".se-wrapper-code") && document.querySelector(".se-wrapper-code").style.display === 'block') {
                let resultData = this.state.data;
                resultData.valor = document.querySelector(".se-wrapper-code").value;;
                resultData.valorSource = document.querySelector(".se-wrapper-code").value;;
                this.setState({
                    data: resultData,
                });
            }

            axios.post(url,
                {
                    ParametroId: data.id,
                    Descripcion: data.descripcion,
                    Valor: data.valor,
                    PerfilUsuario: datosSession.rol,
                }
                , { headers: { 'Accept': 'application/json' } })
                .then((datos) => {

                    if (datos.data.vResult.length > 0) {
                        var sCodigoError = datos.data.vResult[0].CODIGO_ERROR;
                        var sMensajaError = datos.data.vResult[0].MENSAJE_ERROR;
                        alert(sMensajaError);
                    }
                    else {
                        alert("Ocurrio un error...");
                    }
                    if (document.querySelector(".se-wrapper-code") && document.querySelector(".se-wrapper-code").style.display === 'block') {
                        document.querySelector("button.se-btn.se-code-view-enabled.se-resizing-enabled.se-tooltip.active").click();
                    }
                    this.fnConsultarFiltros(this.state.filter, this.state.tipoDominio);
                    this.fncloseSectionEdit();
                    spinner.setAttribute('hidden', '');
                })
                .catch(function (error) {
                    spinner.setAttribute('hidden', '');
                    alert('Error de comunicación: ' + error);
                    this.fncloseSectionEdit()
                });
        }
    }

    fnConsultarFiltros = (filter, tipo) => {
        if (typeof cancelToken != typeof undefined) {
            //console.log("Operation canceled due to new request.")
            cancelToken.cancel("Operation canceled due to new request.")
        }
        cancelToken = axios.CancelToken.source()

        const url = `${API_URL}Comunes/ListarParametros`;

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                cancelToken: cancelToken.token,
                Criterio: filter,
                Tipo: tipo,
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {
                this.setState({
                    resultado: datos.data.vResult,
                    dTotalRegistros: datos.data.vResult.length,
                });
                this.setState({ Ocultar: false });
                spinner.setAttribute('hidden', '');
            })
            .catch(function (error) {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });
    }

    fnConsultarDominios = (filter, DominioId) => {

        const url = `${API_URL}Comunes/ListarDominios`;
        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                Criterio: filter,
                DominioId: DominioId,
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {
                this.setState({
                    listTipoDominio: datos.data.vResult,
                });
                spinner.setAttribute('hidden', '');
            })
            .catch(function (error) {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });
    }

    componentDidMount() {

        document.body.className = "hold-transition sidebar-mini layout-fixed";
        var datosSession = FN_RECUPERA_TOKEN();

        if (datosSession.rol != "ADMIN") {
            window.location.href = '/noTieneAcceso';
        }

        if (datosSession == null) {
            alert("Sesión expirada, por favor vuelva a ingresar sus credenciales");
            window.location.href = '/login';
            // const spinner = document.getElementById("spinner");
            // spinner.removeAttribute('hidden');
            // $("#div_mensaje_spinner").html("Sesión expirada, por favor vuelva a ingresar sus credenciales");
            // setTimeout(function () {
            //     window.location.href = '/login';
            // }, 2000);
        }
        else {
            var vUSUARIO = datosSession.username;
            var vCODIGO_OPCION = "MODULO_ADMINITRADOR";
            var vCODIGO_PAGINA = "ADM_PARAMETROS";
            var vCODIGO_SUBPAGINA = "";

            //Google Analytics
            var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
            //ReactGA.initialize('UA-8757140-5');
            ReactGA.initialize(CodigoGoogleAnalytics);
            ReactGA.pageview(window.location.pathname + window.location.search + vUSUARIO);

            FN_GENERA_AUDITORIA(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);

            this.fnConsultarFiltros('', this.state.tipoDominio);
            this.fnConsultarDominios();
            fnRegistrarAuditoria("MÓDULO ADMINISTRATIVO", "PARÁMETROS", "INGRESO", "");
        }
    }

    listarParametroConFiltros(event, tipo) {
        if (event.trim().length > 2) {
            this.fnConsultarFiltros(event, tipo);
        } else if (event.trim().length === 0) {
            this.fnConsultarFiltros('', tipo);
        }
    }

    fnRegistrarAuditoria(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA) {
        const url = `${API_URL}user/RegistrarAuditoria`;

        axios.post(url,
            {
                "UsuarioAuditoria": vUSUARIO
                , "CodigoOpcionAuditoria": vCODIGO_OPCION
                , "CodigoPaginaAuditoria": vCODIGO_PAGINA
                , "CodigoSubPaginaAuditoria": vCODIGO_SUBPAGINA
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

    fnOpenModal(pCorreo, pUsuario) {
        this.setState({
            visible: true
            , dmCorreo: pCorreo
            , dmUsuario: pUsuario
            , OcultarTabla: true
        });
    }

    fnOpenModalNavegacion(pCorreo, pUsuario, pTipoUsuario) {
        this.setState({
            visibleNav: true
            , dmCorreoNav: pCorreo
            , dmUsuarioNav: pUsuario
            , dmTipoUsuarioNav: pTipoUsuario
            , OcultarTablaNav: true
        });

        document.getElementById("FAD_Modulo").value = "TODOS";
        this.fnConsultarUsuarioNavegacion(pUsuario, pCorreo, pTipoUsuario);
    }

    fncloseModal() {
        this.setState({
            visible: false
        });
    }

    fncloseModalNavegacion() {
        this.setState({
            visibleNav: false,
            UsuarioNavegacion: []
        });
    }

    fnConsultarUsuarioNavegacion(pUsuario, pCorreo, pTipoUsuario) {

        this.state.UsuarioNavegacion = [];
        var vCORREO = pCorreo.toUpperCase();
        var vCODIGO_MODULO = document.getElementById("FAD_Modulo").value;
        //var vTIPO_USUARIO = document.getElementById("FAD_tipoUsuario").value;

        var qTipoUsuario = "";
        if (pTipoUsuario == "INTERNO")
            qTipoUsuario = "I";
        else
            qTipoUsuario = "E";

        var vTIPO_USUARIO = qTipoUsuario;
        var vCONCATENADO = vCORREO + '/' + vCODIGO_MODULO + '/' + vTIPO_USUARIO;

        const url = `${API_URL}Comunes?TipoConsulta=EjecutarAdministradorAuditoriaUsuarioNavegacionListar&USUARIO=` + vCONCATENADO;

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    UsuarioNavegacion: data.vResult
                });

                if (this.state.UsuarioNavegacion.length == 0)
                    alert("No se encontraron registros...");

                spinner.setAttribute('hidden', '');

            }).catch(error => {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación con el Backend');
            });
    }

    fnOpenSectionEdit(codigo) {

        const url = `${API_URL}Comunes/ObtenerParametro`;
        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                Codigo: codigo,
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((result) => {
                let data = result.data.vResult;
                let objData = {
                    id: data.PARAMETROID,
                    codigo: data.CODIGO,
                    tipo: data.TIPO,
                    tipoStr: data.TIPO_PARAMETRO,
                    tipoParametroStr: data.StrTIPO,
                    descripcion: data.DESCRIPCION,
                    valor: data.VALOR,
                    valorSource: data.VALOR,
                };


                this.setState({
                    flagEditar: true,
                    data: objData,
                });
                spinner.setAttribute('hidden', '');
            })
            .catch(function (error) {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });
    }

    fncloseSectionEdit() {
        this.setState({
            flagEditar: false,
            activeSource: false,
        });
    }

    handleChangeDescription = (e) => {
        let resultData = this.state.data;
        resultData.descripcion = e.target.value;
        this.setState({
            data: resultData,
        });
    }

    fnSoloNumeros(e) {
        return FN_ES_NUMERO(e);
    }

    handleChangeValue = (e) => {
        let resultData = this.state.data;
        if (this.state.data.tipo == TIPO_PARAMETRO.NUMERIC) {
            if (e.target.value === '' || (e.target.value.replace(/[^0-9]/g, '') && e.target.value <= 32767)) {
                resultData.valor = e.target.value;
                this.setState({
                    data: resultData,
                });
            }
        } else {
            resultData.valor = e.target.value;

            this.setState({
                data: resultData,
            });
        }

    }

    changeStatusSource = () => {
        this.setState({
            activeSource: !this.state.activeSource
        })
    }
    
    fnExportarExcelTotal = () => {

        const url = `${API_URL}Exportaciones/ExportacionesNavegacionUsuarioExcel`;

        var vNumeroDocumento = "20340584237";
        var vAnioInicial = "2019";
        var vMesInicial = "01";
        var vMesFinal = "12";

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                NumeroDocumento: vNumeroDocumento,
                Anio1Consulta: vAnioInicial,
                Mes1Consulta: vMesInicial,
                Mes2Consulta: vMesFinal
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {

                let data = datos.data.vResult;

                try {
                    json2excel({
                        data,
                        name: 'RepNavegacionTotal',
                        formatDate: 'dd/mm/yyyy'
                    });
                } catch (e) {
                    alert('export error: ' + e);
                    console.error('export error: ' + e);
                }

                spinner.setAttribute('hidden', '');

            })
            .catch(function (error) {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });
    }

    fnHandleChangeText(content) {
        let resultData = this.state.data;
        resultData.valor = content;
        resultData.valorSource = content;
        this.setState({
            data: resultData,
        });
    }

    render() {
        var sTotalRegistros = this.state.dTotalRegistros;

        return (

            <React.Fragment>
                <HeaderReportesB></HeaderReportesB>
                <MenuLateral></MenuLateral>

                {/*//////////////////////////////////////////////////////////////////////////////////////////////////////////*/}
                {/*////////////////////////////////// INICIO - SECCION - EDITAR PARAMETRO ///////////////////////////////////*/}
                {/*//////////////////////////////////////////////////////////////////////////////////////////////////////////*/}

                <section style={!this.state.flagEditar ? { display: "none" } : { display: "block" }} className="content-wrapper">
                    <div className="container-fluid">
                        <br></br>
                        <h3 align="center" style={{ color: 'red', fontWeight: 'bold', fontSize: '15px' }}>Editar parámetro</h3>
                        <br></br>

                        <div className="form-group">
                            <label className="col-sm-3 col-form-label"><span className="label-red">Parámetro</span></label>
                            <div className="col-sm-4">
                                <input type="text" disabled style={{ width: '400px' }} className="form-control" value={this.state.data.codigo} placeholder="" />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="col-sm-3 col-form-label"><span className="label-red">Tipo</span></label>
                            <div className="col-sm-4">
                                <input type="text" disabled style={{ width: '400px' }} className="form-control" value={this.state.data.tipoStr} placeholder="" />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="col-sm-3 col-form-label"><span className="label-red">Tipo de dato</span></label>
                            <div className="col-sm-4">
                                <input type="text" disabled style={{ width: '400px' }} className="form-control" value={this.state.data.tipoParametroStr} placeholder="" />
                            </div>
                        </div>

                        <div className="form-group">
                            <label className="col-sm-3 col-form-label"><span className="label-red">Descripción</span></label>
                            <div className="col-sm-12">
                                <input type="text" className="form-control" value={this.state.data.descripcion} onInput={this.handleChangeDescription} placeholder="" />
                            </div>
                        </div>
                        <div className="form-group">
                            <label className="col-form-label">
                                <span className="label-red">
                                    Valor :
                                    <div style={this.state.data.tipo === TIPO_PARAMETRO.HTML ? { display: "block" } : { display: "none" }}>
                                        <button style={this.state.activeSource ? { backgroundColor: "grey" } : { backgroundColor: "white" }} onClick={this.changeStatusSource.bind(this)}>
                                            Source
                                        </button>
                                    </div>
                                </span>
                            </label>
                            <div className="col-sm-12">
                                {this.state.data.tipo === TIPO_PARAMETRO.HTML ? (
                                    <div>
                                        <div>
                                            <div style={this.state.activeSource ? { display: "none" } : { display: "block", fontFamily: "auto", padding: "10px", border: "1px solid" }}>
                                                {ReactHtmlParser(this.state.data.valorSource)}
                                            </div>
                                            <textarea
                                                className='form-control'
                                                rows="20"
                                                value={this.state.data.valorSource}
                                                language="html"
                                                onChange={(evn) => {
                                                    let resultData = this.state.data;
                                                    resultData.valor = evn.target.value;
                                                    resultData.valorSource = evn.target.value;
                                                    this.setState({
                                                        data: resultData,
                                                    });
                                                }}
                                                style={!this.state.activeSource ? { display: "none" } : {
                                                    backgroundColor: "white",
                                                    fontFamily: "auto",
                                                }}
                                            />
                                        </div>
                                    </div>

                                ) : (
                                    <input style={this.state.data.tipo === TIPO_PARAMETRO.NUMERIC ? { width: '400px' } : null} className="form-control" value={this.state.data.valor} onInput={this.handleChangeValue} placeholder="" />
                                )}

                            </div>
                            <div className="col-sm-12">

                            </div>

                        </div>

                        <br></br>
                        <table align="center">
                            <tbody>
                                <tr>
                                    <td>
                                        <button style={{ borderRadius: '100px', fontWeight: 'bold', color: 'white', borderColor: 'red', width: '150px', backgroundColor: 'red' }} type="button" id="FAD_actualizarEstado" onClick={() => this.fnActualizarHTML()}>
                                            Guardar
                                        </button>
                                        &nbsp;&nbsp;&nbsp;&nbsp;
                                    </td>
                                    <td>
                                        &nbsp;&nbsp;&nbsp;&nbsp;
                                        <button style={{ borderRadius: '100px', fontWeight: 'bold', color: 'white', borderColor: 'red', width: '150px', backgroundColor: 'red' }} type="button" id="FAD_cerrarModal" onClick={() => this.fncloseSectionEdit()}>
                                            Cancelar
                                        </button>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                        <br></br>
                    </div>
                </section>

                {/*//////////////////////////////////////////////////////////////////////////////////////////////////////////*/}
                {/*//////////////////////////////////// FIN - SECCION - EDITAR PARAMETRO ////////////////////////////////////*/}
                {/*//////////////////////////////////////////////////////////////////////////////////////////////////////////*/}

                <section style={this.state.flagEditar ? { display: "none" } : { display: "block" }} className="content-wrapper">
                    <div className="content-header">
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    <h1 className="m-0 text-dark">Parámetros</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Administración</li>
                                        <li className="breadcrumb-item active">Parámetros</li>
                                    </ol>
                                </div>
                            </div>

                        </div>
                    </div>
                    <section className="content">
                        <div className="container-fluid">
                            <form className="" >

                                <label>Tipo </label>&nbsp;
                                <select style={{ padding: "5px" }} value={this.state.tipoDominio} onChange={(e) => {
                                    this.setState({ tipoDominio: e.currentTarget.value });
                                    this.fnConsultarFiltros(this.state.filter, e.currentTarget.value)
                                }}>
                                    <option value="0">Todos</option>
                                    {this.state.listTipoDominio.map((registro, index) => <option key={index} value={registro.DOMINIO_ID}>{registro.DESCRIPCION}</option>)}
                                </select>&nbsp;
                                <label>Parámetro</label>&nbsp;
                                <input value={this.state.filter} style={{ width: '400px' }} name="filter" placeholder=""
                                    onInput={(e) => {
                                        this.setState({ filter: e.currentTarget.value });
                                        this.listarParametroConFiltros(e.currentTarget.value, this.state.tipoDominio)

                                    }}
                                />
                            </form>
                            <hr />
                            <div className="row">
                                <div className="row col-sm-6">
                                    &nbsp;&nbsp;&nbsp;&nbsp;<h3>Resultados de la búsqueda: </h3><p className="float-sm-right">&nbsp;&nbsp;(Se encontraron {sTotalRegistros} registro/s)</p>
                                </div>
                            </div>

                            <hr />

                            <div className="table-responsive" id="resultadoBusqueda" hidden={this.state.Ocultar}>
                                <table className="table table-bordered">
                                    <thead>
                                        <tr key="">
                                            <th scope="col">#</th>
                                            <th scope="col">Parámetro</th>
                                            <th scope="col">Descripción</th>
                                            <th scope="col">Tipo</th>
                                            <th scope="col">Fecha de la última modificación</th>
                                            <th scope="col">Perfil de usuario</th>
                                            <th scope="col">Opción</th>
                                        </tr>
                                    </thead>
                                    <tbody>

                                        {this.state.resultado.map((resu, index) =>
                                            <tr key={index + 1}>
                                                <td className="">{index + 1}</td>
                                                <td className="">{resu.CODIGO}</td>
                                                <td className="">{resu.DESCRIPCION}</td>
                                                <td className="">{resu.TIPO_PARAMETRO}</td>
                                                <td className="">{resu.FMODIFICA}</td>
                                                <td className="">{resu.UMODIFICA}</td>
                                                <td style={{ display: 'flex', justifyContent: "center" }}>
                                                    <a onClick={() => this.fnOpenSectionEdit(resu.CODIGO)}  > <i className="far fa-edit"></i> </a>
                                                </td>
                                            </tr>
                                        )}

                                    </tbody>
                                    <tfoot>
                                        {this.state.resultadototales.map(resutotal =>
                                            <tr key={resutotal.INDICE}><td colSpan="6" key={resutotal.INDICE}>
                                                <b>TOTAL REGISTROS  :  {FN_FORMATEAR_NUMERO(resutotal.TOTAL_REGISTROS, 0, "N")}  </b>
                                            </td></tr>
                                        )}

                                    </tfoot>

                                </table>
                            </div>
                        </div>
                    </section>
                </section>

                <FooterSesion></FooterSesion>
                <div hidden id="spinner">
                    <span id="div_mensaje_spinner" className="div_comentario_spinner">
                    </span>
                </div>

            </React.Fragment>

        )
    }
}
















