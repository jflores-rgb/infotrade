import React, { Component } from 'react';
import axios from 'axios';
import { API_URL, MESES, PERIODO, NADM1ESTILOS } from '../../Constantes';
import Autocomplete from  'react-autocomplete';
import { renderDataEmpresa } from '../../DataAutocomplete';

    export default class FiltroAdministradorUsuariosBloqueados extends React.Component {
    
        constructor() {
            super();
            this.state = {
                anios: []
                , meses: []
                , periodo: []
                , Empresa: []
                , option: 'Bloqueado'  
                , DataValue:''
                , dRazonSocial:''
                , dPalabraExacta:''
                , valoresURL: [{
                    RazonSocialURL: ""
                   ,PalabraExactaURL: ""                
                }]
            }
        }
    
        componentDidMount() {
            const url = `${API_URL}Comunes?TIPOCONSULTA=EjecutarCargaAnios`;
            axios.get(url).then(res => res.data)
                .then((data) => {
                    this.setState({
                        anios: data.vResult
                    });
                }).catch(error => {
                    alert('Error de comunicación con el Backend');
                });

            this.fnEmpresasListar();

            this.setState({dRazonSocial: this.props.ValoresURL.RazonSocialURL});
            this.setState({dPalabraExacta: this.props.ValoresURL.PalabraExactaURL});

            this.setState({
                meses: MESES,
                periodo: PERIODO
            });
        }

        fnEmpresasListar = () => {         
            var url = `${API_URL}Comunes?TIPOCONSULTA=EjecutarEmpresa`;
            axios.get(url).then(res => res.data)
                .then((data) => {
                    this.setState({
                        Empresa: data.vResult
                    });
                }).catch(error => {
                    alert('Error de comunicación con el Backend');
                });
        }

        // fnAutocompleteSelect = (e) => {  
        //     var sValue = e.DataValue;            
        //     this.setState({DataValue: sValue});      
        //     //document.getElementById("FEP_DataValue").value = sValue;                                  
        // }


        fnCambiarOpcion = (e) => {  
            this.setState({  
                option: e.target.value 
            })  
            this.setState({DataValue: ""});

            if(e.target.value == "Activo")
            {
                window.location.href = '/detUsuariosActivos';
            }

            if(e.target.value == "SolPendiente")
            {
                window.location.href = '/detUsuariosSolicitudPendiente';
            }

            if(e.target.value == "GuardarHTML")
            {
                window.location.href = '/detGuardarCodigoHTML';
            }

            if(e.target.value == "Bloqueado")
            this.setState({place: "Ingrese Bloque"});
        }  
                    
        render() {
    
            var sRazonSocial = this.state.dRazonSocial;
            var sPalabraExacta = this.state.dPalabraExacta;

            return (
    
                <React.Fragment>

                    <div className="row">
                        <div className="col-sm-12">
                            <div className="form-group mt-2">
                                <div className="form-row">
                                    <div className="custom-control custom-radio col-form-label">
                                        <input type="radio" id="FAD_RadioActivo" value="Activo" checked={this.state.option == "Activo"} onChange={this.fnCambiarOpcion} />&nbsp;&nbsp;<a style={NADM1ESTILOS} >Ver Usuarios Activos</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                        <input type="radio" id="FAD_RadioSolPendiente" value="SolPendiente" checked={this.state.option == "SolPendiente"} onChange={this.fnCambiarOpcion} />&nbsp;&nbsp;<a style={NADM1ESTILOS} >Ver Solicitudes Pendientes</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
                                        <input type="radio" id="FAD_RadioBloqueado" value="Bloqueado" checked={this.state.option == "Bloqueado"} onChange={this.fnCambiarOpcion} />&nbsp;&nbsp;<a style={NADM1ESTILOS} >Ver Usuarios Bloquedos</a>&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 
                                        <input type="radio" id="FAD_RadioGuardarHTML" value="GuardarHTML" checked={this.state.option == "GuardarHTML"} onChange={this.fnCambiarOpcion} />&nbsp;&nbsp;<a style={NADM1ESTILOS} >Guardar Codigo HTML</a>  
                                        <input type="hidden" defaultValue="" id="FAD_Radio" />  
                                    </div> 
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row">
                        <div className="col-sm-12">
                            <div className="form-group mt-2">

                          

                                <div className="form-row">
                                    <label className="col-sm-2 col-form-label"><span className="label-red">Usuario :</span></label>
                                    <div className="col-sm-4">
                                    <input name="FAD_descripcionUsuario" className="form-control"  id="FAD_descripcionUsuario" placeholder="Ingrese Usuario" />
                                    </div>


                                    <div className="col-md-4">
                                        <div className="row">
                                            <div className="col-sm-12">
                                                <div className="form-group row">
                                                    <label className="col-sm-6 col-form-label"><span className="label-red">Tipo Usuario :</span></label>
                                                    <div className="col-sm-6">
                                                        <select name="FAD_tipoUsuario" id="FAD_tipoUsuario" class="custom-select">
                                                            {/* <option defaultValue>Tipo de Documento</option>  */}
                                                            <option value="E">Externo</option>
                                                            <option value="I">Interno</option>
                                                            <option value="T">Todos</option>
                                                        </select>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="col-sm-2">
                                        {/* <div className="custom-control custom-checkbox">
                                        <input name="FEE_palabraExacta" id="FEE_palabraExacta" type="checkbox" value = {sPalabraExacta} className="custom-control-input"/>
                                        <label className="custom-control-label" htmlFor="FEE_palabraExacta">Palabra exacta</label>
                                        </div>      */}
                                        <input defaultValue="1" id="FPB_paginacion" />
                                    </div>  

                                </div>

                            </div>
                        </div>
                    </div>

                </React.Fragment>
            )
        }
    }