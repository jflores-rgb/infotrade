import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, CANTIDAD_REGITROS_X_PAGINA, EVENTO_BUSCAR, EVENTO_EXPORTAR_A_EXCEL, API_URL, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, FN_DEVOLVER_MES_LETRAS, FN_LETRA_CAPITAL, ACTUALIZADO_AL_ANIO, SEPARADOR, FN_FORMATEAR_NUMERO, FN_FORMATEAR_FECHA_DESDE_NUMERO, NP1ESTILOS, FN_GENERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03 } from '../../Constantes';
import Filtro from '../Filtros/FiltroAdministradorUsuariosActivos';
import Paginacion from '../Comunes/Paginacion';
import HeaderReportesB from '../Comunes/HeaderReportesB';
import FooterSesion from '../Comunes/FooterSesion';
import MenuLateral from '../Comunes/MenuLateral';
import { BrowserRouter as Router, Link } from "react-router-dom";
import $ from "jquery";
import { json2excel } from '../../utils/json2excel';
import ReactHTMLTableToExcel from 'react-html-table-to-excel';
import Modal from 'react-awesome-modal';
//Google Analytics
import ReactGA from 'react-ga';

export default class DetalleUsuariosActivos extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            resultado: []
            , resultadoAE: []
            , resultadototales: []
            , UsuarioNavegacion: []
            , dTotalRegistros: 0
            , Ocultar: "true"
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
            }]
        }

        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);

        var vURL = decodeURIComponent(this.props.location.search.substring(1));
        var vValores = vURL.split(SEPARADOR);
        if (vValores.length == 2) {
            this.state.valoresURL[0].RazonSocialURL = vValores[0];
            this.state.valoresURL[0].PalabraExactaURL = vValores[1];
            this.state.ExisteValoresURL = 1;
            this.state.Oculto = "";
        }
    }

    fnConsultarFiltros = (pPaginacion, tipo) => {

        if (tipo == "P") {
            if (pPaginacion == document.getElementById("FPB_paginacion").value) {
                return;
            }
        }

        var fUsuario = document.getElementById("FAD_descripcionUsuario").value;
        var vUsuario = fUsuario.toUpperCase();
        var vTipoUsuario = document.getElementById("FAD_tipoUsuario").value;

        const url = `${API_URL}Comunes?TipoConsulta=EjecutarUsuariosActivosListar&USUARIO=` + vUsuario + `&TIPOUSUARIO=` + vTipoUsuario;

        document.getElementById("FPB_paginacion").value = pPaginacion;
        var vInicicePaginacion = document.getElementById("FPB_paginacion").value;

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    resultado: data.vResult
                });

                if (this.state.resultado.length > 0) {
                    if (this.state.resultado[0].TOTAL_REGISTROS > 0) {
                        var sTotal = this.state.resultado[0].TOTAL_REGISTROS;
                        this.setState({ Ocultar: "" });
                        this.setState({ dTotalRegistros: sTotal });
                    }
                }
                else {
                    this.setState({ dTotalRegistros: 0 });
                    alert("No se encontraron registros...");
                }

                spinner.setAttribute('hidden', '');

            }).catch(error => {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });
    }

    componentDidMount() {
        const Script08 = document.createElement("script");
        Script08.src = "js/utils.js";
        Script08.async = true;
        document.body.appendChild(Script08);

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
            var vCODIGO_PAGINA = "ADM_USUARIOS_ACTIVOS";
            var vCODIGO_SUBPAGINA = "";

            //Google Analytics
            var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
            //ReactGA.initialize('UA-8757140-5');
            ReactGA.initialize(CodigoGoogleAnalytics);
            ReactGA.pageview(window.location.pathname + window.location.search + vUSUARIO);

            FN_GENERA_AUDITORIA(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);

            this.fnConsultarFiltros("1", "I");

            setTimeout(function () {
                /* Ponga todo su código aquí, que desea ejecutar después de un tiempo de retraso. */
                /* alert("La alerta se muestra después de 5 segundos de retraso.") */
            }, 5000);

            this.fnRegistrarAuditoria(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);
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

    fncloseModal02() {
        this.setState({
            visible: false
        });
        this.fnConsultarFiltros("1", "I");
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

    fnEnviarNotificacion() {

        const url = `${API_URL}Comunes?EnviarNotificacion`;

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.get(url).then(res => res.data)
            .then((data) => {

                spinner.setAttribute('hidden', '');
            }).catch(error => {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación con el Backend');
            });
    }

    fnActualizarEstado(pNombreUsuario, pCorreo, pCodigoEstado) {

        var vCodigoEstado = document.getElementById("FAD_estadoUsuario").value;;
        var parametro = pCorreo + '/' + pCodigoEstado + '/' + vCodigoEstado;
        const url = `${API_URL}Comunes?TipoConsulta=EjecutarUsuarioActualizarEstado&USUARIO=` + parametro;

        //alert('CONCATENADO: ' + parametro);

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    resultadoAE: data.vResult
                });

                if (this.state.resultadoAE.length > 0) {
                    if (this.state.resultadoAE[0].CODIGO_ERROR == '0') {
                        alert(this.state.resultadoAE[0].MENSAJE_ERROR);
                        this.fncloseModal02();
                    }
                }
                else {
                    alert("No se encontraron registros...");
                }

                spinner.setAttribute('hidden', '');

            }).catch(error => {
                spinner.setAttribute('hidden', '');
                alert('Error de comunicación: ' + error);
            });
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



    render() {

        var sTotalRegistros = this.state.dTotalRegistros;
        var sRazonSocial = this.state.dRazonSocial;
        var sPalabraExacta = this.state.dPalabraExacta;

        return (

            <React.Fragment>
                <HeaderReportesB></HeaderReportesB>
                <MenuLateral></MenuLateral>

                <section>
                    <Modal visible={this.state.visible} width="500" height="280" align="center" effect="fadeInUp" onClickAway={() => this.fncloseModal()}>
                        <div >
                            <br></br>
                            <h3 align="center" style={{ color: 'red', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Verdana' }}>CAMBIO DE ESTADO</h3>
                            <br></br>

                            <div>
                                <label style={{ paddingLeft: '70px', fontSize: '12px', fontFamily: 'Verdana' }}>USUARIO:</label>&nbsp;&nbsp;&nbsp;&nbsp;
                                <label style={{ fontSize: '12px', fontFamily: 'Verdana' }}>{this.state.dmUsuario}</label>
                            </div>

                            <div>
                                <label style={{ paddingLeft: '70px', fontSize: '12px', fontFamily: 'Verdana' }}>CORREO:</label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                <label style={{ fontSize: '12px', fontFamily: 'Verdana' }}>{this.state.dmCorreo}</label>
                            </div>

                            <div>
                                <label style={{ paddingLeft: '70px', fontSize: '12px', fontFamily: 'Verdana' }}>CAMBIAR ESTADO:</label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                <select style={{ width: '150px' }} name="FAD_estadoUsuario" id="FAD_estadoUsuario" className="custom-select">
                                    <option value="2">Bloqueado</option>
                                </select>
                            </div>

                            <div style={{ position: 'absolute', top: '220px', left: '100px' }}  >
                                <button style={{ fontWeight: 'bold', color: 'white', borderColor: 'red', width: '150px', backgroundColor: 'red' }} type="button" id="FAD_actualizarEstado" onClick={() => this.fnActualizarEstado(this.state.dmUsuario, this.state.dmCorreo, '1')} >Actualizar estado</button>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                <button style={{ fontWeight: 'bold', color: 'white', borderColor: 'red', width: '150px', backgroundColor: 'red' }} type="button" id="FAD_cerrarModal" onClick={() => this.fncloseModal()} >Cerrar</button>
                            </div>

                        </div>
                    </Modal>
                </section>


                {/*//////////////////////////////////////////////////////////////////////////////////////////////////////////*/}
                {/*////////////////////////////////// INICIO - MODAL - NAVEGACION DE USUARIO ////////////////////////////////*/}
                {/*//////////////////////////////////////////////////////////////////////////////////////////////////////////*/}

                <section>
                    <Modal visible={this.state.visibleNav} width="1070" height="650" align="center" effect="fadeInUp" onClickAway={() => this.fncloseModalNavegacion()}>
                        <div >
                            <br></br>
                            <h3 align="center" style={{ color: 'red', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Verdana' }}>AUDITORIA - NAVEGACION DE USUARIOS</h3>
                            <br></br>

                            <div>
                                <label style={{ paddingLeft: '340px', fontSize: '12px', fontFamily: 'Verdana' }}>USUARIO:</label>&nbsp;&nbsp;&nbsp;&nbsp;
                                <label style={{ fontSize: '12px', fontFamily: 'Verdana' }}>{this.state.dmUsuarioNav}</label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                            </div>
                            <div>
                                <label style={{ paddingLeft: '340px', fontSize: '12px', fontFamily: 'Verdana' }}>CORREO:</label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                <label style={{ fontSize: '12px', fontFamily: 'Verdana' }}>{this.state.dmCorreoNav}</label>
                            </div>

                            <div>
                                <label style={{ paddingLeft: '340px', fontSize: '12px', fontFamily: 'Verdana' }}>TIPO USUARIO:</label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                <label style={{ fontSize: '12px', fontFamily: 'Verdana' }}>{this.state.dmTipoUsuarioNav}</label>
                            </div>

                            <div>
                                <label style={{ paddingLeft: '340px', fontSize: '12px', fontFamily: 'Verdana' }}>SELECCIONAR MODULO:</label>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                <select style={{ width: '170px' }} name="FAD_Modulo" id="FAD_Modulo" className="custom-select">
                                    <option value="TODOS">Todos</option>
                                    <option value="REPORTES_EXPORTACION">EXPORTACIONES</option>
                                    <option value="REPORTES_IMPORTACION">IMPORTACIONES</option>
                                    <option value="REPORTES_PARTIDAS">PARTIDAS</option>
                                </select>
                            </div>
                            <br></br>
                            <div style={{ paddingLeft: '300px' }}  >
                                <button type="button" className="btn btn-danger" id="FAD_ConsultarNavegacion" onClick={() => this.fnConsultarUsuarioNavegacion(this.state.dmUsuarioNav, this.state.dmCorreoNav, this.state.dmTipoUsuarioNav)} >Consultar</button>
                                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                <label
                                    id="paramsAudit"
                                    vUSUARIO={this.state.audit.vUSUARIO}
                                    vCODIGO_OPCION={this.state.audit.vCODIGO_OPCION}
                                    vCODIGO_PAGINA={this.state.audit.vCODIGO_PAGINA}
                                    vCODIGO_SUBPAGINA={this.state.audit.vCODIGO_SUBPAGINA}
                                    vEVENTO={EVENTO_EXPORTAR_A_EXCEL}
                                    vURL={this.state.audit.vURL} >
                                    <ReactHTMLTableToExcel className="btn btn-success" table="tblNavegacion" filename="RptAuditoria" sheet="Sheet" buttonText="Exportar excel" />
                                </label>
                            </div>

                            <br></br>

                            <div id="divUsuarioNavegacion" style={{ overflowY: 'scroll', height: '250px', width: '1070px' }} >
                                <table id="tblNavegacion" style={{ width: '1050px' }} className="table table-bordered">
                                    <thead>
                                        <tr key="1">
                                            <th scope="col">#</th>
                                            <th scope="col">Opción</th>
                                            <th scope="col">Modulo</th>
                                            <th scope="col">Pagina</th>
                                            <th scope="col">Descripción</th>
                                            <th scope="col">Fecha</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {this.state.UsuarioNavegacion.map(resu =>
                                            <tr key={resu.INDICE}>
                                                <td>{resu.INDICE}</td>
                                                <td>{resu.OPCION}</td>
                                                <td>{resu.MODULO}</td>
                                                <td>{resu.PAGINA}</td>
                                                <td>{resu.DESCRIPCION}</td>
                                                <td>{resu.FECHA}</td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>


                            <div style={{ position: 'absolute', top: '580px', left: '430px' }}  >
                                <button type="button" className="btn btn-danger" id="FAD_cerrarModalNav" onClick={() => this.fncloseModalNavegacion()} >Cerrar</button>
                            </div>

                        </div>
                    </Modal>
                </section>

                {/*//////////////////////////////////////////////////////////////////////////////////////////////////////////*/}
                {/*//////////////////////////////////// FIN - MODAL - NAVEGACION DE USUARIO /////////////////////////////////*/}
                {/*//////////////////////////////////////////////////////////////////////////////////////////////////////////*/}



                <section style={NP1ESTILOS} className="content-wrapper">
                    <div className="content-header">
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    <h1 className="m-0 text-dark">Administración de Usuarios</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Administración</li>
                                        <li className="breadcrumb-item active">Usuarios Activos</li>
                                    </ol>
                                </div>
                            </div>
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    <a style={{ fontSize: '16px' }}>Gestión de Usuarios Activos</a>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item">
                                            <button type="button" className="btn btn-primary" onClick={() => this.fnEnviarNotificacion()} > Enviar Notificación</button>
                                        </li>
                                    </ol>
                                </div>
                            </div>
                        </div>
                    </div>
                    <section className="content">
                        <div className="container-fluid">

                            <Filtro ValoresURL={this.state.valoresURL[0]} />

                            <br></br>
                            <form>

                                <div className="centered-form-row" >
                                    <div className="form-group text-center">
                                        <button type="button" className="btn btn-danger" id="FPB_consultar" onClick={() => this.fnConsultarFiltros(1, "C")} ><i className="fas fa-search"></i> Consultar</button>
                                    </div>
                                </div>

                                <hr />
                                <div className="row">
                                    <div className="row col-sm-6">
                                        &nbsp;&nbsp;&nbsp;&nbsp;<h3>Resultados de la búsqueda: </h3><p className="float-sm-right">&nbsp;&nbsp;(Se encontraron {sTotalRegistros} registro/s)</p>
                                    </div>
                                </div>

                                <div id="div_puntonavegacion" className="estilo_navegacion">
                                    <Link onClick={() => this.fnExportarExcelTotal(`${sRazonSocial}`, `${sRazonSocial}`)}><b>Descargar Excel Masivo de Navegación </b><img src="img/down-.ico" alt="" /> </Link>
                                </div>

                                <hr />

                                <div className="table-responsive" id="resultadoBusqueda" hidden={this.state.Ocultar}>
                                    <table className="table table-bordered">
                                        <thead>
                                            <tr key="">
                                                <th scope="col">#</th>
                                                <th scope="col">CORREO</th>
                                                <th scope="col">NOMBRES Y APELLIDOS</th>
                                                <th scope="col">FECHA REGISTRO</th>
                                                <th scope="col">TIPO</th>
                                                <th scope="col">&nbsp;</th>
                                                <th scope="col">&nbsp;</th>
                                            </tr>
                                        </thead>
                                        <tbody>

                                            {this.state.resultado.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    <td className="">{resu.INDICE}</td>
                                                    <td className="">{resu.CORREO}</td>
                                                    <td className="">{resu.USUARIO}</td>
                                                    <td className="">{resu.FECHA_REGISTRO}</td>
                                                    <td className="">{resu.TIPO_USUARIO}</td>
                                                    {/* <td><input type="checkbox" /></td>   */}
                                                    <td className="table_td_right"> <Link onClick={() => this.fnOpenModal(`${resu.CORREO}`, `${resu.USUARIO}`)}  >{resu.LinkESTADO}</Link></td>
                                                    <td className="table_td_right"> <Link onClick={() => this.fnOpenModalNavegacion(`${resu.CORREO}`, `${resu.USUARIO}`, `${resu.TIPO_USUARIO}`)}  >{resu.LinkNAVEGACION}</Link></td>
                                                    {/* <td> <Link to={{ pathname: "/detExploracionEmpPart", search: this.fnDevolverSearch(`${resu.RUC}`,`${resu.RAZONSOCIAL}`,`${sRazonSocial}`,`${sPalabraExacta}`) }}  >{resu.PARTIDA}</Link></td>
                                                    <td> <Link to={{ pathname: "/detExploracionEmpPais", search: this.fnDevolverSearch(`${resu.RUC}`,`${resu.RAZONSOCIAL}`,`${sRazonSocial}`,`${sPalabraExacta}`) }}  >{resu.PAIS}</Link></td>                                                       */}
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
                                    {window.scrollTo({ top: 0, behavior: 'smooth' })}
                                </div>

                                <div className="">
                                    {this.state.resultadototales.map(resutotal =>
                                        <Paginacion clickHandler={this.fnConsultarFiltros} key={"1"} totalregistros={resutotal.TOTAL_REGISTROS} paginactual={document.getElementById("FPB_paginacion").value} />
                                    )}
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

        )
    }

}
















