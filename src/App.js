import React, { Component } from "react";
import { BrowserRouter, Route, Switch, Redirect, } from "react-router-dom";
import "./App.css";

import Index from "./components/Publico/Index";
import Registro from "./components/Publico/registro";
import CambioContrasenia from "./components/Publico/cambioContrasenia";
import SeguimientoPaseInfotrade from "./components/Publico/seguimientoPaseInfotrade";
import RecuperarContrasenia from "./components/Publico/recuperarContrasenia";
import NoTieneAcceso from "./components/Publico/noTieneAcceso";

import Terminos from "./components/Publico/terminos";
import Politicas from "./components/Publico/politicas";
import Dashboard from "./components/Infotrade/dashboard";
import Opcionesmenu from './components/Infotrade/opcionesmenu';

import Crm from "./components/Infotrade/crm";
import Excel from "./components/Comunes/ExportarExcel";
import Plataforma from "./components/Infotrade/plataforma";
import Administrador from "./components/Infotrade/administrador";
import BaseDatos from "./components/Infotrade/base-datos";

import DashboardN from "./components/Infotrade/dashboardN";
import BaseDatosN from "./components/Infotrade/base-datosN";
import CrmN from "./components/Infotrade/crmN";
import negociosN from "./components/Infotrade/negociosN";

import Basedatoscuantitativas from "./components/Infotrade/basedatoscuantitativas";
import Basedatoscualitativas from "./components/Infotrade/basedatoscualitativas";
import Basedatoscompradores from "./components/Infotrade/basedatoscompradores";
import Login from "./components/Publico/login";
import PartidasBolsa1Anio from "./components/PartidasBolsa/PartidasBolsa1Anio";
import PartidasBolsa1AnioxEmpresa from "./components/PartidasBolsa/PartidasBolsa1AnioxEmpresa";
import PartidasBolsa1AnioxPartida from "./components/PartidasBolsa/PartidasBolsa1AnioxPartida";
import PartidasBolsaMultiplesAnios from "./components/PartidasBolsa/PartidasBolsaMultiplesAnios";
import PartidasBolsaMultiplesAniosxEmpresa from "./components/PartidasBolsa/PartidasBolsaMultiplesAniosxEmpresa";
import PartidasBolsaMultiplesAniosxPartida from "./components/PartidasBolsa/PartidasBolsaMultiplesAniosxPartida";
import EjCuadroMensualVolumen from "./components/Exportaciones/EjCuadroMensualVolumen";
import EjCuadroMensual from "./components/Exportaciones/EjCuadroMensual";
import DetalleSectorXPartida from "./components/Exportaciones/DetalleSectorXPartida";

import DetalleSectorXPartidaPais from "./components/Exportaciones/DetalleSectorXPartidaPais";
import DetalleSectorXPartidaPaisEmpresa from "./components/Exportaciones/DetalleSectorXPartidaPaisEmpresa";
import DetalleSectorXPartidaEmpresa from "./components/Exportaciones/DetalleSectorXPartidaEmpresa";
import DetalleSectorXPartidaEmpresaPais from "./components/Exportaciones/DetalleSectorXPartidaEmpresaPais";
import DetalleSectorXPais from "./components/Exportaciones/DetalleSectorXPais";
import DetalleSectorXPaisPartida from "./components/Exportaciones/DetalleSectorXPaisPartida";
import DetalleSectorXPaisPartidaEmpresa from "./components/Exportaciones/DetalleSectorXPaisPartidaEmpresa";
import DetalleSectorXPaisEmpresa from "./components/Exportaciones/DetalleSectorXPaisEmpresa";
import DetalleSectorXEmpresa from "./components/Exportaciones/DetalleSectorXEmpresa";
import DetalleSectorXEmpresaPais from "./components/Exportaciones/DetalleSectorXEmpresaPais";
import DetalleSectorXEmpresaPaisPartida from "./components/Exportaciones/DetalleSectorXEmpresaPaisPartida";
import DetalleSectorXEmpresaPaisPartidaDua from "./components/Exportaciones/DetalleSectorXEmpresaPaisPartidaDua";
import DetalleSectorXEmpresaPartida from "./components/Exportaciones/DetalleSectorXEmpresaPartida";
import DetalleSectorXEmpresaPartidaPais from "./components/Exportaciones/DetalleSectorXEmpresaPartidaPais";
import DetalleSectorXEmpresaPartidaPaisDua from "./components/Exportaciones/DetalleSectorXEmpresaPartidaPaisDua";
import EjCuadroAcumulado from "./components/Exportaciones/EjCuadroAcumulado";
import DetalleSectorAcumuladoXPartida from "./components/Exportaciones/DetalleSectorAcumuladoXPartida";
import DetalleSectorAcumuladoXPartidaPais from "./components/Exportaciones/DetalleSectorAcumuladoXPartidaPais";
import DetalleSectorAcumuladoXPartidaPaisEmpresa from "./components/Exportaciones/DetalleSectorAcumuladoXPartidaPaisEmpresa";
import DetalleSectorAcumuladoXPartidaPaisEmpresaDua from "./components/Exportaciones/DetalleSectorAcumuladoXPartidaPaisEmpresaDua";
import DetalleSectorAcumuladoXPartidaEmpresa from "./components/Exportaciones/DetalleSectorAcumuladoXPartidaEmpresa";
import DetalleSectorAcumuladoXPartidaEmpresaPais from "./components/Exportaciones/DetalleSectorAcumuladoXPartidaEmpresaPais";
import DetalleSectorAcumuladoXPais from "./components/Exportaciones/DetalleSectorAcumuladoXPais";
import DetalleSectorAcumuladoXPaisPartida from "./components/Exportaciones/DetalleSectorAcumuladoXPaisPartida";
import DetalleSectorAcumuladoXPaisPartidaEmpresa from "./components/Exportaciones/DetalleSectorAcumuladoXPaisPartidaEmpresa";
import DetalleSectorAcumuladoXPaisPartidaEmpresaDUA from "./components/Exportaciones/DetalleSectorAcumuladoXPaisPartidaEmpresaDUA";
import DetalleSectorAcumuladoXPaisEmpresa from "./components/Exportaciones/DetalleSectorAcumuladoXPaisEmpresa";
import DetalleSectorAcumuladoXPaisEmpresaPartida from "./components/Exportaciones/DetalleSectorAcumuladoXPaisEmpresaPartida";
import DetalleSectorAcumuladoXEmpresa from "./components/Exportaciones/DetalleSectorAcumuladoXEmpresa";
import DetalleSectorAcumuladoXEmpresaPartida from "./components/Exportaciones/DetalleSectorAcumuladoXEmpresaPartida";
import DetalleSectorAcumuladoXEmpresaPartidaPais from "./components/Exportaciones/DetalleSectorAcumuladoXEmpresaPartidaPais";
import DetalleSectorAcumuladoXEmpresaPartidaPaisDUA from "./components/Exportaciones/DetalleSectorAcumuladoXEmpresaPartidaPaisDUA";
import DetalleSectorAcumuladoXEmpresaPais from "./components/Exportaciones/DetalleSectorAcumuladoXEmpresaPais";
import DetalleSectorAcumuladoXEmpresaPaisPartida from "./components/Exportaciones/DetalleSectorAcumuladoXEmpresaPaisPartida";
import DetalleSectorAcumuladoXEmpresaPaisPartidaDUA from "./components/Exportaciones/DetalleSectorAcumuladoXEmpresaPaisPartidaDUA";

