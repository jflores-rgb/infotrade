
(function ($) {
    // $('.noSpace').keypress(function (e) {
    //     if (!/[0-9a-zA-Z-]/.test(String.fromCharCode(e.which)))
    //         return false;
    // })


    $(".noSpace").on({
        keydown: function (e) {
            if (e.which === 32)
                return false;
        },
        change: function () {
            this.value = this.value.replace(/\s/g, "");
        }
    });


    $(".backPage").on({
        click: function () {
            // history.back();
        }


    });

    function fnRegistrarAuditoria(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA, vEVENTO, vURL) {

        const data = {
            "UsuarioAuditoria": vUSUARIO
            , "CodigoOpcionAuditoria": vCODIGO_OPCION
            , "CodigoPaginaAuditoria": vCODIGO_PAGINA
            , "CodigoSubPaginaAuditoria": vCODIGO_SUBPAGINA
            , "Evento": vEVENTO == undefined ? "" : vEVENTO
        };

        fetch(vURL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        })
            .then((response) => response.json())
            .then((data) => {
                // console.log('Success:', data);
            })
            .catch((error) => {
                // console.error('Error:', error);
            });
    }

    $("#button-download-as-xls").on({
        click: function () {
            let params = $("#paramsAudit");
            let vUSUARIO = params.attr("vUSUARIO");
            let vCODIGO_OPCION = params.attr("vCODIGO_OPCION");
            let vCODIGO_PAGINA = params.attr("vCODIGO_PAGINA");
            let vCODIGO_SUBPAGINA = params.attr("vCODIGO_SUBPAGINA");
            let vEVENTO = params.attr("vEVENTO");
            let vURL = params.attr("vURL");
            fnRegistrarAuditoria(vUSUARIO, vCODIGO_OPCION, vCODIGO_PAGINA, vCODIGO_SUBPAGINA, vEVENTO, vURL);
        }


    });
})(jQuery);