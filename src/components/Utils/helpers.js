import { API_URL, FN_RECUPERA_TOKEN } from '../../Constantes';
import axios from 'axios';

export function fnObtenerFechaHora(){
    const dt = new Date();
    const padL = (nr, len = 2, chr = `0`) => `${nr}`.padStart(2, chr);

    return `${
        padL(dt.getDate())}/${
        padL(dt.getMonth()+1)}/${
        dt.getFullYear()} ${
        padL(dt.getHours())}:${
        padL(dt.getMinutes())}:${
        padL(dt.getSeconds())}`;
}

export function fnObtenerBrowser(){
    let browserName = "";
    let browser = navigator.userAgent.toLowerCase();

    if ((browser.indexOf('msie') != -1) && (browser.indexOf('opera') == -1)) {
        browserName = 'MSIE';
    } else if (browser.indexOf('trident') != -1 || browser.indexOf('Trident') != -1) {
        browserName = 'MSIE';
    } else if (browser.indexOf('iphone') != -1) {
        browserName = 'iPhone';
    } else if ((browser.indexOf('firefox') != -1) && (browser.indexOf('opera') == -1)) {
        browserName = 'Firefox';
    } else if (browser.indexOf('edg') != -1) {
        browserName = 'Edge';
    } else if (browser.indexOf('chrome') != -1) {
        browserName = 'Chrome';
    } else if (browser.indexOf('safari') != -1) {
        browserName = 'Safari';
    } else if ((browser.indexOf('mozilla') != -1) && (browser.indexOf('opera') == -1)) {
        browserName = 'Other';
    } else if (browser.indexOf('opera') != -1) {
        browserName = 'Opera';
    } else {
        browserName = 'unknown';
    }

    return browserName;
}

export function fnObtenerDispositivo(){
    let device = "Unknown";
    const ua = {
        "Generic Linux": /Linux/i,
        "Android": /Android/i,
        "BlackBerry": /BlackBerry/i,
        "Bluebird": /EF500/i,
        "Chrome OS": /CrOS/i,
        "Datalogic": /DL-AXIS/i,
        "Honeywell": /CT50/i,
        "iPad": /iPad/i,
        "iPhone": /iPhone/i,
        "iPod": /iPod/i,
        "macOS": /Macintosh/i,
        "Windows": /IEMobile|Windows/i,
        "Zebra": /TC70|TC55/i,
    }
    Object.keys(ua).map(v => navigator.userAgent.match(ua[v]) && (device = v));
    return device;
}

export function fnObtenerIp(){
    fetch("https://api.ipify.org?format=json")
        .then(response => response.json())
        .then(data => {
            document.getElementById("ip-machine").value = data.ip;
        })
        .catch(error => {
            console.error("Error fetching IP address:", error);
        });
}

export function fnRegistrarAuditoria(vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA, vJSON, vRUC = "", vPARTIDA = "", vPAIS = "") {
    let datosSession = FN_RECUPERA_TOKEN();
    const url = `${API_URL}user/RegistrarAuditoria`;

    if(vJSON != ""){
        vJSON.Navegador = fnObtenerBrowser();
        vJSON.Dispositivo = fnObtenerDispositivo();
        vJSON.Ip = document.getElementById("ip-machine").value;
    }

    axios.post(url,
        {
            "UsuarioAuditoria": datosSession.username,
            "CodigoOpcionAuditoria": vCODIGO_OPCION,
            "CodigoPaginaAuditoria": vCODIGO_PAGINA,
            "CodigoSubPaginaAuditoria": "",
            "Json": vJSON == "" ? "" : JSON.stringify(vJSON),
            "Ruc": vRUC,
            "Partida": vPARTIDA,
            "Pais": vPAIS,
            "Evento": vCODIGO_SUBPAGINA
        }
        , { headers: { 'Accept': 'application/json' } })
        .then((data) => {

            if (data.data.CODIGO_ERROR == "0") {
                // alert("Auditoria correcta...");
            }
        })
        .catch(function (error) {
            console.log(error);
            console.error('Error RegistrarAuditoria:', error);
        });
}

export function getUrlPagina()
{
    const url = window.location.pathname;
    const match = url.match(/\/([^\/]+)\/?$/);
    const lastSegment = match ? match[1] : null;
    return lastSegment;
}