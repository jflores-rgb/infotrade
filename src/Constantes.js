import { numberSymbols } from "@telerik/kendo-intl";
import ReactHtmlParser from 'react-html-parser'

const baseApi = process.env.REACT_APP_BASE_API;
const protocolUrl = process.env.REACT_APP_PROTOCOL_URL;

export const API_URL = `${protocolUrl}://${baseApi}/api/`;

export const CODIGO_PASE = process.env.REACT_APP_CODIGO_PASE || "INFOTRADE_18122020_01";

// DESARROLLO LOCAL
// export const API_URL = "http://localhost:5000/api/";

// PUBLICACION IIS PC PROMPERU
//export const API_URL = "http://192.168.15.26/INFOTRADE-APIS/api/";

// PUBLICACION IIS LOCAL - LAPTOP
// export const API_URL = "http://localhost:8080/api/";

export const MOSTRAR_REGISTROS_DEF = "10";
export const GOOGLE_ANALYTICS_CODE = "UA-8757140-5";
// export const MOSTRAR_REGISTROS_DEFiii = "10";

// export const filteredSuggestions = suggestions.filter(
//     suggestion =>
//       suggestion.toLowerCase().indexOf(userInput.toLowerCase()) > -1
//   );

//  export const swUrl = `${process.env.PUBLIC_URL}/service-worker.js`;
//  export const request = Axios.get(...)
//  .then(response => {console.log(‘done!’); this.response = response});

export const PORTAL_URL = "https://infotrade.promperu.gob.pe";

export const MOSTRAR_REGISTROS = [
  { VALOR: "10", TEXTO: "10" },
  { VALOR: "50", TEXTO: "50" },
  { VALOR: "100", TEXTO: "100" },
  { VALOR: "200", TEXTO: "200" },
  { VALOR: "500", TEXTO: "500" },
  { VALOR: "700", TEXTO: "700" },
  { VALOR: Number.MAX_SAFE_INTEGER, TEXTO: "Todos" },
];

export const NRO_REGISTROS = [
  { VALOR: "50", TEXTO: "50" },
  { VALOR: "100", TEXTO: "100" },
  { VALOR: "150", TEXTO: "150" },
  { VALOR: "200", TEXTO: "200" },
  { VALOR: "250", TEXTO: "250" },
  { VALOR: "300", TEXTO: "300" },
  { VALOR: "350", TEXTO: "350" },
  { VALOR: "400", TEXTO: "400" },
  { VALOR: "450", TEXTO: "450" },
  { VALOR: "500", TEXTO: "500" },
  { VALOR: "550", TEXTO: "550" },
  { VALOR: "600", TEXTO: "600" },
  { VALOR: "650", TEXTO: "650" },
  { VALOR: "700", TEXTO: "700" },
];

export const PERIODO = [
  { VALOR: "00", TEXTO: "Todo el año" },
  { VALOR: "01", TEXTO: "Enero" },
  { VALOR: "02", TEXTO: "Febrero" },
  { VALOR: "03", TEXTO: "Marzo" },
  { VALOR: "04", TEXTO: "Abril" },
  { VALOR: "05", TEXTO: "Mayo" },
  { VALOR: "06", TEXTO: "Junio" },
  { VALOR: "07", TEXTO: "Julio" },
  { VALOR: "08", TEXTO: "Agosto" },
  { VALOR: "09", TEXTO: "Setiembre" },
  { VALOR: "10", TEXTO: "Octubre" },
  { VALOR: "11", TEXTO: "Noviembre" },
  { VALOR: "12", TEXTO: "Diciembre" },
];

export const MESES = [
  { INDICE: "1", VALOR: "01", TEXTO: "Enero" },
  { INDICE: "2", VALOR: "02", TEXTO: "Febrero" },
  { INDICE: "3", VALOR: "03", TEXTO: "Marzo" },
  { INDICE: "4", VALOR: "04", TEXTO: "Abril" },
  { INDICE: "5", VALOR: "05", TEXTO: "Mayo" },
  { INDICE: "6", VALOR: "06", TEXTO: "Junio" },
  { INDICE: "7", VALOR: "07", TEXTO: "Julio" },
  { INDICE: "8", VALOR: "08", TEXTO: "Agosto" },
  { INDICE: "9", VALOR: "09", TEXTO: "Setiembre" },
  { INDICE: "10", VALOR: "10", TEXTO: "Octubre" },
  { INDICE: "11", VALOR: "11", TEXTO: "Noviembre" },
  { INDICE: "12", VALOR: "12", TEXTO: "Diciembre" },
];

export const CONDICIONES = [
  { VALOR: "OR", TEXTO: "OR" },
  { VALOR: "AND", TEXTO: "AND" },
];

export const LINK_REGRESAR = "Volver >>>";
export const CANTIDAD_REGITROS_X_PAGINA = 50;
export const CANTIDAD_MAXIMO_ITEMS_TOOLBAR_PAGINACION = 5;
export const CONFIGURACION_UBIGEO_DEPARTAMENTO_DEFECTO = "15";
export const CONFIGURACION_UBIGEO_PROVINCIA_DEFECTO = "1501";
export const CONFIGURACION_UBIGEO_DISTRITO_DEFECTO = "150101";
export const CONFIGURACION_UBIGEO_SIN_UBIGEO_DEPARTAMENTO = "99";
export const CONFIGURACION_UBIGEO_SIN_UBIGEO_PROVINCIA = "9999";
export const CONFIGURACION_UBIGEO_SIN_UBIGEO_DISTRITO = "999999";
export const CONFIGURACION_PAIS_DEFECTO = "PE";
export const CONFIGURACION_ORGANIZACION_DEFECTO_USUARIOS_INTERNOS = "COMISION DE PROMOCION DEL PERU PARA LA EXPORTACIÓN Y EL TURISMO - PROMPERÚ";
export const CONFIGURACION_TIPO_ORGANIZACION_DEFECTO_USUARIOS_INTERNOS = "PÚBLICA";
export const SEPARADOR = "|";

export const NP1ESTILOS = { fontSize: "14px", padding: "5px" };
export const NM2ESTILOS = { color: "#878787", fontFamily: '"DDinExpBold", Helvetica, Arial, sans-serif', fontSize: '2rem' };
export const FT1ESTILOS = { fontSize: "18px", fontWeight: "bold" };
export const NADM1ESTILOS = {
  color: "#d80212",
  fontSize: "14px",
  fontWeight: "bold",
};
export const NBTN1ESTILOS = {
  borderRadius: 8,
  fontWeight: "bold",
  color: "white",
  borderColor: "#d80212",
  width: "150px",
  height: "38px",
  border: "2px solid #d80212",
  backgroundColor: "#d80212",
};
export const NBTN2ESTILOS = {
  borderRadius: 8,
  fontWeight: "bold",
  color: "white",
  borderColor: "#d80212",
  width: "190px",
  height: "38px",
  border: "2px solid #d80212",
  backgroundColor: "#d80212",
};

