import React, { Component } from 'react';
import { CANTIDAD_REGITROS_X_PAGINA, CANTIDAD_MAXIMO_ITEMS_TOOLBAR_PAGINACION } from '../../Constantes';
  

class Paginacion extends React.Component {

    constructor(props) {
        super(props);
        this.state = {
            PaginaActual: 0
            , TotalPaginaToolbar: 0
            , TotalRegistros: 0
            , TotalRegistrosXPagina: 0
            , paginas: []
        };
        this.fnActualizarEstadoPaginas = this.fnActualizarEstadoPaginas.bind(this);
    }
 
    fnActualizarEstadoPaginas(pPaginaActual, pCantidadToolbar, pMaximoItemsToolbar){
        var vTotalpaginasstate = this.state.paginas.length;
        if (pCantidadToolbar > 0){
            if (pCantidadToolbar > pMaximoItemsToolbar){
                this.state.paginas = [];
                var vInicio = pPaginaActual - Math.ceil(pMaximoItemsToolbar / 2) + 1;
                if (vInicio < 1){
                    vInicio = 1;
                }
                var vFin = vInicio + pMaximoItemsToolbar - 1;
                if (vFin > pCantidadToolbar){
                    vFin = pCantidadToolbar;
                    vInicio = pCantidadToolbar - pMaximoItemsToolbar + 1;
                }
                for(var i=vInicio ; i<=vFin; i++){
                    if (i == pPaginaActual){
                        this.state.paginas.push({ "INDICE": i, "CLASE": "page-item active"});
                    }else{
                        this.state.paginas.push({ "INDICE": i, "CLASE": "page-item"});
                    }                    
                }
            }else{
                this.state.paginas = [];
                for(var i=1; i<=pCantidadToolbar; i++){
                    if (i == pPaginaActual){
                        this.state.paginas.push({ "INDICE": i, "CLASE": "page-item active"});
                    }else{
                        this.state.paginas.push({ "INDICE": i, "CLASE": "page-item"});
                    }  
                }
            }
        }
    }
 
    render() {
        this.state.PaginaActual = this.props.paginactual;
        this.state.TotalRegistros = this.props.totalregistros;
        this.state.TotalRegistrosXPagina = CANTIDAD_REGITROS_X_PAGINA;
        this.state.TotalPaginaToolbar = Math.ceil(this.props.totalregistros/CANTIDAD_REGITROS_X_PAGINA);
          
        this.fnActualizarEstadoPaginas(this.state.PaginaActual, this.state.TotalPaginaToolbar, CANTIDAD_MAXIMO_ITEMS_TOOLBAR_PAGINACION);
   
        var objPaginacion = ""
        if (this.state.TotalPaginaToolbar > 1){
            var vAnterior = null;
            var vSiguiente = null;
            if (this.state.paginas[0].INDICE > 1) {
                vAnterior = <React.Fragment>
                <li key="inicio"  className={this.state.paginas[0].CLASE} ><a className="page-link" href="#"  onClick={()=>this.props.clickHandler(1, "P")}>&lt;&lt;</a></li>
                <li key="anterior"  className={this.state.paginas[0].CLASE} ><a  className="page-link" href="#" onClick={()=>this.props.clickHandler(this.state.paginas[0].INDICE - 1, "P")}>&lt;</a></li>
                </React.Fragment>
            }
            if (this.state.paginas[this.state.paginas.length-1].INDICE < this.state.TotalPaginaToolbar) {
                vSiguiente = <React.Fragment>
                <li key="siguiente"  className={this.state.paginas[this.state.paginas.length-1].CLASE} ><a  className="page-link" href="#" onClick={()=>this.props.clickHandler(this.state.paginas[this.state.paginas.length-1].INDICE + 1, "P")}>&gt;</a></li>
                <li key="fin"  className={this.state.paginas[this.state.paginas.length-1].CLASE} ><a  className="page-link" href="#" onClick={()=>this.props.clickHandler(this.state.TotalPaginaToolbar, "P")}>&gt;&gt;</a></li>
                </React.Fragment>
            }

            objPaginacion = <nav aria-label="Page navigation">
            <ul id="pagination" className="pagination"> {vAnterior}
                {
                this.state.paginas.map(item => 
                    <li className={item.CLASE} key={item.INDICE}><a className="page-link" href="#" onClick={()=>this.props.clickHandler(item.INDICE, "P")}>{item.INDICE}</a></li>
                )}
                {vSiguiente}
            </ul>
            </nav>
        }
        return objPaginacion;
    }
}

export default Paginacion;