import ExploracionPorEmpresas from "./components/Exportaciones/ExploracionPorEmpresas";
import ExploracionPorEmpresasPart from "./components/Exportaciones/ExploracionPorEmpresasPart";
import DetalleEmpresaExpPorEmp from "./components/Exportaciones/DetalleEmpresaExpPorEmp";
import DetalleExploracionEmpPart from "./components/Exportaciones/DetalleExploracionEmpPart";
import DetalleExploracionEmpPais from "./components/Exportaciones/DetalleExploracionEmpPais";
import DetalleExploracionEmpPaisPart from "./components/Exportaciones/DetalleExploracionEmpPaisPart";
import DetalleExploracionEmpPaisPartDua from "./components/Exportaciones/DetalleExploracionEmpPaisPartDua";
import DetalleExploracionEmpPartPais from "./components/Exportaciones/DetalleExploracionEmpPartPais";
import DetalleExploracionEmpPartPaisDua from "./components/Exportaciones/DetalleExploracionEmpPartPaisDua";

import ExploracionPaisSearch from "./components/Exportaciones/ExploracionPaisSearch";
import ExploracionPaisInformacion from "./components/Exportaciones/ExploracionPaisInformacion";
import DetalleExploracionPaisPart from "./components/Exportaciones/DetalleExploracionPaisPart";
import DetalleExploracionPaisPartEmp from "./components/Exportaciones/DetalleExploracionPaisPartEmp";
import DetalleExploracionPaisPartEmpDua from "./components/Exportaciones/DetalleExploracionPaisPartEmpDua";
import DetalleExploracionPaisEmp from "./components/Exportaciones/DetalleExploracionPaisEmp";
import DetalleExploracionPaisEmpPart from "./components/Exportaciones/DetalleExploracionPaisEmpPart";
import DetalleExploracionPaisEmpPartDua from "./components/Exportaciones/DetalleExploracionPaisEmpPartDua";

import ExploracionPartSearch from "./components/Exportaciones/ExploracionPartSearch";
import DetalleExploracionPartPais from "./components/Exportaciones/DetalleExploracionPartPais";
import DetalleExploracionPartPaisEmp from "./components/Exportaciones/DetalleExploracionPartPaisEmp";
import DetalleExploracionPartPaisEmpDua from "./components/Exportaciones/DetalleExploracionPartPaisEmpDua";
import DetalleExploracionPartEmp from "./components/Exportaciones/DetalleExploracionPartEmp";
import DetalleExploracionPartEmpPais from "./components/Exportaciones/DetalleExploracionPartEmpPais";
import DetalleExploracionPartEmpPaisDua from "./components/Exportaciones/DetalleExploracionPartEmpPaisDua";

import ExploracionNavCap from "./components/Exportaciones/ExploracionNavCap";
import DetalleExploracionNavCapEmp from "./components/Exportaciones/DetalleExploracionNavCapEmp";
import DetalleExploracionNavCapPart from "./components/Exportaciones/DetalleExploracionNavCapPart";
import DetalleExploracionNavCapPais from "./components/Exportaciones/DetalleExploracionNavCapPais";
import DetalleExploracionNavSubCap from "./components/Exportaciones/DetalleExploracionNavSubCap";

import DetalleExploracionNavhs4Emp from "./components/Exportaciones/DetalleExploracionNavhs4Emp";
import DetalleExploracionNavhs4Pais from "./components/Exportaciones/DetalleExploracionNavhs4Pais";
import DetalleExploracionNavhs4Part from "./components/Exportaciones/DetalleExploracionNavhs4Part";

import DetalleExploracionNavhs6 from "./components/Exportaciones/DetalleExploracionNavhs6";
import DetalleExploracionNavhs6Emp from "./components/Exportaciones/DetalleExploracionNavhs6Emp";
import DetalleExploracionNavhs6Pais from "./components/Exportaciones/DetalleExploracionNavhs6Pais";
import DetalleExploracionNavhs6Part from "./components/Exportaciones/DetalleExploracionNavhs6Part";