export const sFECHA = new Date(); //new Date("2020/01/30");
export const sPrimerDia = new Date(sFECHA.getFullYear(), sFECHA.getMonth(), 1);
export const sUltimoDia = new Date(
  sFECHA.getFullYear(),
  sFECHA.getMonth() + 1,
  0
);

export const LDAP_API = "https://api-ad.promperu.gob.pe/api/validausuario";
export const LDAP_USER = "seguridad.user";
export const LDAP_PASS = "P@ssd00rd_2020";

export function FN_DEVOLVER_PAIS_LETRAS(pDATA_PAIS, pCODIGO) {
  const row = pDATA_PAIS.filter(x => x.VALOR == pCODIGO);

  if (row.length == 0) return "";

  return row[0].TEXTO;
}

export function FN_DEVOLVER_REGION_LETRAS(pDATA_REGION, pCODIGO) {
  const row = pDATA_REGION.filter(x => x.VALOR == pCODIGO);

  if (row.length == 0) return "";
  return row[0].TEXTO;
}

export function FN_BACK_HISTORY() {
  window.history.back();
}

export function FN_UPDATE_OBJ_PARAM(pDATA_URL, INDEX, VALUE) {
  var vValores = pDATA_URL.split(SEPARADOR);
  vValores[INDEX] = VALUE;
  return vValores.join(SEPARADOR);
}

export function FN_DEVOLVER_PATH_PARAM(pDATA_PATH, URL, INDEX, DIRECCION) {

  pDATA_PATH = pDATA_PATH == undefined ? "" : pDATA_PATH;

  var vValores = pDATA_PATH.split("-");
  var nv = [];
  if (DIRECCION == dataURL.DIRECCION_SIGUIENTE) {
    vValores.push(URL);
    return vValores.join("-");
  } else {
    for (var i = 0; i <= INDEX; i++) {

      nv.push(vValores[i]);

    }
    return nv.join("-");
  }

  // var existe = vValores.find(x => x == URL);
  // if (existe == undefined) {
  //   vValores.push(URL);
  //   return vValores.join("-");
  // } else {
  //   for (var i = 0; i < vValores.length - 1; i++) {
  //     if (vValores[i] == URL) {
  //       nv.push(vValores[i]);
  //       break;
  //     } else
  //       nv.push(vValores[i]);
  //   }
  //   return nv.join("-");
  // }
}

export function FN_DEVOLVER_PATH_URL(pDATA_PATH, INDEX) {

  if (pDATA_PATH == undefined) return "";
  var vValores = pDATA_PATH.split("-");
  return (vValores[INDEX]);


}

export function FN_DEVOLVER_OBJ_PARAM(pDATA_URL) {

  var vValores = pDATA_URL.split(SEPARADOR);

  let data = {
    pSector: vValores[dataURL.iSector],
    pMes: vValores[dataURL.iMes],
    pAnio: vValores[dataURL.iAnio],
    pSectorDescripcion: vValores[dataURL.iSectorDescripcion],
    pProcesoFiltro: vValores[dataURL.iProcesoFiltro],
    pAnioInicioFiltro: vValores[dataURL.iAnioInicioFiltro],
    pMesInicioFiltro: vValores[dataURL.iMesInicioFiltro],
    pAnioFinFiltro: vValores[dataURL.iAnioFinFiltro],
    pMesFinFiltro: vValores[dataURL.iMesFinFiltro],
    pPaisFiltro: vValores[dataURL.iPaisFiltro],
    pRegionFiltro: vValores[dataURL.iRegionFiltro],
    pPartidaFiltro: vValores[dataURL.iPartidaFiltro],
    pPartidaDescripcionFiltro: vValores[dataURL.iPartidaDescripcionFiltro],
    pRucFiltro: vValores[dataURL.iRucFiltro],
    pRucDescripcionFiltro: vValores[dataURL.iRucDescripcionFiltro],
    pPaisDescripcionFiltro: vValores[dataURL.iPaisDescripcionFiltro],
    pRegionDescripcionFiltro: vValores[dataURL.iRegionDescripcionFiltro],
    pOpcionFiltro: vValores[dataURL.iOpcionFiltro],
    pPeriodoMes: vValores[dataURL.iPeriodoMes],
    pUbigeo: vValores[dataURL.iUbigeo],
    pUbigeoDescripcion: vValores[dataURL.iUbigeoDescripcion],
    pOpcionFiltroData: vValores[dataURL.iOpcionFiltroData],
    pPageOrigin: vValores[dataURL.iPageOrigin],
    pPageNivel: vValores[dataURL.iPageNivel],
    pPagePath: vValores[dataURL.iPagePath],
    pPageDireccion: vValores[dataURL.iPageDireccion],

    pGrupo: vValores[dataURL.iGrupo],
    pGrupoDescripcion: vValores[dataURL.iGrupoDescripcion],
    pSectorPromperu: vValores[dataURL.iSectorPromperu],
    pSectorPromperuDescripcion: vValores[dataURL.iSectorPromperuDescripcion],
    pBloque: vValores[dataURL.iBloque],
    pBloqueDescripcion: vValores[dataURL.iBloqueDescripcion],
    pFob: vValores[dataURL.iFob],
    pContinente: vValores[dataURL.iContinente],
    pContinenteDescripcion: vValores[dataURL.iContinenteDescripcion],
    pOpcionCodigo: vValores[dataURL.iOpcionCodigo],
    pFlagPartida: vValores[dataURL.iFlagPartida],
    pFlagEmpresa: vValores[dataURL.iFlagEmpresa],
    pTipoPartida: vValores[dataURL.iTipoPartida],
    pTipoPartidaDescripcion: vValores[dataURL.iTipoPartidaDescripcion],
    pCapitulo: vValores[dataURL.iCapitulo],
    pCapituloDescripcion: vValores[dataURL.iCapituloDescripcion],
    pSubCapitulo: vValores[dataURL.iSubCapitulo],
    pSubCapituloDescripcion: vValores[dataURL.iSubCapituloDescripcion],
    pDepartamentoFiscal: vValores[dataURL.iDepartamentoFiscal],
    pDepartamentoFiscalDescripcion: vValores[dataURL.iDepartamentoFiscalDescripcion],
    pTamanioEmpresa: vValores[dataURL.iTamanioEmpresa],
    pTamanioEmpresaDescripcion: vValores[dataURL.iTamanioEmpresaDescripcion],
    pFiscal: vValores[dataURL.iFiscal],
  }
  return data;
}
export const dataDEFAULT = {
  MES_INICIO: "01",
  MES_FIN: "12",
  ANIO_DEFAULT: String(sFECHA.getFullYear() - 1)
}
export const dataURL = {
  DIRECCION_SIGUIENTE: "A",
  DIRECCION_VOLVER: "V",
  iSector: 0,
  iMes: 1,
  iAnio: 2,
  iSectorDescripcion: 3,
  iProcesoFiltro: 4,
  iAnioInicioFiltro: 5,
  iMesInicioFiltro: 6,
  iAnioFinFiltro: 7,
  iMesFinFiltro: 8,
  iPaisFiltro: 9,
  iRegionFiltro: 10,
  iPartidaFiltro: 11,
  iPartidaDescripcionFiltro: 12,
  iRucFiltro: 13,
  iRucDescripcionFiltro: 14,
  iPaisDescripcionFiltro: 15,
  iRegionDescripcionFiltro: 16,
  iOpcionFiltro: 17,
  iPeriodoMes: 18,
  iUbigeo: 19,
  iUbigeoDescripcion: 20,
  iOpcionFiltroData: 21,
  iPageOrigin: 22,
  iPageNivel: 23,
  iPagePath: 24,
  iPageDireccion: 25,

  iGrupo: 26,
  iGrupoDescripcion: 27,
  iSectorPromperu: 28,
  iSectorPromperuDescripcion: 29,
  iBloque: 30,
  iBloqueDescripcion: 31,
  iFob: 32,
  iContinente: 33,
  iContinenteDescripcion: 35,
  iOpcionCodigo: 36,
  iFlagPartida: 37,
  iFlagEmpresa: 38,
  iTipoPartida: 39,
  iTipoPartidaDescripcion: 40,
  iCapitulo: 41,
  iCapituloDescripcion: 42,
  iSubCapitulo: 43,
  iSubCapituloDescripcion: 44,
  iDepartamentoFiscal: 45,
  iDepartamentoFiscalDescripcion: 46,
  iTamanioEmpresa: 47,
  iTamanioEmpresaDescripcion: 48,
  iFiscal: 48
}

