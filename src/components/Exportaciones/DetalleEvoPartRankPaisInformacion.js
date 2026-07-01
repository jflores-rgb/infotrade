import React, { Component } from 'react';
import axios from 'axios';
import { fnRegistrarAuditoriaConsulta, fnRegistrarAuditoriaGlobal } from '../Utils/auditApi';
import { FN_RECUPERA_TOKEN, GOOGLE_ANALYTICS_CODE, API_URL, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, FN_LETRA_CAPITAL, NBTN1ESTILOS, SEPARADOR, FN_FORMATEAR_NUMERO, NP1ESTILOS, FN_GENERA_AUDITORIA, MENSAJE_ACTUALIZACION_01, MENSAJE_ACTUALIZACION_02, MENSAJE_ACTUALIZACION_03 } from '../../Constantes';
import HeaderReportesB from '../Comunes/HeaderReportesB';
import FooterSesion from '../Comunes/FooterSesion';
import MenuLateral from '../Comunes/MenuLateral';
import { BrowserRouter as Router, Link } from "react-router-dom";
import TituloData from '../Comunes/TituloData';
import ParamsData from '../Comunes/Params';
import $ from "jquery";
import { json2excel } from '../../utils/json2excel';
//Google Analytics
import ReactGA from 'react-ga';

//Google Analytics
var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
//ReactGA.initialize('UA-8757140-5');
// ReactGA.initialize(CodigoGoogleAnalytics);
// ReactGA.pageview(window.location.pathname);