import EjecutivoCuadroU12meses from "./components/Exportaciones/EjecutivoCuadroU12meses";
import EjecutivoCuadroU12mesesVolumen from "./components/Exportaciones/EjecutivoCuadroU12mesesVolumen";
import EjecutivoCuadroPaisSector from "./components/Exportaciones/EjecutivoCuadroPaisSector";

//Exportaciones - RANKING
import DetalleRankingPartida from "./components/Exportaciones/DetalleRankingPartida";
import DetalleRankingPartidaAgrupadoBloque from "./components/Exportaciones/DetalleRankingPartidaAgrupadoBloque";
import DetalleRankingPartidaAgrupadoContinente from "./components/Exportaciones/DetalleRankingPartidaAgrupadoContinente";
import DetalleRankingPartidaPartEmpPais from "./components/Exportaciones/DetalleRankingPartEmpPais";
import DetalleRankingPais from "./components/Exportaciones/DetalleRankingPais";
import DetalleRankingPaisAgrupadoContinente from "./components/Exportaciones/DetalleRankingPaisAgrupadoContinente";
import DetalleRankingEmpresa from "./components/Exportaciones/DetalleRankingEmpresa";
import DetalleRankingEmpresaEmp from "./components/Exportaciones/DetalleRankingEmpresaEmp";
import DetalleRankingEmpresaEmpPaisPart from "./components/Exportaciones/DetalleRankingEmpresaEmpPaisPart";
import DetalleRankingEmpresaEmpPaisPartDua from "./components/Exportaciones/DetalleRankingEmpresaEmpPaisPartDua";
import DetalleRankingEmpresaAgrupadoBloque from "./components/Exportaciones/DetalleRankingEmpresaAgrupadoBloque";
import DetalleRankingEmpresaAgrupadoContinente from "./components/Exportaciones/DetalleRankingEmpresaAgrupadoContinente";

//Exportaciones - EVOLUCION
import DetalleEvolucionEmpresa from "./components/Exportaciones/DetalleEvolucionEmpresa";
import DetalleEvolucionEmpPart from "./components/Exportaciones/DetalleEvolucionEmpPart";
import DetalleEvolucionEmpPartPais from "./components/Exportaciones/DetalleEvolucionEmpPartPais";
import DetalleEvolucionEmpPartPaisDua from "./components/Exportaciones/DetalleEvolucionEmpPartPaisDua";
import DetalleEvolucionEmpPais from "./components/Exportaciones/DetalleEvolucionEmpPais";
import DetalleEvolucionEmpPaisPart from "./components/Exportaciones/DetalleEvolucionEmpPaisPart";
import DetalleEvolucionEmpPaisPartDua from "./components/Exportaciones/DetalleEvolucionEmpPaisPartDua";
import DetalleEvolucionSector from "./components/Exportaciones/DetalleEvolucionSector";
import DetalleEvolucionMensualSector from "./components/Exportaciones/DetalleEvolucionMensualSector";
import DetalleEvolucionPais from "./components/Exportaciones/DetalleEvolucionPais";
import DetalleEvolucionPartida from "./components/Exportaciones/DetalleEvolucionPartida";
import DetalleEvolucionDetPartida from "./components/Exportaciones/DetalleEvolucionDetPartida";
import DetalleEvolucionMensualPartida from "./components/Exportaciones/DetalleEvolucionMensualPartida";

//Exportaciones - NUEVAS
import DetalleNuevasEmpresa from "./components/Exportaciones/DetalleNuevasEmpresa";
import DetalleNuevasPais from "./components/Exportaciones/DetalleNuevasPais";
import DetalleNuevasPartida from "./components/Exportaciones/DetalleNuevasPartida";

import EmpresasExportadoras from "./components/Exportaciones/EmpresasExportadoras";
import GrupoPaises from "./components/Exportaciones/GrupoPaises";
import GrupoPartida from "./components/Exportaciones/GrupoPartida";


import GrupoEmpresaImportaciones from "./components/Importaciones/GrupoEmpresaImportaciones";
import GrupoPaisesImportaciones from "./components/Importaciones/GrupoPaisesImportaciones";
import GrupoPartidaImportaciones from "./components/Importaciones/GrupoPartidaImportaciones";

// Modulo Administrador
import DetalleUsuariosActivos from "./components/Administrador/DetalleUsuariosActivos";
import DetalleUsuariosSolicitudPendiente from "./components/Administrador/DetalleUsuariosSolicitudPendiente";
import DetalleUsuariosBloqueados from "./components/Administrador/DetalleUsuariosBloqueados";
import DetalleGuardarCodigoHTML from "./components/Administrador/DetalleGuardarCodigoHTML";
import ModuloAdministrador from "./components/Administrador/ModuloAdministrador";
import DetalleParametros from "./components/Administrador/DetalleParametros";

// Modulo IMPORTACIONES
import EjecutivoImpBalanza from "./components/Importaciones/EjecutivoImpBalanza";
import ImportacionPaisInformacion from "./components/Importaciones/ImportacionPaisInformacion";
import DetalleImpRankingEmp from "./components/Importaciones/DetalleImpRankingEmp";
import DetalleImpRankingEmpAgrupadoBloque from "./components/Importaciones/DetalleImpRankingEmpAgrupadoBloque";
import DetalleImpRankingEmpAgrupadoContinente from "./components/Importaciones/DetalleImpRankingEmpAgrupadoContinente";

import DetalleImpRankingPais from "./components/Importaciones/DetalleImpRankingPais";
import DetalleImpRankingPaisAgrupadoContinente from "./components/Importaciones/DetalleImpRankingPaisAgrupadoContinente";