export function FN_DEVOLVER_MES_LETRAS(pMES_NUMERO_2_DIGITOS) {
  var vReturn = "";
  switch (pMES_NUMERO_2_DIGITOS) {
    case "01":
      vReturn = "Enero";
      break;
    case "02":
      vReturn = "Febrero";
      break;
    case "03":
      vReturn = "Marzo";
      break;
    case "04":
      vReturn = "Abril";
      break;
    case "05":
      vReturn = "Mayo";
      break;
    case "06":
      vReturn = "Junio";
      break;
    case "07":
      vReturn = "Julio";
      break;
    case "08":
      vReturn = "Agosto";
      break;
    case "09":
      vReturn = "Setiembre";
      break;
    case "10":
      vReturn = "Octubre";
      break;
    case "11":
      vReturn = "Noviembre";
      break;
    case "12":
      vReturn = "Diciembre";
      break;
  }
  return vReturn;
}

export function FN_DEVOLVER_MES_LETRAS_MAYUSCULA(pMES_NUMERO_2_DIGITOS) {
  var vReturn = "";
  switch (pMES_NUMERO_2_DIGITOS) {
    case "01":
      vReturn = "ENERO";
      break;
    case "02":
      vReturn = "FEBRERO";
      break;
    case "03":
      vReturn = "MARZO";
      break;
    case "04":
      vReturn = "ABRIL";
      break;
    case "05":
      vReturn = "MAYO";
      break;
    case "06":
      vReturn = "JUNIO";
      break;
    case "07":
      vReturn = "JULIO";
      break;
    case "08":
      vReturn = "AGOSTO";
      break;
    case "09":
      vReturn = "SEPTIEMBRE";
      break;
    case "10":
      vReturn = "OCTUBRE";
      break;
    case "11":
      vReturn = "NOVIEMBRE";
      break;
    case "12":
      vReturn = "DICIEMBRE";
      break;
  }
  return vReturn;
}

export function FN_DEVOLVER_HTML_ENCODE(texto) {
  var buf = [];

  for (var i = texto.length - 1; i >= 0; i--) {
    buf.unshift(["M", texto[i].charCodeAt(), ";"].join(""));
  }

  return buf.join("");
}

export function FN_DEVOLVER_PATH_FILTRO(label, data) {

  if (data == undefined)
    return "";
  else if (data == '')
    return "";
  else
    return `${label}: ${data}`

}


export function FN_DEVOLVER_HTML_DECODE(texto) {
  return texto.replace(/M(\d+);/g, function (match, dec) {
    return String.fromCharCode(dec);
  });
}

export function FN_LETRA_CAPITAL(pCadena) {
  if (typeof pCadena !== "string") return "";
  pCadena = pCadena.toLowerCase();
  return pCadena.charAt(0).toUpperCase() + pCadena.slice(1);
}

export function FN_FORMATEAR_NUMERO(pNumero, pCantidadDecimales, pEsVAR) {
  var pPuntoDecimal = ".";
  var pSeparadorMiles = ",";
  // Valores pEsVAR = S(SI)   N(NO)
  var n = !isFinite(+pNumero) ? 0 : +pNumero,
    prec = !isFinite(+pCantidadDecimales) ? 0 : Math.abs(pCantidadDecimales),
    sep = typeof pSeparadorMiles === "undefined" ? "," : pSeparadorMiles,
    dec = typeof pPuntoDecimal === "undefined" ? "." : pPuntoDecimal,
    toFixedFix = function (n, prec) {
      // Fix for IE parseFloat(0.55).toFixed(0) = 0;
      var k = Math.pow(10, prec);
      return Math.round(n * k) / k;
    },
    s = (prec ? toFixedFix(n, prec) : Math.round(n)).toString().split(".");

  if (n == 9999.99 && pEsVAR == "S") {
    return "----";
  }

  if (s[0].length > 3) {
    s[0] = s[0].replace(/\B(?=(?:\d{3})+(?!\d))/g, sep);
  }
  if ((s[1] || "").length < prec) {
    s[1] = s[1] || "";
    s[1] += new Array(prec - s[1].length + 1).join("0");
  }
  return s.join(dec);
}