export default class DetalleEvoPartRankPaisInformacion extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            resultado: []
            , resultados: []
            , Paises: []
            , dCodigoPaisFiltro: ""
            , dRutaPaisMapa: ""
            , dTotalRegistros: 0
            , Ocultar: "true"
            , Oculto: "true"
            , dRegresar: "Volver >>>"
            , dCodigoPais: ""
            , ExisteValoresURL: 0
            , valoresURL: [{
                A1AnioInicialURL: ""
                , A1AnioFinalURL: ""
                , A1CodigoPartidaURL: ""
                , A1DescripcionPartidaURL: ""
                , A1CodigoBloqueURL: ""
                , A1CodigoContinenteURL: ""
                , A1CodigoPaisURL: ""
                , A1DescripcionPaisURL: ""
                , A1CodigoUbigeoURL: ""
                , AnioURL: ""
                , MesInicialURL: ""
                , MesFinURL: ""
                , CodigoGrupoURL: ""
                , CodigoSectorURL: ""
                , CodigoSectorPPURL: ""
                , CodigoPartidaURL: ""
                , DescripcionPartidaURL: ""
                , RucURL: ""
                , RazonSocialURL: ""
                , CodigoBloqueURL: ""
                , FobURL: ""
                , CodigoUbigeoURL: ""
                , CodigoPaisURL: ""
                , PaisURL: ""
                , UbigeoURL: ""
            }]
        }

        this.fnConsultarFiltros = this.fnConsultarFiltros.bind(this);
        this.fnDevolverSearch = this.fnDevolverSearch.bind(this);

        var vURL = decodeURIComponent(this.props.location.search.substring(1));
        var vValores = vURL.split(SEPARADOR);

        if (vValores.length == 23) {
            //filtros anteriores
            this.state.valoresURL[0].A1AnioInicialURL = vValores[0];
            this.state.valoresURL[0].A1AnioFinalURL = vValores[1];
            this.state.valoresURL[0].A1CodigoPartidaURL = vValores[2];
            this.state.valoresURL[0].A1DescripcionPartidaURL = vValores[3];
            this.state.valoresURL[0].A1CodigoBloqueURL = vValores[4];
            this.state.valoresURL[0].A1CodigoContinenteURL = vValores[5];
            this.state.valoresURL[0].A1CodigoPaisURL = vValores[6];
            this.state.valoresURL[0].A1DescripcionPaisURL = vValores[7];
            this.state.valoresURL[0].A1CodigoUbigeoURL = vValores[8];

            //filtros para esta vista     
            this.state.valoresURL[0].AnioURL = vValores[9];
            this.state.valoresURL[0].MesInicialURL = vValores[10];
            this.state.valoresURL[0].MesFinURL = vValores[11];
            this.state.valoresURL[0].CodigoGrupoURL = vValores[12];
            this.state.valoresURL[0].CodigoSectorURL = vValores[13];
            this.state.valoresURL[0].CodigoSectorPPURL = vValores[14];
            this.state.valoresURL[0].CodigoPartidaURL = vValores[15];
            this.state.valoresURL[0].DescripcionPartidaURL = vValores[16];
            this.state.valoresURL[0].RucURL = vValores[17];
            this.state.valoresURL[0].RazonSocialURL = vValores[18];
            this.state.valoresURL[0].CodigoBloqueURL = vValores[19];
            this.state.valoresURL[0].FobURL = vValores[20];
            this.state.valoresURL[0].CodigoUbigeoURL = vValores[21];

            this.state.valoresURL[0].CodigoPaisURL = vValores[22];

            this.state.ExisteValoresURL = 1;
            this.state.Oculto = "";

        }
    }

    fnConsultarFiltros = (tipo, params) => {
        if (params != 'init')
            fnRegistrarAuditoriaConsulta(this.state.audit.vUSUARIO, this.state.audit.vCODIGO_OPCION, this.state.audit.vCODIGO_PAGINA, this.state.audit.vCODIGO_SUBPAGINA, EVENTO_BUSCAR, this.state.paramsUrl);

        const url = `${API_URL}Exportaciones/ExportacionesPaisInformacionListar`;
        var vCodigoPais = "";

        if (tipo == "C") {
            vCodigoPais = document.getElementById("FIL_Pais").value;
            this.setState({ Oculto: "true" });
        }
        if (tipo == "I") {
            vCodigoPais = this.state.valoresURL[0].CodigoPaisURL;
            if (vCodigoPais == "00" || vCodigoPais == "")
                return;
        }

        if (vCodigoPais.trim() == "00") {
            alert("Debe seleccionar un país...");
            return;
        }

        const spinner = document.getElementById("spinner");
        spinner.removeAttribute('hidden');

        axios.post(url,
            {
                CodigoPaisConsulta: vCodigoPais
            }
            , { headers: { 'Accept': 'application/json' } })
            .then((datos) => {
                this.setState({
                    resultado: datos.data.vResult
                    , resultados: datos.data.vResultados
                });

                this.setState({ dCodigoPais: vCodigoPais });
                this.setState({ dCodigoPaisFiltro: vCodigoPais });

                if (this.state.resultado.length > 0) {
                    this.setState({ Ocultar: "" });
                    var vPaisMapa = "resources/img/mapas/";
                    var vMapa = this.state.resultados[0].PAIS_MAPA;
                    var vRutaMapa = vPaisMapa + vMapa;
                    this.setState({ dRutaPaisMapa: vRutaMapa });
                    // alert(vRutaMapa);
                }
                else {
                    alert("No se encontraron registros...");
                }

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
            var vCODIGO_OPCION = "REPORTES";
            var vCODIGO_PAGINA = "EXP_EXP_PAIS_INFORMACION";
            var vCODIGO_SUBPAGINA = "";

            // //Google Analytics
            // var CodigoGoogleAnalytics = GOOGLE_ANALYTICS_CODE;
            // //ReactGA.initialize('UA-8757140-5');
            ReactGA.initialize(CodigoGoogleAnalytics);
            // ReactGA.pageview(window.location.pathname + window.location.search + vUSUARIO);

            FN_GENERA_AUDITORIA(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);

            this.fnConsultarFiltros("I", 'init');

            setTimeout(function () {
                /* Ponga todo su código aquí, que desea ejecutar después de un tiempo de retraso. */
                /* alert("La alerta se muestra después de 5 segundos de retraso.") */
            }, 5000);

            fnRegistrarAuditoriaGlobal(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA);
        }
        this.fnPaisListar();
    }

    // fnRegistrarAuditoria(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA) {
    //     const url = `${API_URL}user/RegistrarAuditoria`;

    //     axios.post(url,
    //         {
    //             "UsuarioAuditoria": vUSUARIO
    //             , "CodigoOpcionAuditoria": vCODIGO_OPCION
    //             , "CodigoPaginaAuditoria": vCODIGO_PAGINA
    //             , "CodigoSubPaginaAuditoria": vCODIGO_SUBPAGINA
    //         }
    //         , { headers: { 'Accept': 'application/json' } })
    //         .then((data) => {

    //             if (data.data.CODIGO_ERROR == "0") {
    //                 // alert("Auditoria correcta...");
    //             }
    //         })
    //         .catch(function (error) {
    //             console.log(error);
    //             alert('Error de comunicación');
    //         });
    // }

    fnDevolverSearch(pCodigoPais) {
        let vA1AnioInicial = this.state.valoresURL[0].A1AnioInicialURL;
        let vA1AnioFinal = this.state.valoresURL[0].A1AnioFinalURL;
        let vA1CodigoPartida = this.state.valoresURL[0].A1CodigoPartidaURL;
        let vA1DescripcionPartida = this.state.valoresURL[0].A1DescripcionPartidaURL;
        let vA1CodigoBloque = this.state.valoresURL[0].A1CodigoBloqueURL;
        let vA1CodigoContinente = this.state.valoresURL[0].A1CodigoContinenteURL;
        let vA1CodigoPais = this.state.valoresURL[0].A1CodigoPaisURL;
        let vA1DescripcionPais = this.state.valoresURL[0].A1DescripcionPaisURL;
        let vA1CodigoUbigeo = this.state.valoresURL[0].A1CodigoUbigeoURL;

        let vAnio = this.state.valoresURL[0].AnioURL;
        let vMesInicial = this.state.valoresURL[0].MesInicialURL;
        let vMesFinal = this.state.valoresURL[0].MesFinURL;
        let vCodigoGrupo = this.state.valoresURL[0].CodigoGrupoURL;
        let vCodigoSector = this.state.valoresURL[0].CodigoSectorURL;
        let vCodigoSectorPP = this.state.valoresURL[0].CodigoSectorPPURL;
        let vCodigoPartida = this.state.valoresURL[0].CodigoPartidaURL;
        let vDescripcionPartida = this.state.valoresURL[0].DescripcionPartidaURL;
        let vNumeroDocumento = this.state.valoresURL[0].RucURL;
        let vRazonSocial = this.state.valoresURL[0].RazonSocialURL;
        let vCodigoBloque = this.state.valoresURL[0].CodigoBloqueURL;
        let vFOB = this.state.valoresURL[0].FobURL;
        let vCodigoUbigeo = this.state.valoresURL[0].CodigoUbigeoURL;

        var vSeparador = SEPARADOR;
        var vTrama = "";

        /*vTrama = vTrama +
            vCodigoBloque + vSeparador +
            vCodigoPartida + vSeparador +
            vDescripcionPartida + vSeparador +
            vNumeroDocumento + vSeparador +
            vRazonSocial + vSeparador +
            vValorFOB + vSeparador +
            vCodigoUbigeo + vSeparador +
            vAnioInicial + vSeparador +
            vMesInicial + vSeparador +
            vMesFinal + vSeparador +
            vCodigoGrupo + vSeparador +
            vCodigoSector + vSeparador +
            vCodigoSectorPP + vSeparador +
            vContinente + vSeparador +
            vTipoProceso + vSeparador +
            vCodigoPais;*/

        vTrama = vTrama +
            //
            vA1AnioInicial + vSeparador +
            vA1AnioFinal + vSeparador +
            vA1CodigoPartida + vSeparador +
            vA1DescripcionPartida + vSeparador +
            vA1CodigoBloque + vSeparador +
            vA1CodigoContinente + vSeparador +
            vA1CodigoPais + vSeparador +
            vA1DescripcionPais + vSeparador +
            vA1CodigoUbigeo + vSeparador +
            //
            vAnio + vSeparador +
            vMesInicial + vSeparador +
            vMesFinal + vSeparador +
            vCodigoGrupo + vSeparador +
            vCodigoSector + vSeparador +
            vCodigoSectorPP + vSeparador +
            vCodigoPartida + vSeparador +
            vDescripcionPartida + vSeparador +
            vNumeroDocumento + vSeparador +
            vRazonSocial + vSeparador +
            vCodigoBloque + vSeparador +
            vFOB + vSeparador +
            vCodigoUbigeo;

        return encodeURIComponent(vTrama);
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
    }

    fnChangePais(e) {
        this.setState({
            dCodigoPaisFiltro: e.target.value
        });
    }

    render() {

        var sCodigoPais = this.state.dCodigoPais;
        var sRegresar = this.state.dRegresar;
        var sRutaPaisMapa = this.state.dRutaPaisMapa;

        let urlPagRegresar = this.state.valoresURL[0].urlPag;

        return (

            <React.Fragment>
                <HeaderReportesB></HeaderReportesB>
                <MenuLateral></MenuLateral>

                <section style={NP1ESTILOS} className="content-wrapper">
                    <div className="content-header">
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-6">
                                    <h1 className="m-0 text-dark">Información General del País</h1>
                                </div>
                                <div className="col-sm-6">
                                    <ol className="breadcrumb float-sm-right">
                                        <li className="breadcrumb-item"><a href="estadisticas">Home</a></li>
                                        <li className="breadcrumb-item">Estadísticas de Exportación</li>
                                        <li className="breadcrumb-item active">Exploración por país</li>
                                    </ol>
                                </div>
                            </div>
                            <div className="row mb-2">
                                <div className="col-sm-9">
                                    {/* <h1 style={{ fontSize: '14px' }} className="m-0 text-dark"><strong>{MENSAJE_ACTUALIZACION_01} {MENSAJE_ACTUALIZACION_02}</strong> {MENSAJE_ACTUALIZACION_03}</h1> */}
                                    <TituloData />
                                </div>
                            </div>
                        </div>
                    </div>

                    <section className="content">
                        <div className="container-fluid">

                            <form>
                                <div className="centered-form-row" >
                                    <div className="row">
                                        <div className="col-sm-12">
                                            <div className="form-group mt-2">
                                                <div className="form-row">

                                                    <div>
                                                        <label className="col-sm-15 col-form-label"><span className="label-red">PAIS :</span></label>
                                                    </div>
                                                    <div className="col-sm-4">
                                                        <select name="FIL_Pais" id="FIL_Pais" value={this.state.dCodigoPaisFiltro} onChange={this.fnChangePais.bind(this)} className="custom-select" >
                                                            <option value="00" defaultValue>Todos los paises</option>
                                                            {this.state.Paises.map(paises => <option key={paises.VALOR} value={paises.VALOR} >{paises.TEXTO}</option>)}
                                                        </select>
                                                    </div>

                                                    <div>
                                                        &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                                        <button style={NBTN1ESTILOS} type="button" id="FIL_Consultar" onClick={() => this.fnConsultarFiltros("C")} >CONSULTAR</button>
                                                    </div>

                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <hr />

                                <div className="row">
                                    <div className="row col-sm-3">
                                        &nbsp;&nbsp;
                                        <p className="float-sm-right">&nbsp;&nbsp;&nbsp;<Link style={{ textDecoration: 'underline', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Helvetica' }} to={{ pathname: "/detRankingPais", search: this.fnDevolverSearch(`${sCodigoPais}`) }}>{sRegresar}</Link></p>
                                    </div>
                                </div>

                                <hr />

                                <div className="table-responsive" id="resultadoBusqueda" hidden={this.state.Ocultar}>
                                    <table className="table table-bordered">
                                        <thead>
                                            <tr key="">
                                                <th scope="col">DATO</th>
                                                <th scope="col">INFORMACIÓN</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {this.state.resultado.map(resu =>
                                                <tr key={resu.INDICE}>
                                                    <td style={{ width: '150px' }} className="table_td_text">{resu.PAIS_DATO}</td>
                                                    <td className="">{resu.PAIS_DATO_DESCRIPCION}</td>
                                                </tr>
                                            )}
                                        </tbody>

                                        <tfoot>
                                        </tfoot>

                                    </table>

                                </div>
                            </form>
                        </div>

                        <div className="" id="divMapaPais" hidden={this.state.Ocultar} >
                            <div className="">
                                <img src={sRutaPaisMapa} style={{ width: '1000px', height: '600px' }} className="img-fluid" />
                            </div>
                        </div>

                        <br></br>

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
