import DetalleImpRankingPart from "./components/Importaciones/DetalleImpRankingPart";
import DetalleImpRankingPartAgrupadoBloque from "./components/Importaciones/DetalleImpRankingPartAgrupadoBloque";
import DetalleImpRankingPartAgrupadoContinente from "./components/Importaciones/DetalleImpRankingPartAgrupadoContinente";

import DetalleImpEvolucionEmpresa from "./components/Importaciones/DetalleImpEvolucionEmpresa";
import DetalleImpEvolucionPais from "./components/Importaciones/DetalleImpEvolucionPais";
import DetalleImpEvolucionPartida from "./components/Importaciones/DetalleImpEvolucionPartida";
import DetalleImpEvolucionDetPartida from "./components/Importaciones/DetalleImpEvolucionDetPartida";
import { FN_RECUPERA_TOKEN } from './Constantes';
import DetalleRankingPaisExploPaisEmpPart from "./components/Exportaciones/DetalleRankingPaisExploPaisEmpPart";
import DetalleRankingPaisExploPaisEmpPartDua from "./components/Exportaciones/DetalleRankingPaisExploPaisEmpPartDua";
import DetalleRankingPaisExploPaisEmpPartDuaTwo from "./components/Exportaciones/DetalleRankingPaisExploPaisEmpPartDuaTwo";
import DetalleRankingPaisInformacion from "./components/Exportaciones/DetalleRankingPaisInformacion";
import DetalleEvoPartidaRankPais from "./components/Exportaciones/DetalleEvoPartidaRankPais";
import DetalleEvoPartRankPaisExploPaisEmpPartDuaTwo from "./components/Exportaciones/DetalleEvoPartRankPaisExploPaisEmpPartDuaTwo";
import DetalleEvoPartRankPaisExploPaisEmpPartDua from "./components/Exportaciones/DetalleEvoPartRankPaisExploPaisEmpPartDua";
import DetalleEvoPartRankPaisExploPaisEmpPart from "./components/Exportaciones/DetalleEvoPartRankPaisExploPaisEmpPart";
import DetalleRankPartExploPartEmpPais from "./components/Exportaciones/DetalleRankPartExploPartEmpPais";
import DetalleRankPartExploPartEmpPaisDua from "./components/Exportaciones/DetalleRankPartExploPartEmpPaisDua";
import DetalleNueEmpRankPart from "./components/Exportaciones/DetalleNueEmpRankPart";
import DetalleNueEmpRankPartExploPartEmpPais from "./components/Exportaciones/DetalleNueEmpRankPartExploPartEmpPais";
import DetalleNueEmpRankPartExploPartEmpPaisDua from "./components/Exportaciones/DetalleNueEmpRankPartExploPartEmpPaisDua";
import DetalleEvoSectRankPart from "./components/Exportaciones/DetalleEvoSectRankPart";
import DetalleEvoSectRankPartExploPartEmpPais from "./components/Exportaciones/DetalleEvoSectRankPartExploPartEmpPais";
import DetalleEvoSectRankPartExploPartEmpPaisDua from "./components/Exportaciones/DetalleEvoSectRankPartExploPartEmpPaisDua";
import DetalleEvoPaisExploPaisPart from "./components/Exportaciones/DetalleEvoPaisExploPaisPart";
import DetalleEvoPaisExploPaisPartEmp from "./components/Exportaciones/DetalleEvoPaisExploPaisPartEmp";
import DetalleEvoPaisExploPaisPartEmpDua from "./components/Exportaciones/DetalleEvoPaisExploPaisPartEmpDua";
import DetalleEvoPaisExploPaisEmp from "./components/Exportaciones/DetalleEvoPaisExploPaisEmp";
import DetalleEvoPaisExploPaisEmpPart from "./components/Exportaciones/DetalleEvoPaisExploPaisEmpPart";
import DetalleEvoPaisExploPaisEmpPartDua from "./components/Exportaciones/DetalleEvoPaisExploPaisEmpPartDua";
import DetalleEvoMenPartExploPartPais from "./components/Exportaciones/DetalleEvoMenPartExploPartPais";
import DetalleEvoMenPartExploPartPaisEmp from "./components/Exportaciones/DetalleEvoMenPartExploPartPaisEmp";
import DetalleEvoMenPartExploPartPaisEmpDua from "./components/Exportaciones/DetalleEvoMenPartExploPartPaisEmpDua";
import DetalleEvoMenPartExploPartEmp from "./components/Exportaciones/DetalleEvoMenPartExploPartEmp";
import DetalleEvoMenPartExploPartEmpPais from "./components/Exportaciones/DetalleEvoMenPartExploPartEmpPais";
import DetalleEvoMenPartExploPartEmpPaisDua from "./components/Exportaciones/DetalleEvoMenPartExploPartEmpPaisDua";
import DetalleRankPartAgrBloExploPartPaisEmpDua from "./components/Exportaciones/DetalleRankPartAgrBloExploPartPaisEmpDua";
import DetalleRankPartAgrContExploPartPaisEmpDua from "./components/Exportaciones/DetalleRankPartAgrContExploPartPaisEmpDua";
import DetalleRankEmpAgrBloExploEmpPaisPart from "./components/Exportaciones/DetalleRankEmpAgrBloExploEmpPaisPart";
import DetalleRankEmpAgrBloExploEmpPaisPartDua from "./components/Exportaciones/DetalleRankEmpAgrBloExploEmpPaisPartDua";
import DetalleRankEmpAgrContExploEmpPaisPartDua from "./components/Exportaciones/DetalleRankEmpAgrContExploEmpPaisPartDua";
import DetalleRankEmpAgrContExploEmpPaisPart from "./components/Exportaciones/DetalleRankEmpAgrContExploEmpPaisPart";
//PERFIL USUARIO EXTERNO
import { PerfilDatosExt } from "./components/Perfil/PerfilDatosExt";
import { PerfilCambioPassword } from "./components/Perfil/PerfilCambioPassword"
import { DataProvider } from "./components/Comunes/AuthProvider";