export function FN_FORMATEAR_FECHA_DESDE_NUMERO(pFecha) {
  return (
    pFecha.toString().substr(6, 2) +
    "/" +
    pFecha.toString().substr(4, 2) +
    "/" +
    pFecha.toString().substr(0, 4)
  );
}

export function FN_MES_DESDE_FECHA_6DIGITOS_NUMERO(pFecha) {
  return pFecha.toString().substr(4, 2);
}

export function FN_VALIDAR_EMAIL(pEmail) {
  pEmail = pEmail.toLowerCase();
  var patron =
    /^[-a-z0-9~!$%^&*_=+}{\'?]+(\.[-a-z0-9~!$%^&*_=+}{\'?]+)*@([a-z0-9_][-a-z0-9_]*(\.[-a-z0-9_]+)*\.(aero|arpa|biz|com|coop|edu|gov|info|int|mil|museum|name|net|org|pro|travel|mobi|[a-z][a-z])|([0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}))(:[0-9]{1,5})?$/;
  var vFoco = patron.test(pEmail);
  return vFoco;
}

export function FN_VALIDAR_CONTRASENIA_SEGURA(pContrasenia) {

  var patron =
    /(?=^.{8,}$)((?=.*\d)|(?=.*\W+))(?![.\n])(?=.*[A-Z])(?=.*[a-z]).*$/;
  var vFoco = patron.test(pContrasenia);
  return vFoco;
}

export function FN_VALIDAR_SOLO_LETRAS_CON_ESPACIO(value) {

  let newRole = " \ ";
  let texto = ((value + '')
    .replace(/[^aA-zZáéíóúÁÉÍÓÚñÑ /s]/i, '')
    .replace("/", "")
    .replace("_", "")
    .replace("", "")
    .replace("`", "")
    .replace("]", "")
    .replace("[", "")
    .replace("\\", "")
    .replace("^", "")
    .replace(/  +/g, " "));
  value = texto.charAt(0) == ' ' ? texto.replace(/ +/g, "") : texto;
  return value;
}

export function FN_SOLO_NUMEROS(e) {
  var key = window.Event ? e.which : e.keyCode;
  if (key > 31 && (key < 48 || key > 57)) {
    e.preventDefault();
  }
  return true;
}

export function FN_ES_NUMERO(keyCode) {
  let flagNumer = false;
  if (keyCode < 45 || keyCode > 57)
    flagNumer = true;
  return flagNumer;
}

export function FN_GENERA_TOKEN(username, name, authenticationtype, rol, codigo) {
  localStorage.setItem(
    "user",
    JSON.stringify({
      username: username,
      name: name,
      authenticationtype: authenticationtype,
      id: 1,
      rol: rol,
      codigoUsuario: codigo
    })
  );
}

export function FN_RECUPERA_TOKEN() {
  return JSON.parse(localStorage.getItem("user"));
}

export function FN_BORRAR_TOKEN() {
  localStorage.removeItem("user");
}

export function FN_GENERA_AUDITORIA(
  USUARIO,
  CODIGO_OPCION,
  CODIGO_PAGINA,
  CODIGO_SUBPAGINA
) {
  localStorage.setItem(
    "AUDITORIA",
    JSON.stringify({
      USUARIO: USUARIO,
      CODIGO_OPCION: CODIGO_OPCION,
      CODIGO_PAGINA: CODIGO_PAGINA,
      CODIGO_SUBPAGINA: CODIGO_SUBPAGINA,
    })
  );
}

export function FN_RECUPERA_AUDITORIA() {
  return JSON.parse(localStorage.getItem("AUDITORIA"));
}

export function FN_BORRAR_AUDITORIA(vParametro) {
  if (vParametro == "S") localStorage.removeItem("AUDITORIA");
}

export function FN_GENERA_DATOS_MONTOS_GRAFICOS_ESTADISTICOS(
  EXPORTACIONES2020,
  EXPORTACIONES2019,
  IMPORTACIONES2020,
  IMPORTACIONES2019,
  SECTORES2019,
  SECTORES2018,
  SECTORES2017,
  SECTORES2016,
  SECTORES2015
) {
  localStorage.setItem(
    "DATOS_MONTOS_GRAFICOS_ESTADISTICOS",
    JSON.stringify({
      EXPORTACIONES2020: EXPORTACIONES2020,
      EXPORTACIONES2019: EXPORTACIONES2019,
      IMPORTACIONES2020: IMPORTACIONES2020,
      IMPORTACIONES2019: IMPORTACIONES2019,
      SECTORES2019: SECTORES2019,
      SECTORES2018: SECTORES2018,
      SECTORES2017: SECTORES2017,
      SECTORES2016: SECTORES2016,
      SECTORES2015: SECTORES2015,
    })
  );
}

export function FN_SET_DATOS_DATOS_MONTOS_GRAFICOS_ESTADISTICOS_EXPORTACIONES2020() {
  if (
    localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS") === null ||
    localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS") === undefined
  )
    return "";
  else
    return JSON.parse(
      localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS")
    ).EXPORTACIONES2020;
}

export function FN_SET_DATOS_DATOS_MONTOS_GRAFICOS_ESTADISTICOS_EXPORTACIONES2019() {
  if (
    localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS") === null ||
    localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS") === undefined
  )
    return "";
  else
    return JSON.parse(
      localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS")
    ).EXPORTACIONES2019;
}

export function FN_SET_DATOS_DATOS_MONTOS_GRAFICOS_ESTADISTICOS_IMPORTACIONES2020() {
  if (
    localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS") === null ||
    localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS") === undefined
  )
    return "";
  else
    return JSON.parse(
      localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS")
    ).IMPORTACIONES2020;
}

export function FN_SET_DATOS_DATOS_MONTOS_GRAFICOS_ESTADISTICOS_IMPORTACIONES2019() {
  if (
    localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS") === null ||
    localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS") === undefined
  )
    return "";
  else
    return JSON.parse(
      localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS")
    ).IMPORTACIONES2019;
}

export function FN_SET_DATOS_DATOS_MONTOS_GRAFICOS_ESTADISTICOS_SECTORES2019() {
  if (
    localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS") === null ||
    localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS") === undefined
  )
    return "";
  else
    return JSON.parse(
      localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS")
    ).SECTORES2019;
}

export function FN_SET_DATOS_DATOS_MONTOS_GRAFICOS_ESTADISTICOS_SECTORES2018() {
  if (
    localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS") === null ||
    localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS") === undefined
  )
    return "";
  else
    return JSON.parse(
      localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS")
    ).SECTORES2018;
}

export function FN_SET_DATOS_DATOS_MONTOS_GRAFICOS_ESTADISTICOS_SECTORES2017() {
  if (
    localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS") === null ||
    localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS") === undefined
  )
    return "";
  else
    return JSON.parse(
      localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS")
    ).SECTORES2017;
}

export function FN_SET_DATOS_DATOS_MONTOS_GRAFICOS_ESTADISTICOS_SECTORES2016() {
  if (
    localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS") === null ||
    localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS") === undefined
  )
    return "";
  else
    return JSON.parse(
      localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS")
    ).SECTORES2016;
}

export function FN_SET_DATOS_DATOS_MONTOS_GRAFICOS_ESTADISTICOS_SECTORES2015() {
  if (
    localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS") === null ||
    localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS") === undefined
  )
    return "";
  else
    return JSON.parse(
      localStorage.getItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS")
    ).SECTORES2015;
}

// export const EXPORTACIONES_2020 = [3.700,3.394,2.595,1.611];
// export const EXPORTACIONES_2019 = [3.822,3.449,3.669,3.699,3.583,3.963,4.030,3.710,3.775,4.019,3.846,4.587];
// export const IMPORTACIONES_2020 = [3.521,2.918,2.518,2.290];
// export const IMPORTACIONES_2019 = [3.419,3.161,3.198,3.408,3.469,3.118,3.442,3.529,3.291,3.638,3.174,3.328];

export const EXPORTACIONES_2020 =
  FN_SET_DATOS_DATOS_MONTOS_GRAFICOS_ESTADISTICOS_EXPORTACIONES2020();
export const EXPORTACIONES_2019 =
  FN_SET_DATOS_DATOS_MONTOS_GRAFICOS_ESTADISTICOS_EXPORTACIONES2019();
export const IMPORTACIONES_2020 =
  FN_SET_DATOS_DATOS_MONTOS_GRAFICOS_ESTADISTICOS_IMPORTACIONES2020();
export const IMPORTACIONES_2019 =
  FN_SET_DATOS_DATOS_MONTOS_GRAFICOS_ESTADISTICOS_IMPORTACIONES2019();
export const SECTORES_2019 =
  FN_SET_DATOS_DATOS_MONTOS_GRAFICOS_ESTADISTICOS_SECTORES2019();
export const SECTORES_2018 =
  FN_SET_DATOS_DATOS_MONTOS_GRAFICOS_ESTADISTICOS_SECTORES2018();
export const SECTORES_2017 =
  FN_SET_DATOS_DATOS_MONTOS_GRAFICOS_ESTADISTICOS_SECTORES2017();
export const SECTORES_2016 =
  FN_SET_DATOS_DATOS_MONTOS_GRAFICOS_ESTADISTICOS_SECTORES2016();
export const SECTORES_2015 =
  FN_SET_DATOS_DATOS_MONTOS_GRAFICOS_ESTADISTICOS_SECTORES2015();

export function FNG_CONTS_SESSION(vParametro01, vParametro02, vParametro03) {
  localStorage.setItem(
    "ConstantesSession",
    JSON.stringify({
      vParametro01: vParametro01,
      vParametro02: vParametro02,
      vParametro03: vParametro03,
    })
  );

  document.getElementById("footer-cookies").style.display = "none";
}

export function FNR_CONTS_SESSION() {
  return JSON.parse(localStorage.getItem("ConstantesSession"));
}

export function FNB_CONTS_SESSION() {
  localStorage.removeItem("ConstantesSession");
}

export function FN_BORRAR_DATOS_MONTOS_GRAFICOS_ESTADISTICOS(vParametro) {
  if (vParametro == "S")
    localStorage.removeItem("DATOS_MONTOS_GRAFICOS_ESTADISTICOS");
}

export function FN_GENERA_MENSAJES(SIN_DATA) {
  localStorage.setItem(
    "DATOS_MENSAJES",
    JSON.stringify({
      SIN_DATA: SIN_DATA
    })
  );
}

export function FN_SET_MENSAJE_SIN_DATA() {
  if (
    localStorage.getItem("DATOS_MENSAJES") === null ||
    localStorage.getItem("DATOS_MENSAJES") === undefined
  )
    return "00";
  else return JSON.parse(localStorage.getItem("DATOS_MENSAJES")).SIN_DATA;
}


export function FN_GENERA_DATOS_FECH_ACT(
  FECHA_ACT,
  FECHA_ACT_M30D,
  FECHA_ACT_M30D_ULTIMO_DIA,
  DIA,
  ANIO,
  MES_CONSULTA,
  MES_CONSULTA_VALIDAR,
  vMES_CONSULTA_VALIDAR_IMP,
  MENSAJE_ACTUALIZACION_01,
  MENSAJE_ACTUALIZACION_02,
  MENSAJE_ACTUALIZACION_03,
  MENSAJE_ACTUALIZACION_04,
  MENSAJE_PROCESO_EXPO,
  MENSAJE_PROCESO_IMPO
) {
  localStorage.setItem(
    "DATOS_FECHA_ACTUALIZADA",
    JSON.stringify({
      FECHA_ACT: FECHA_ACT,
      FECHA_ACT_M30D: FECHA_ACT_M30D,
      FECHA_ACT_M30D_ULTIMO_DIA: FECHA_ACT_M30D_ULTIMO_DIA,
      DIA: DIA,
      ANIO: ANIO,
      MES_CONSULTA: MES_CONSULTA,
      MES_CONSULTA_VALIDAR: MES_CONSULTA_VALIDAR,
      vMES_CONSULTA_VALIDAR_IMP: vMES_CONSULTA_VALIDAR_IMP,
      MENSAJE_ACTUALIZACION_01: MENSAJE_ACTUALIZACION_01,
      MENSAJE_ACTUALIZACION_02: MENSAJE_ACTUALIZACION_02,
      MENSAJE_ACTUALIZACION_03: MENSAJE_ACTUALIZACION_03,
      MENSAJE_ACTUALIZACION_04: MENSAJE_ACTUALIZACION_04,
      MENSAJE_PROCESO_EXPO: MENSAJE_PROCESO_EXPO == undefined ? "" : MENSAJE_PROCESO_EXPO,
      MENSAJE_PROCESO_IMPO: MENSAJE_PROCESO_IMPO == undefined ? "" : MENSAJE_PROCESO_IMPO,
    })
  );
}

export function FN_RECUPERA_DATOS_FECH_ACT() {
  return JSON.parse(localStorage.getItem("DATOS_FECHA_ACTUALIZADA"));
}

export function FN_SET_DATOS_FECHACT_DIA() {
  if (
    localStorage.getItem("DATOS_FECHA_ACTUALIZADA") === null ||
    localStorage.getItem("DATOS_FECHA_ACTUALIZADA") === undefined
  )
    return "00";
  else return JSON.parse(localStorage.getItem("DATOS_FECHA_ACTUALIZADA")).DIA;
}

export function FN_SET_DATOS_FECHACT_ANIO() {
  if (
    localStorage.getItem("DATOS_FECHA_ACTUALIZADA") === null ||
    localStorage.getItem("DATOS_FECHA_ACTUALIZADA") === undefined
  )
    return "0000";
  else return JSON.parse(localStorage.getItem("DATOS_FECHA_ACTUALIZADA")).ANIO;
}

export function FN_SET_DATOS_FECHACT_MES() {
  if (
    localStorage.getItem("DATOS_FECHA_ACTUALIZADA") === null ||
    localStorage.getItem("DATOS_FECHA_ACTUALIZADA") === undefined
  )
    return "00";
  else
    return JSON.parse(localStorage.getItem("DATOS_FECHA_ACTUALIZADA"))
      .MES_CONSULTA;
}

export function FN_SET_DATOS_FECHACT_MES_F() {
  if (
    localStorage.getItem("DATOS_FECHA_ACTUALIZADA") === null ||
    localStorage.getItem("DATOS_FECHA_ACTUALIZADA") === undefined
  )
    return "00";
  else
    return JSON.parse(localStorage.getItem("DATOS_FECHA_ACTUALIZADA"))
      .MES_CONSULTA_VALIDAR;
}

export function FN_SET_DATOS_FECHACT_MES_IMP_F() {
  if (
    localStorage.getItem("DATOS_FECHA_ACTUALIZADA") === null ||
    localStorage.getItem("DATOS_FECHA_ACTUALIZADA") === undefined
  )
    return "00";
  else
    return JSON.parse(localStorage.getItem("DATOS_FECHA_ACTUALIZADA"))
      .vMES_CONSULTA_VALIDAR_IMP;
}

export function FN_SET_DATOS_FECHACT_MENSAJE_01() {
  if (
    localStorage.getItem("DATOS_FECHA_ACTUALIZADA") === null ||
    localStorage.getItem("DATOS_FECHA_ACTUALIZADA") === undefined
  )
    return "";
  else
    return JSON.parse(localStorage.getItem("DATOS_FECHA_ACTUALIZADA"))
      .MENSAJE_ACTUALIZACION_01;
}

export function FN_SET_DATOS_FECHACT_MENSAJE_02() {
  if (
    localStorage.getItem("DATOS_FECHA_ACTUALIZADA") === null ||
    localStorage.getItem("DATOS_FECHA_ACTUALIZADA") === undefined
  )
    return "";
  else
    return JSON.parse(localStorage.getItem("DATOS_FECHA_ACTUALIZADA"))
      .MENSAJE_ACTUALIZACION_02;
}

export function FN_SET_DATOS_FECHACT_MENSAJE_03() {
  if (
    localStorage.getItem("DATOS_FECHA_ACTUALIZADA") === null ||
    localStorage.getItem("DATOS_FECHA_ACTUALIZADA") === undefined
  )
    return "";
  else
    return JSON.parse(localStorage.getItem("DATOS_FECHA_ACTUALIZADA"))
      .MENSAJE_ACTUALIZACION_03;
}

export function FN_SET_DATOS_FECHACT_MENSAJE_04() {
  if (
    localStorage.getItem("DATOS_FECHA_ACTUALIZADA") === null ||
    localStorage.getItem("DATOS_FECHA_ACTUALIZADA") === undefined
  )
    return "";
  else
    return JSON.parse(localStorage.getItem("DATOS_FECHA_ACTUALIZADA"))
      .MENSAJE_ACTUALIZACION_04;
}

export function FN_SET_DATOS_FECHACT_MENSAJE_PROCESO_EXPO() {
  if (
    localStorage.getItem("DATOS_FECHA_ACTUALIZADA") === null ||
    localStorage.getItem("DATOS_FECHA_ACTUALIZADA") === undefined
  )
    return "";
  else
    return JSON.parse(localStorage.getItem("DATOS_FECHA_ACTUALIZADA"))
      .MENSAJE_PROCESO_EXPO;
}

export const ACTUALIZADO_FECHA = new Date("2020/03/30");
// export const ACTUALIZADO_FECHA = new Date("2020/05/03");
// export const ACTUALIZADO_AL_DIA = ACTUALIZADO_FECHA.getDate().toString().padStart(2, "00");
// export const ACTUALIZADO_AL_MES = (ACTUALIZADO_FECHA.getMonth() + 1).toString().padStart(2, "00");
// export const ACTUALIZADO_AL_ANIO = ACTUALIZADO_FECHA.getFullYear().toString();
// export const ACTUALIZADO_AL_MES_F = ACTUALIZADO_FECHA.getMonth().toString().padStart(2, "00");

// export const ACTUALIZADO_AL_DIA = "29";
// export const ACTUALIZADO_AL_MES = "02";
// export const ACTUALIZADO_AL_ANIO = "2020";
// export const ACTUALIZADO_AL_MES_F = "04"; //FN_SET_DATOS_FECHACT_MES_F();
// export const MENSAJE_ACTUALIZACION_01 = ""; //FN_SET_DATOS_FECHACT_MENSAJE_01(); //"Actualizado al";
// export const MENSAJE_ACTUALIZACION_02 = ""; //FN_SET_DATOS_FECHACT_MENSAJE_02(); //"de";
// export const MENSAJE_ACTUALIZACION_03 = ""; //FN_SET_DATOS_FECHACT_MENSAJE_03(); //"(No Incluye Mes en Análisis Preliminar)";

export const ACTUALIZADO_AL_DIA = FN_SET_DATOS_FECHACT_DIA();
export const ACTUALIZADO_AL_ANIO = FN_SET_DATOS_FECHACT_ANIO();
export const ACTUALIZADO_AL_MES = FN_SET_DATOS_FECHACT_MES();
export const ACTUALIZADO_AL_MES_F = FN_SET_DATOS_FECHACT_MES_F();
export const ACTUALIZADO_AL_MES_IMP_F = FN_SET_DATOS_FECHACT_MES_IMP_F();
export const MENSAJE_ACTUALIZACION_01 = FN_SET_DATOS_FECHACT_MENSAJE_01();
export const MENSAJE_ACTUALIZACION_02 = FN_SET_DATOS_FECHACT_MENSAJE_02();
export const MENSAJE_ACTUALIZACION_03 = FN_SET_DATOS_FECHACT_MENSAJE_03();
export const MENSAJE_PROCESO_EXPO = FN_SET_DATOS_FECHACT_MENSAJE_PROCESO_EXPO();

export const MENSAJE_SIN_RESULTADOS = FN_SET_MENSAJE_SIN_DATA();

export const EVENTO_EXPORTAR_A_EXCEL = 'EXPORTAR_A_EXCEL';
export const EVENTO_BUSCAR = 'BOTON_CONSULTAR';



export function FN_BORRAR_DATOS_FECH_ACT(vParametro) {
  if (vParametro == "S") localStorage.removeItem("DATOS_FECHA_ACTUALIZADA");
}

// LRZD 27042020
export const GRUPO = [
  { VALOR: "00", TEXTO: "SELECCIONE UN GRUPO" },
  {
    VALOR: "50",
    TEXTO: "MANUFACTURAS - EQUIPAMIENTO PARA LA INDUSTRIA ALIMENTARIA",
  },
  {
    VALOR: "51",
    TEXTO: "MANUFACTURAS - MATERIALES Y ACABADOS PARA LA CONSTRUCCIÓN",
  },
  //   , {  VALOR : '52', TEXTO : 'MANUFACTURAS - AUTOPARTES' }
  //   , {  VALOR : '53', TEXTO : 'MANUFACTURAS - ENVASES Y EMBALAJES' }
  //   , {  VALOR : '54', TEXTO : 'MANUFACTURAS - LÍNEA ELÉCTRICA' }
  //   , {  VALOR : '55', TEXTO : 'MANUFACTURAS - COSMÉTICOS Y LIMPIEZA' }
  //   , {  VALOR : '56', TEXTO : 'MANUFACTURAS - PROVEEDORES A LA MINERÍA' }
  //   , {  VALOR : '57', TEXTO : 'MANUFACTURAS - FARMACÉUTICA' }
];

export const EGRUPO = [
  { VALOR: "00", TEXTO: "SELECCIONE UN GRUPO" },
  {
    VALOR: "50",
    TEXTO: "MANUFACTURAS - EQUIPAMIENTO PARA LA INDUSTRIA ALIMENTARIA",
  },
  {
    VALOR: "51",
    TEXTO: "MANUFACTURAS - MATERIALES Y ACABADOS PARA LA CONSTRUCCIÓN",
  },
  { VALOR: "52", TEXTO: "MANUFACTURAS - AUTOPARTES" },
  { VALOR: "53", TEXTO: "MANUFACTURAS - ENVASES Y EMBALAJES" },
  { VALOR: "54", TEXTO: "MANUFACTURAS - LÍNEA ELÉCTRICA" },
  { VALOR: "55", TEXTO: "MANUFACTURAS - COSMÉTICOS Y LIMPIEZA" },
  { VALOR: "56", TEXTO: "MANUFACTURAS - PROVEEDORES A LA MINERÍA" },
  { VALOR: "57", TEXTO: "MANUFACTURAS - FARMACÉUTICA" },
];

export const SECTOR_PROMPERU = [
  { VALOR: "00", TEXTO: "SECTORES PROMPERÚ" },
  { VALOR: "01", TEXTO: "ARTESANIAS" },
  { VALOR: "13", TEXTO: "JOYERÍA Y ORFEBRERÍA" },
  { VALOR: "02", TEXTO: "CALZADO" },
  { VALOR: "03", TEXTO: "TEXTIL" },
  { VALOR: "04", TEXTO: "MADERAS" },
  { VALOR: "12", TEXTO: "PAPELES" },
  { VALOR: "05", TEXTO: "PESCA" },
  { VALOR: "06", TEXTO: "AGRO" },
  { VALOR: "07", TEXTO: "MANUF.-QUÍMICO" },
  { VALOR: "08", TEXTO: "MANUF.-MINERÍA NO METÁLICA" },
  { VALOR: "09", TEXTO: "MANUF.-METAL MECÁNICO" },
  { VALOR: "10", TEXTO: "MANUF.-SIDERO METALÚRGICO" },
];

export const SECTOR = [
  ,
  { VALOR: "00", TEXTO: "TODOS LOS SECTORES" },
  { VALOR: "500", TEXTO: "AGROPECUARIO" },
  { VALOR: "520", TEXTO: "PESQUERO" },
  { VALOR: "510", TEXTO: "TEXTIL" },
  { VALOR: "600", TEXTO: "QUÍMICO" },
  { VALOR: "720", TEXTO: "MINERÍA NO METÁLICA" },
  { VALOR: "700", TEXTO: "METAL-MECÁNICO" },
  { VALOR: "710", TEXTO: "SIDERO-METALÚRGICO" },
  { VALOR: "820", TEXTO: "PIELES Y CUEROS" },
  { VALOR: "810", TEXTO: "MADERAS Y PAPELES" },
  { VALOR: "830", TEXTO: "VARIOS (INC. JOYERÍA)" },
  { VALOR: "800", TEXTO: "ARTESANÍAS" },
  { VALOR: "071", TEXTO: "CAFÉ" },
  { VALOR: "152", TEXTO: "PLOMO, CONCENTRADOS Y MIN." },
  { VALOR: "221", TEXTO: "METALES MENORES" },
  { VALOR: "031", TEXTO: "ALGODÓN TANGUIS" },
  { VALOR: "051", TEXTO: "AZÚCAR" },
  { VALOR: "093", TEXTO: "COBRE, CONCENTRADOS Y MIN." },
  { VALOR: "011", TEXTO: "HARINA DE PESCADO" },
  { VALOR: "032", TEXTO: "ALGODÓN PIMA" },
  { VALOR: "111", TEXTO: "HIERRO PELETS" },
  { VALOR: "151", TEXTO: "PLOMO REFINADO" },
  { VALOR: "192", TEXTO: "PETRÓLEO, DERIVADOS" },
  { VALOR: "034", TEXTO: "ALGODÓN CERRO" },
  { VALOR: "091", TEXTO: "COBRE REFINADO" },
  { VALOR: "112", TEXTO: "HIERRO LODOS Y TORTAS" },
  { VALOR: "113", TEXTO: "HIERRO SINTERS" },
  { VALOR: "231", TEXTO: "COCA Y DERIVADOS" },
  { VALOR: "261", TEXTO: "PIELES FRESCAS" },
  { VALOR: "271", TEXTO: "ACEITE DE PESCADO" },
  { VALOR: "132", TEXTO: "PLATA Y SUS CONCENTRADOS" },
  { VALOR: "191", TEXTO: "PETRÓLEO CRUDO" },
  { VALOR: "035", TEXTO: "ALGODÓN ÁSPERO Y SEMIÁSPER" },
  { VALOR: "171", TEXTO: "ZINC REFINADO" },
  { VALOR: "211", TEXTO: "ORO" },
  { VALOR: "092", TEXTO: "COBRE BLISTER" },
  { VALOR: "281", TEXTO: "CHANCACA" },
  { VALOR: "222", TEXTO: "ESTAÑO" },
  { VALOR: "131", TEXTO: "PLATA REFINADA" },
  { VALOR: "172", TEXTO: "ZINC, CONCENTRADOS Y MIN." },
  { VALOR: "193", TEXTO: "GAS NATURAL LICUADO" },
  { VALOR: "241", TEXTO: "LANAS" },
  { VALOR: "251", TEXTO: "MELAZAS" },
];

export const BLOQUES = [
  { VALOR: "00", TEXTO: "TODOS LOS BLOQUES" },
  { VALOR: "ASIA", TEXTO: "ASIA" },
  { VALOR: "ASEAN", TEXTO: "ASEAN" },
  { VALOR: "CAN", TEXTO: "CAN" },
  { VALOR: "CHILE", TEXTO: "CHILE" },
  { VALOR: "MERCOSUR", TEXTO: "MERCOSUR" },
  { VALOR: "NAFTA", TEXTO: "NAFTA" },
  { VALOR: "OTROS", TEXTO: "OTROS" },
  { VALOR: "UNION EUROPEA", TEXTO: "UNION EUROPEA" },
];

export const IBLOQUES = [
  { VALOR: "00", TEXTO: "ELIJA UN BLOQUE" },
  { VALOR: "OTROS", TEXTO: "OTROS" },
  { VALOR: "ASEAN", TEXTO: "ASEAN" },
  { VALOR: "UNION EUROPEA", TEXTO: "UNION EUROPEA" },
  { VALOR: "MERCOSUR", TEXTO: "MERCOSUR" },
  { VALOR: "EFTA", TEXTO: "EFTA" },
  { VALOR: "CAN", TEXTO: "CAN" },
  { VALOR: "NAFTA", TEXTO: "NAFTA" },
];

export const ICONTINENTES = [
  { VALOR: "00", TEXTO: "ELIJA UN CONTINENTE" },
  { VALOR: "ANTARTICO", TEXTO: "ANTARTICO" },
  { VALOR: "AFRICA", TEXTO: "AFRICA" },
  { VALOR: "OTROS", TEXTO: "OTROS" },
  { VALOR: "EUROPA", TEXTO: "EUROPA" },
  { VALOR: "AMERICA (EL CARIBE)", TEXTO: "AMERICA (EL CARIBE)" },
  { VALOR: "OCEANIA", TEXTO: "OCEANIA" },
  { VALOR: "ASIA", TEXTO: "ASIA" },
  { VALOR: "AMERICA CENTRAL", TEXTO: "AMERICA CENTRAL" },
  { VALOR: "AMERICA DEL NORTE", TEXTO: "AMERICA DEL NORTE" },
  { VALOR: "AMERICA DEL SUR", TEXTO: "AMERICA DEL SUR" },
];

export const TIPO_PARTIDA = [
  ,
  { VALOR: "00", TEXTO: "TODOS" },
  { VALOR: "01", TEXTO: "TRADICIONAL" },
  { VALOR: "02", TEXTO: "NO TRADICIONAL" },
];

export const PARTIDAS_volumen = [
  ,
  { VALOR: "00", TEXTO: "TODOS" },
  { VALOR: "01", TEXTO: "TRADICIONAL" },
  { VALOR: "02", TEXTO: "NO TRADICIONAL" },
];

export const DOMINIO = [
  { CODIGO: "4", TEXTO: "TipoOrganizacion" },
  { CODIGO: "3", TEXTO: "EstadoUsuario" },
];

export const TIPO_PARAMETRO = {
  STRING: "1",
  HTML: "2",
  NUMERIC: "3",
};

export const TIPO_ESTADO = {
  PENDIENTE: "0",
  ACTIVO: "1",
  BLOQUEADO: "2",
};

export const Login = {
  OkIntero: "1",
  OkExterno: "2",
  NoExiste: "3",
  Bloqueado: "4",
  Duplicado: "5"
}

export const CODIGO_PARAMETRO = {
  TERMINOS: "PromperuTyc",
  POLITICAS_PRIVACIDAD: "PromperuUso",
  BASE_DATOS: "PromperuSubBaseDatos",
  INTELIGENCIA_NEGOCIOS: "PromperuIntNegocios",
}

export function FN_FORMATEAR_NUMERO_VAR_FOB(pNumero) {

  let numero = Number(pNumero);
  let result = '';

  if (!isNaN(numero)) {
    if (numero >= 0) {
      result = numero.toFixed(1) + "<span style='color:green'>▲</span>";
    } else {
      result = numero.toFixed(1) + "<span style='color:red'>▼</span>";
    }

    if (numero == 9999.99) {
      result = "---";
    }
  }

  return ReactHtmlParser(result);
}


export function FN_FORMATEAR_NUMERO_VAR_FOB_EXCEL(pNumero) {

  let numero = Number(pNumero);
  let result = '';
  result = numero;
  if (!isNaN(numero)) {

    if (numero == 9999.99) {
      result = "0.0";
    } else {
      result = numero.toFixed(1);
    }

  }
  return result;
}

export function FN_FORMATEAR_NUMERO_TOTAL_VAR_FOB(pNumero) {

  let numero = Number(pNumero);
  let result = '';
  result = numero;
  if (!isNaN(numero)) {
    if (numero == 9999.99) {
      result = "---";
    } else {
      result = numero.toFixed(1);
    }

  }
  return result;
}

export const FICHAEMPESTILO = {
  backgroundColor: '#626263',
  color: "#ffff"
};