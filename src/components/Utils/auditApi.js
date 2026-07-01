

import axios from 'axios';
import { API_URL } from '../../Constantes';

export function fnRegistrarAuditoriaGlobal(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA, vEVENTO, vRUC, vPARTIDA, vMERCADO) {
    const url = `${API_URL}user/RegistrarAuditoria`;

    axios.post(url,
        {
            "UsuarioAuditoria": vUSUARIO
            , "CodigoOpcionAuditoria": vCODIGO_OPCION
            , "CodigoPaginaAuditoria": vCODIGO_PAGINA
            , "CodigoSubPaginaAuditoria": vCODIGO_SUBPAGINA
            , "Evento": vEVENTO == undefined ? "" : vEVENTO
            , "Ruc": vRUC == undefined ? "" : vRUC
            , "Partida": vPARTIDA == undefined ? "" : vPARTIDA
            , "Pais": vMERCADO == undefined ? "" : vMERCADO
        }
        , { headers: { 'Accept': 'application/json' } })
        .then((data) => {

            if (data.data.CODIGO_ERROR == "0") {
                // alert("Auditoria correcta...");
            }
        })
        .catch(function (error) {
            console.log(error);
            // alert('Error de comunicación');
        });
}


export function fnRegistrarAuditoriaConsulta(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA, vEVENTO, PARAMS) {
    let RUC = "";
    let PARTIDA = "";
    let MERCADO = "";
    if (PARAMS) {
        if (PARAMS.filtro_partida)
            PARTIDA = PARAMS.filtro_partida;

        if (PARAMS.filtro_ruc)
            RUC = PARAMS.filtro_ruc;

        if (PARAMS.filtro_pais)
            MERCADO = PARAMS.filtro_pais;
    }
    fnRegistrarAuditoriaGlobal(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA, vEVENTO, RUC, PARTIDA, MERCADO);
}