//REPORTES
import ReporteExportaciones  from "./components/Reportes/ReporteExportaciones"
import ReporteImportaciones  from "./components/Reportes/ReporteImportaciones"
import ReporteFicha  from "./components/Reportes/ReporteFicha"

import ModuloBaseDatos from "./components/Administrador/ModuloBaseDatos";
import ModuloLicencia from "./components/Administrador/ModuloLicencia";

import ModuloCategoriaInteligencia from "./components/Administrador/ModuloCategoriaInteligencia";
import ModuloInteligencia from "./components/Administrador/ModuloInteligencia";

class App extends Component {
  constructor() {
    super();
    this.state = {

    };
  }

  componentDidMount() {
  }
  render() {
    return (
      <DataProvider>
        <React.Fragment>
          <BrowserRouter>
            <Switch>

              <Route path="/" exact
                render={() => {
                  return (
                    (FN_RECUPERA_TOKEN() != null) ?
                      <Redirect to="/estadisticas" /> :
                      <Redirect to="/login" />
                  )
                }}
              />
              {/* component={Index} /> */}
              <Route path="/infotrade" exact>
                           <Redirect to="/login" />
              </Route>
              <Route path="/registro" exact component={Registro} />
              <Route
                path="/cambioContrasenia"
                exact
                component={CambioContrasenia}
              />
              <Route
                path="/seguimientoPaseInfotrade"
                exact
                component={SeguimientoPaseInfotrade}
              />
              <Route
                path="/recuperarContrasenia"
                exact
                component={RecuperarContrasenia}
              />
              <Route path="/noTieneAcceso" exact component={NoTieneAcceso} />

              <Route path="/expExploracionPartSearch" component={ExploracionPartSearch} />
              <Route path="/detExploracionPartPais" component={DetalleExploracionPartPais} />
              <Route path="/detExploracionPartPaisEmp" component={DetalleExploracionPartPaisEmp} />
              <Route path="/detExploracionPartPaisEmpDua" component={DetalleExploracionPartPaisEmpDua} />
              <Route path="/detExploracionPartEmp" component={DetalleExploracionPartEmp} />
              <Route path="/detExploracionPartEmpPais" component={DetalleExploracionPartEmpPais} />
              <Route path="/detExploracionPartEmpPaisDua" component={DetalleExploracionPartEmpPaisDua} />
{ /*
              <Route path="/terminos" exact component={Terminos} />
              <Route path="/politicas" exact component={Politicas} />
*/ }
              <Route path="/login" exact component={Login} />
              <Route path="/perfilDatos" exact component={PerfilDatosExt} />
              <Route path="/perfilCambiarPassword" exact component={PerfilCambioPassword} />
              <Route path="/dashboard" exact component={Dashboard} />
              <Route path="/crm" exact component={Crm} />
              <Route path="/plataforma" exact component={Plataforma} />
              <Route path="/administrador" exact component={Administrador} />
              <Route path="/base-datos" exact component={BaseDatos} />

              <Route path="/dashboardN" exact component={DashboardN} />
              <Route path="/base-datosN" exact component={BaseDatosN} />
              <Route path="/crmN" exact component={CrmN} />
              <Route path="/negociosN" exact component={negociosN} />
              
              <Route path="/estadisticas" exact render={(props) => <Opcionesmenu {...props} tab="estadisticas" key={props.location.pathname}/>} />
              <Route path="/empresa"      exact render={(props) => <Opcionesmenu {...props} tab="empresa" key={props.location.pathname}/>} />
              <Route path="/informes"     exact render={(props) => <Opcionesmenu {...props} tab="informes" key={props.location.pathname}/>} />
              {/* <Route path="/fuentes"      exact render={(props) => <Opcionesmenu {...props} tab="fuentes" key={props.location.pathname}/>} /> */}
              
              <Route
                path="/base-datos-cuantitativas"
                exact
                component={Basedatoscuantitativas}
              />
              <Route
                path="/base-datos-cualitativas"
                exact
                component={Basedatoscualitativas}
              />
              <Route
                path="/base-datos-compradores"
                exact
                component={Basedatoscompradores}
              />
              <Route path="/excel" exact component={Excel} />
              <Route path="/partidabolsa" component={PartidasBolsa1Anio} />
              <Route
                path="/partidabolsaxempresa"
                component={PartidasBolsa1AnioxEmpresa}
              />
              <Route
                path="/partidabolsaxpartida"
                component={PartidasBolsa1AnioxPartida}
              />
              <Route
                path="/partidabolsam"
                component={PartidasBolsaMultiplesAnios}
              />
              <Route
                path="/partidabolsamxempresa"
                component={PartidasBolsaMultiplesAniosxEmpresa}
              />
              <Route
                path="/partidabolsamxpartida"
                component={PartidasBolsaMultiplesAniosxPartida}
              />
              <Route path="/ejcuadromensual" component={EjCuadroMensual} />
              <Route
                path="/ejcuadromensualvol"
                component={EjCuadroMensualVolumen}
              />
              <Route
                path="/detsectorxpartempresa"
                component={DetalleSectorXPartidaEmpresa}
              />
              <Route path="/detsectorxpais" component={DetalleSectorXPais} />
              <Route
                path="/detsectorxempresa"
                component={DetalleSectorXEmpresa}
              />
              <Route
                path="/detsectorxpartida"
                component={DetalleSectorXPartida}
              />
              <Route
                path="/detsectorxpartpais"
                component={DetalleSectorXPartidaPais}
              />
              <Route
                path="/detsectorxpartpaisempr"
                component={DetalleSectorXPartidaPaisEmpresa}
              />
              <Route
                path="/detsectorxpartemprpais"
                component={DetalleSectorXPartidaEmpresaPais}
              />
              <Route
                path="/detsectorxpaispartida"
                component={DetalleSectorXPaisPartida}
              />
              <Route
                path="/detsectorxpaispartempresa"
                component={DetalleSectorXPaisPartidaEmpresa}
              />
              <Route
                path="/detsectorxpaisempresa"
                component={DetalleSectorXPaisEmpresa}
              />
              <Route
                path="/detsectorxemprpais"
                component={DetalleSectorXEmpresaPais}
              />
              <Route
                path="/detsectorxemprpaispartida"
                component={DetalleSectorXEmpresaPaisPartida}
              />
              <Route
                path="/detsectorxemprpaispartdua"
                component={DetalleSectorXEmpresaPaisPartidaDua}
              />
              <Route
                path="/detsectorxemprpartida"
                component={DetalleSectorXEmpresaPartida}
              />
              <Route
                path="/detsectorxemprpartpais"
                component={DetalleSectorXEmpresaPartidaPais}
              />
              <Route
                path="/detsectorxemprpartpaisdua"
                component={DetalleSectorXEmpresaPartidaPaisDua}
              />
              <Route 
                path="/reporte-exportaciones"
                component = {ReporteExportaciones} 
              />
              <Route 
                path="/reporte-importaciones"
                component = {ReporteImportaciones} 
              />
              <Route path="/ejcuadroacumulado" component={EjCuadroAcumulado} />
              <Route
                path="/detsecacuxpartida"
                component={DetalleSectorAcumuladoXPartida}
              />
              <Route
                path="/detsecacuxpartpais"
                component={DetalleSectorAcumuladoXPartidaPais}
              />
              <Route
                path="/detsecacuxpartpaisempr"
                component={DetalleSectorAcumuladoXPartidaPaisEmpresa}
              />
              <Route
                path="/detsecacuxpartpaisemprdua"
                component={DetalleSectorAcumuladoXPartidaPaisEmpresaDua}
              />
              <Route
                path="/detsecacuxpartempresa"
                component={DetalleSectorAcumuladoXPartidaEmpresa}
              />
              <Route
                path="/detsecacuxpartemprpais"
                component={DetalleSectorAcumuladoXPartidaEmpresaPais}
              />
              <Route
                path="/detsecacuxpais"
                component={DetalleSectorAcumuladoXPais}
              />
              <Route
                path="/detsecacuxpaispartida"
                component={DetalleSectorAcumuladoXPaisPartida}
              />
              <Route
                path="/detsecacuxpaispartempresa"
                component={DetalleSectorAcumuladoXPaisPartidaEmpresa}
              />
              <Route
                path="/detsecacuxpaispartemprdua"
                component={DetalleSectorAcumuladoXPaisPartidaEmpresaDUA}
              />
              <Route
                path="/detsecacuxpaisempresa"
                component={DetalleSectorAcumuladoXPaisEmpresa}
              />
              <Route
                path="/detsecacuxpaisemprpartida"
                component={DetalleSectorAcumuladoXPaisEmpresaPartida}
              />
              <Route
                path="/detsecacuxempresa"
                component={DetalleSectorAcumuladoXEmpresa}
              />
              <Route
                path="/detsecacuxempresapartida"
                component={DetalleSectorAcumuladoXEmpresaPartida}
              />
              <Route
                path="/detsecacuxempresapartidapais"
                component={DetalleSectorAcumuladoXEmpresaPartidaPais}
              />
              <Route
                path="/detsecacuxempresapartidapaisDUA"
                component={DetalleSectorAcumuladoXEmpresaPartidaPaisDUA}
              />
              <Route
                path="/detsecacuxempresapais"
                component={DetalleSectorAcumuladoXEmpresaPais}
              />
              <Route
                path="/detsecacuxempresapaispartida"
                component={DetalleSectorAcumuladoXEmpresaPaisPartida}
              />
              <Route
                path="/detsecacuxempresapaispartidaDUA"
                component={DetalleSectorAcumuladoXEmpresaPaisPartidaDUA}
              />

              <Route
                path="/expExploracionPorEmpresas"
                component={ExploracionPorEmpresas}
              />
              <Route
                path="/detEmpresaExpPorEmp"
                component={DetalleEmpresaExpPorEmp}
              />
              <Route
                path="/detExploracionEmpPart"
                component={DetalleExploracionEmpPart}
              />
              <Route
                path="/detExploracionEmpPais"
                component={DetalleExploracionEmpPais}
              />
              <Route
                path="/detExploracionEmpPaisPart"
                component={DetalleExploracionEmpPaisPart}
              />
              <Route
                path="/detExploracionEmpPaisPartDua"
                component={DetalleExploracionEmpPaisPartDua}
              />
              <Route
                path="/detExploracionEmpPartPais"
                component={DetalleExploracionEmpPartPais}
              />
              <Route
                path="/detExploracionEmpPartPaisDua"
                component={DetalleExploracionEmpPartPaisDua}
              />

              <Route
                path="/expExploracionPaisSearch"
                component={ExploracionPaisSearch}
              />
              <Route
                path="/expExploracionPaisInformacion"
                component={ExploracionPaisInformacion}
              />
              <Route
                path="/detExploracionPaisPart"
                component={DetalleExploracionPaisPart}
              />
              <Route
                path="/detExploracionPaisPartEmp"
                component={DetalleExploracionPaisPartEmp}
              />
              <Route
                path="/detExploracionPaisPartEmpDua"
                component={DetalleExploracionPaisPartEmpDua}
              />
              <Route
                path="/detExploracionPaisEmp"
                component={DetalleExploracionPaisEmp}
              />
              <Route
                path="/detExploracionPaisEmpPart"
                component={DetalleExploracionPaisEmpPart}
              />
              <Route
                path="/detExploracionPaisEmpPartDua"
                component={DetalleExploracionPaisEmpPartDua}
              />

              {/* Modulo Administrador */}
              {/* <Route
              path="/detUsuariosActivos"
              component={DetalleUsuariosActivos}
            /> */}
              <Route
                path="/detUsuariosSolicitudPendiente"
                component={DetalleUsuariosSolicitudPendiente}
              />
              <Route
                path="/detUsuariosBloqueados"
                component={DetalleUsuariosBloqueados}
              />
              <Route
                path="/detGuardarCodigoHTML"
                component={DetalleGuardarCodigoHTML}
              />
              <Route path="/detParametros" component={DetalleParametros} />

              <Route path="/expExploracionNavCap" component={ExploracionNavCap} />
              <Route
                path="/detExploracionNavCapEmp"
                component={DetalleExploracionNavCapEmp}
              />
              <Route
                path="/detExploracionNavCapPart"
                component={DetalleExploracionNavCapPart}
              />
              <Route
                path="/detExploracionNavCapPais"
                component={DetalleExploracionNavCapPais}
              />

              <Route
                path="/detExploracionNavSubCap"
                component={DetalleExploracionNavSubCap}
              />
              <Route
                path="/detExploracionNavhs4Emp"
                component={DetalleExploracionNavhs4Emp}
              />
              <Route
                path="/detExploracionNavhs4Pais"
                component={DetalleExploracionNavhs4Pais}
              />
              <Route
                path="/detExploracionNavhs4Part"
                component={DetalleExploracionNavhs4Part}
              />

              <Route
                path="/detExploracionNavhs6"
                component={DetalleExploracionNavhs6}
              />
              <Route
                path="/detExploracionNavhs6Emp"
                component={DetalleExploracionNavhs6Emp}
              />
              <Route
                path="/detExploracionNavhs6Pais"
                component={DetalleExploracionNavhs6Pais}
              />
              <Route
                path="/detExploracionNavhs6Part"
                component={DetalleExploracionNavhs6Part}
              />

              <Route
                path="/ejCuadroU12meses"
                component={EjecutivoCuadroU12meses}
              />

              <Route
                path="/ejCuadroU12mesesVolumen"
                component={EjecutivoCuadroU12mesesVolumen}
              />
              <Route
                path="/ejCuadroPaisSector"
                component={EjecutivoCuadroPaisSector}
              />

              {/* Exportaciones - RANKING */}
              <Route
                path="/detRankingPartida"
                component={DetalleRankingPartida}
              />
              <Route
                path="/detRankingPartidaAgrupadoBloque"
                component={DetalleRankingPartidaAgrupadoBloque}
              />
              <Route
                path="/detRankingPartidaAgrupadoContinente"
                component={DetalleRankingPartidaAgrupadoContinente}
              />

              <Route
                path="/detRankingPartEmpPais"
                component={DetalleRankingPartidaPartEmpPais}
              />
              <Route path="/detRankingPais" component={DetalleRankingPais} />
              <Route
                path="/detRankingPaisAgrupadoContinente"
                component={DetalleRankingPaisAgrupadoContinente}
              />

              <Route
                path="/detRankingEmpresa"
                component={DetalleRankingEmpresa}
              />
              <Route
                path="/detRankingEmpresaEmp"
                component={DetalleRankingEmpresaEmp}
              />
              <Route
                path="/detRankingEmpresaEmpPaisPart"
                component={DetalleRankingEmpresaEmpPaisPart}
              />
              <Route
                path="/detRankingEmpresaEmpPaisPartDua"
                component={DetalleRankingEmpresaEmpPaisPartDua}
              />
              <Route
                path="/detRankingEmpresaAgrupadoBloque"
                component={DetalleRankingEmpresaAgrupadoBloque}
              />
              <Route
                path="/detRankingEmpresaAgrupadoContinente"
                component={DetalleRankingEmpresaAgrupadoContinente}
              />

              {/* Exportaciones - EVOLUCION */}
              <Route
                path="/detEvolucionEmpresa"
                component={DetalleEvolucionEmpresa}
              />
              <Route
                path="/detEvolucionEmpPart"
                component={DetalleEvolucionEmpPart}
              />
              <Route
                path="/detEvolucionEmpPartPais"
                component={DetalleEvolucionEmpPartPais}
              />
              <Route
                path="/detEvolucionEmpPartPaisDua"
                component={DetalleEvolucionEmpPartPaisDua}
              />
              <Route
                path="/detEvolucionEmpPais"
                component={DetalleEvolucionEmpPais}
              />
              <Route
                path="/detEvolucionEmpPaisPart"
                component={DetalleEvolucionEmpPaisPart}
              />
              <Route
                path="/detEvolucionEmpPaisPartDua"
                component={DetalleEvolucionEmpPaisPartDua}
              />
              <Route
                path="/detEvolucionSector"
                component={DetalleEvolucionSector}
              />
              <Route
                path="/detEvolucionMensualSector"
                component={DetalleEvolucionMensualSector}
              />
              <Route path="/detEvolucionPais" component={DetalleEvolucionPais} />
              <Route
                path="/detEvolucionPartida"
                component={DetalleEvolucionPartida}
              />
              <Route
                path="/detEvolucionDetPartida"
                component={DetalleEvolucionDetPartida}
              />
              <Route
                path="/detEvolucionMensualPartida"
                component={DetalleEvolucionMensualPartida}
              />

              {/* Exportaciones - NUEVAS */}
              <Route path="/detNuevasEmpresa" component={DetalleNuevasEmpresa} />
              <Route path="/detNuevasPais" component={DetalleNuevasPais} />
              <Route path="/detNuevasPartida" component={DetalleNuevasPartida} />

              {/* Modulo Administrador */}
              <Route
                path="/ModuloAdministrativo"
                component={ModuloAdministrador}
              />
              <Route
                path="/detUsuariosSolicitudPendiente"
                component={DetalleUsuariosSolicitudPendiente}
              />
              <Route
                path="/detUsuariosBloqueados"
                component={DetalleUsuariosBloqueados}
              />
              <Route
                path="/detGuardarCodigoHTML"
                component={DetalleGuardarCodigoHTML}
              />

              {/* Modulo IMPORTACIONES */}
              <Route path="/ejecImpBalanza" component={EjecutivoImpBalanza} />
              <Route
                path="/impExploracionPaisInformacion"
                component={ImportacionPaisInformacion}
              />
              <Route path="/detImpRankingEmp" component={DetalleImpRankingEmp} />
              <Route
                path="/detImpRankingEmpAgrupadoBloque"
                component={DetalleImpRankingEmpAgrupadoBloque}
              />
              <Route
                path="/detImpRankingEmpAgrupadoContinente"
                component={DetalleImpRankingEmpAgrupadoContinente}
              />

              <Route
                path="/detImpRankingPais"
                component={DetalleImpRankingPais}
              />
              <Route
                path="/detImpRankingPaisAgrupadoContinente"
                component={DetalleImpRankingPaisAgrupadoContinente}
              />

              <Route
                path="/detImpRankingPart"
                component={DetalleImpRankingPart}
              />
              <Route
                path="/detImpRankingPartAgrupadoBloque"
                component={DetalleImpRankingPartAgrupadoBloque}
              />
              <Route
                path="/detImpRankingPartAgrupadoContinente"
                component={DetalleImpRankingPartAgrupadoContinente}
              />

              {/* Importaciones - EVOLUCION */}
              <Route
                path="/detImpEvolucionEmp"
                component={DetalleImpEvolucionEmpresa}
              />
              <Route
                path="/detImpEvolucionPais"
                component={DetalleImpEvolucionPais}
              />
              <Route
                path="/detImpEvolucionPart"
                component={DetalleImpEvolucionPartida}
              />
              <Route
                path="/detImpEvolucionPartDPA"
                component={DetalleImpEvolucionDetPartida}
              />



              {/* Faltantes del Merge */}
              <Route
                path="/detEvoSectRankPart"
                component={DetalleEvoSectRankPart}
              />
              <Route
                path="/detEvoSectRankPartExploPartEmpPais"
                component={DetalleEvoSectRankPartExploPartEmpPais}
              />
              <Route
                path="/detEvoSectRankPartExploPartEmpPaisDua"
                component={DetalleEvoSectRankPartExploPartEmpPaisDua}
              />
              <Route
                path="/detRankPartAgrBloExploPartPaisEmpDua"
                component={DetalleRankPartAgrBloExploPartPaisEmpDua}
              />
              <Route
                path="/detRankEmpAgrBloExploEmpPaisPart"
                component={DetalleRankEmpAgrBloExploEmpPaisPart}
              />
              <Route
                path="/detRankEmpAgrBloExploEmpPaisPartDua"
                component={DetalleRankEmpAgrBloExploEmpPaisPartDua}
              />
              <Route
                path="/detRankPartAgrContExploPartPaisEmpDua"
                component={DetalleRankPartAgrContExploPartPaisEmpDua}
              />
              <Route
                path="/detRankEmpAgrContExploEmpPaisPart"
                component={DetalleRankEmpAgrContExploEmpPaisPart}
              />
              <Route
                path="/detRankEmpAgrContExploEmpPaisPartDua"
                component={DetalleRankEmpAgrContExploEmpPaisPartDua}
              />
              <Route
                path="/detRankingPaisExploPaisEmpPart"
                component={DetalleRankingPaisExploPaisEmpPart}
              />
              <Route path="/ImportacionesEmpresa" component={GrupoEmpresaImportaciones} />
              <Route path="/ImportacionesPais" component={GrupoPaisesImportaciones} />
              <Route path="/ImportacionesPartida" component={GrupoPartidaImportaciones} />
              <Route path="/empresasExportadoras" component={EmpresasExportadoras} />
              <Route path="/paises" component={GrupoPaises} />
              <Route path="/partida" component={GrupoPartida} />

              <Route
                path="/perfilDatos"
                component={PerfilDatosExt}
              />
              <Route
                path="/perfilCambiarPassword"
                component={PerfilCambioPassword}
              />
              <Route path="/mantenimiento-licencias" component={ModuloLicencia} />
              <Route path="/mantenimiento-fuente-de-informacion" component={ModuloBaseDatos} />
              {/* <Route path="/reporte-ficha-mercado-region" component={ReporteFicha} /> */}
              <Route path="/reporte-ficha-region"  exact render={(props) => <ReporteFicha {...props} tab="region" />} />
              <Route path="/reporte-ficha-mercado" exact render={(props) => <ReporteFicha {...props} tab="mercado" />} />

              <Route path="/mantenimiento-categoria-inteligencia" component={ModuloCategoriaInteligencia} />
              <Route path="/mantenimiento-inteligencia" component={ModuloInteligencia} />
            </Switch>
          </BrowserRouter>
        </React.Fragment>
      </DataProvider>
    );
  }
}

export default App;
