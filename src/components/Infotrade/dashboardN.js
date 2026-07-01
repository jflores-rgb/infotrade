import React, { Component } from 'react';
import FooterSesion from '../Comunes/FooterSesion';
import HeaderReportes from '../Comunes/HeaderReportes';
import HeaderHerramientas from '../Comunes/HeaderHerramientas';
import MenuLateral from '../Comunes/MenuLateral';
import axios from 'axios';
import { API_URL, FN_RECUPERA_TOKEN, ACTUALIZADO_AL_DIA, ACTUALIZADO_AL_MES, FN_LETRA_CAPITAL, ACTUALIZADO_AL_ANIO, FN_DEVOLVER_MES_LETRAS } from '../../Constantes';
import $ from "jquery";

import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';


const optionSectores = {
    chart: {
      type: 'bar',
      marginLeft: 110,
      marginRight: 170,
      width: 1100,
      height: 500
    },
    title: {
      text: 'Comparción - Sectores'
    },
    subtitle: {
      text: 'Resultados de los ultimos 5 años'
    },
    xAxis: {
      categories: ['PESQUERO', 'OTROS SECTORES', 'MINERIA Y PETROLEO', 'AGROINDUSTRIAL', 'TEXTIL'],
      title: {
        text: null
      }
    },
    yAxis: {
      min: 0,
      title: {
        text: 'Millones US $',
        align: 'high'
      },
      labels: {
        overflow: 'justify'
      }
    },
    tooltip: {
      valueSuffix: ' millones'
    },
    plotOptions: {
      bar: {
        dataLabels: {
          enabled: true
        }
      }
    },
    legend: {
      layout: 'vertical',
      align: 'right',
      verticalAlign: 'top',
      x: -40,
      y: 80,
      floating: true,
      borderWidth: 1,
      backgroundColor:
        Highcharts.defaultOptions.legend.backgroundColor || '#FFFFFF',
      shadow: true
    },
    credits: {
      enabled: false
    },
    series: [
    {
      name: '2019',
      data: [3.537, 4.536, 29.613, 7.071, 1.349]
    }, 
    {
      name: '2018',
      data: [3.304, 4.608, 32.063, 6.616, 1.396]
    }, 
    {
      name: '2017',
      data: [2.871, 4.272, 30.021, 5.924, 1.266]
    }, 
    {
      name: '2016',
      data: [2.188, 3.999, 23.345, 5.559, 1.191]
    }, 
    {
      name: '2015',
      data: [2.402, 4.229, 20.594, 5.107, 1.325]
    }
    ]
  };


  const optionExportacionesA = {
    chart: {
      type: 'column',
      margin: 80,
      marginLeft: 50,
      marginRight: 170,
      width: 650,
      height: 400 
    },
    title: {
        align:'left',
      text: 'Comparción - Exportaciones'
    },
    subtitle: {
        align:'left',
        text: 'Ultimos meses del Año actual / Año Anterior'
      },
    xAxis: {
        categories: ['Ene','Feb','Mar','Abr', 'May','Jun','Jul','Ago','Sep','Oct','Nov','Dic']
      },
      tooltip: {
        valueSuffix: ' millones'
      },
      yAxis: {
        min: 0,
        title: {
          text: 'Millones US $'
        }
      },
      plotOptions: {
        column: {
          pointPadding: 0.2,
          borderWidth: 0
        }
      },
      series: [
        {
        color:'#0101DF',   
        name: '2019',
        data: [3.822, 3.449, 3.669, 3.687, 3.577, 3.963, 4.029, 3.710, 3.775, 4.020, 3.845, 4.580]
        }, 
        {
        color:'#7cb5ec', 
        name: '2020',
        data: [3.677, 3.171]
        }
        ]
  };


  const optionImportaciones = {
    chart: {
      type: 'column',
      margin: 80,
      marginLeft: 50,
      marginRight: 170,
      width: 650,
      height: 400
    },
    title: {
        align:'left',
      text: 'Comparción - Importaciones'
    },
    subtitle: {
        align:'left',
        text: 'Ultimos meses del Año actual / Año Anterior'
      },
    xAxis: {
        categories: ['Ene','Feb','Mar','Abr', 'May','Jun','Jul','Ago','Sep','Oct','Nov','Dic']
      },
      tooltip: {
        valueSuffix: ' millones'
      },
      yAxis: {
        min: 0,
        title: {
          text: 'Millones US $'
        }
      },
      plotOptions: {
        column: {
          pointPadding: 0.2,
          borderWidth: 0
        }
      },
      series: [
        {
          color:'#0080FF',
          name: '2019',
          data: [3.419, 3.161, 3.198, 3.408, 3.469, 3.118, 3.443, 3.529, 3.291, 3.637, 3.175, 3.328]
          }, 

        {
        color:'#088A08',
        name: '2020',
        data: [3.521, 2.918]
        }
        ]
  };

export default class DashboardN extends React.Component {

    constructor() {
        super();
        this.state = {
            Montos: []
            , ListaMontosExportaciones: []
            , ListaMontosImportaciones: []
            , ListaMontosSectores: []
            , dTotal_Fob_01: ""
            , dTotal_Fob_02: ""
            , dTotal_Fob_03: ""
            , dTotal_Fob_04: ""
            , dTotal_Fob_05: ""
            , dTotal_Fob_06: ""
            , dMes: ""
            , dAnio: ""
            , dAnioA: ""
        }
    }

    componentDidMount() {

        document.body.className = "hold-transition sidebar-mini layout-fixed";
        var datosSession = FN_RECUPERA_TOKEN();
        if (datosSession == null) {
            const spinner = document.getElementById("spinner");
            spinner.removeAttribute('hidden');
            $("#div_mensaje_spinner").html("Sesión expirada, por favor vuelva a ingresar sus credenciales");
            setTimeout(function () {
                window.location.href = '/login';
            }, 2000);
        }
        this.fnCargarMontosIndicadores();
    }


    fnCargarMontosIndicadores = () => {
        var url = `${API_URL}Comunes?TipoConsulta=EjecutarMontosIndicadores`;
        axios.get(url).then(res => res.data)
            .then((data) => {
                this.setState({
                    Montos: data.vResult
                });

                var vMes = "";
                var vAnio = "";
                var vAnioA = "";
                var vFOB01 = 0;
                var vFOB02 = 0;
                var vFOB03 = 0;
                var vFOB04 = 0;
                var vFOB05 = 0;
                var vFOB06 = 0;

                vMes = this.state.Montos[0].MES;
                vAnio = this.state.Montos[0].ANIO;
                vAnioA = this.state.Montos[0].ANIO_ANTERIOR;
                vFOB01 = this.state.Montos[0].TOTAL_FOB_1;
                vFOB02 = this.state.Montos[0].TOTAL_FOB_2;
                vFOB03 = this.state.Montos[0].TOTAL_FOB_3;
                vFOB04 = this.state.Montos[0].TOTAL_FOB_4;
                vFOB05 = this.state.Montos[0].TOTAL_FOB_5;
                vFOB06 = this.state.Montos[0].TOTAL_FOB_6;

                this.setState({dMes: vMes});
                this.setState({dAnio: vAnio});
                this.setState({dAnioA: vAnioA});
                this.setState({dTotal_Fob_01: vFOB01});
                this.setState({dTotal_Fob_02: vFOB02});
                this.setState({dTotal_Fob_03: vFOB03});
                this.setState({dTotal_Fob_04: vFOB04});
                this.setState({dTotal_Fob_05: vFOB05});
                this.setState({dTotal_Fob_06: vFOB06});

            }).catch(error => {
                alert('Error de comunicación con el Backend');
            });    
    }

    fnCargarMontosGraficosEstadisticos = () => {
      var url = `${API_URL}Comunes?TipoConsulta=EjecutarMontosGraficosEstadisticos`;
      axios.get(url).then(res => res.data)
          .then((data) => {
              this.setState({
                   ListaMontosExportaciones: data.vResultEXP
                  ,ListaMontosImportaciones: data.vResultIMP
                  ,ListaMontosSectores:      data.vResultSEC
              });

              var vMes = "";
              var vAnio = "";
              var vFOB01 = "", vFOB02 = "", vFOB03 = "";
              var vCONT01 = 0, vCONT02 = 0, vCONT03 = 0;

              vCONT01 = this.state.ListaMontosExportaciones.length;
              vCONT02 = this.state.ListaMontosImportaciones.length;
              vCONT03 = this.state.ListaMontosSectores.length;

              for (let i = 0; i < vCONT01; i++) 
              {
                vFOB01 = vFOB01  + ',' + this.state.ListaMontosExportaciones[i].TOTAL_FOB_1;             
              }

              for (let i = 0; i < vCONT02; i++) 
              {
                vFOB02 = vFOB02  + ',' + this.state.ListaMontosImportaciones[i].TOTAL_FOB_2;             
              }

              for (let i = 0; i < vCONT03; i++) 
              {
                vFOB03 = vFOB03  + ',' + this.state.ListaMontosSectores[i].TOTAL_FOB_3;             
              }

          }).catch(error => {
              alert('Error de comunicación con el Backend');
          });    
  }

    render() {

        var sMes = this.state.dMes;
        var sAnio = this.state.dAnio;
        var sAnioA = this.state.dAnioA;
        var sTotal_Fob_01 = this.state.dTotal_Fob_01;
        var sTotal_Fob_02 = this.state.dTotal_Fob_02;
        var sTotal_Fob_03 = this.state.dTotal_Fob_03;
        var sTotal_Fob_04 = this.state.dTotal_Fob_04;
        var sTotal_Fob_05 = this.state.dTotal_Fob_05;
        var sTotal_Fob_06 = this.state.dTotal_Fob_06;

        return (
            <React.Fragment>

                <HeaderReportes></HeaderReportes>
                <MenuLateral></MenuLateral>
                  <HeaderHerramientas></HeaderHerramientas>

      <div class="content-wrapper">
    
        <div class="content-header">
          <div class="container-fluid">
            <div class="row mb-2">
              <div class="col-sm-6">
                <h1 class="m-0 text-dark">Dashboard</h1>
              </div>
              <div class="col-sm-6">
                <ol class="breadcrumb float-sm-right">
                  <li class="breadcrumb-item"><a href="#">Home</a></li>
                  <li class="breadcrumb-item active">Dashboard v1</li>
                </ol>
              </div>
            </div>
          </div>
        </div>
    
        <section class="content">
          <div class="container-fluid">
        
            <div class="row">
              <div class="col-lg-3 col-md-6 col-12">
               
                <div class="small-box bg-white card-verde">
                  <div class="inner">
                    <h5>Exportaciones</h5>
                    <h3>$46,645</h3>

                    <p>Millones US $ 2019</p>
                  </div>
                  <div class="icon">
                    <i class="fas fa-dollar-sign"></i>
                  </div>
                </div>
              </div>
          
              <div class="col-lg-3 col-md-6 col-12">
              
                <div class="small-box bg-white card-rojo">
                  <div class="inner">
                    <h5>Exportaciones</h5>
                    <h3>$45,834</h3>

                    <p>Agosto / Octubre 2019</p>
                  </div>
                  <div class="icon">
                    <i class="fas fa-shopping-cart"></i>
                  </div>
                </div>
              </div>
        
              <div class="col-lg-3 col-md-6 col-12">
            
                <div class="small-box bg-white card-lila">
                  <div class="inner">
                    <h5>Importaciones</h5>
                    <h3>$7,46</h3>

                    <p>Variación 2018/2019</p>
                  </div>
                  <div class="icon">
                    <i class="fas fa-exchange-alt"></i>
                  </div>
                </div>
              </div>
           
              <div class="col-lg-3 col-md-6 col-12">
             
                <div class="small-box bg-white card-azul">
                  <div class="inner">
                    <h5>Exportaciones</h5>
                    <h3>$45.834</h3>

                    <p>Ultimos 7 días</p>
                  </div>
                  <div class="icon">
                    <i class="far fa-calendar-alt"></i>
                  </div>
                </div>
              </div>        
            </div>
      


            <div class="row">
              <section class="col-lg-6 connectedSortable">
                <div class="card">
                  <div class="card-header">
                    <h3 class="card-title">
                      Estadísticas de Exportación
                    </h3>
                  </div>
                  <div class="card-body">
                    <img src="img/exportacion.png" class="img-fluid" />
                  </div>
                </div>
              </section>
              </div>



            <div class="row">
              <section class="col-lg-6 connectedSortable">
                <div class="card">
                  <div class="card-header">
                    <h3 class="card-title">
                      Estadística de Importación
                    </h3>
                  </div>
                  <div class="card-body">
                    <img src="img/importacion.png" class="img-fluid"/>
                  </div>
                </div>
      
              </section>
            </div>



            <div class="row">
              <section class="col-lg-12 connectedSortable">       
                <div class="card">
                  <div class="card-header">
                    <h3 class="card-title">
                      Exportación del Perú por Sectores
                    </h3>
                  </div>
                  <div class="card-body">
                    <img src="img/exportacion-peru-sectores.png" class="img-fluid" />
                  </div>
                </div>
              </section>
            </div>
    



          </div>
        </section>

      </div>
	  
	  

                {/* <div className="content-wrapper">            
                    <div className="content-header">
                        <div className="container-fluid">
                            <div className="row mb-2">
                                <div className="col-sm-3">
                                    <h1 className="m-0 text-dark">Indicadores</h1>
                                </div>
                                <div class="col-sm-9"><ol class="breadcrumb float-sm-right"><li class="breadcrumb-item"><strong>Actualizado al: {ACTUALIZADO_AL_DIA} de {FN_LETRA_CAPITAL(FN_DEVOLVER_MES_LETRAS(ACTUALIZADO_AL_MES))} {ACTUALIZADO_AL_ANIO}</strong> (No Incluye Mes en Análisis Preliminar) &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;<a href="#">Home</a></li><li class="breadcrumb-item active">Dashboard v1</li></ol></div>
                            </div>
                        </div>
                    </div> 

                    <section className="content">        
                        <div className="container-fluid">
                            <div className="row">
                                <div className="col-lg-3 col-6">
                                    <div className="small-box bg-white card-verde">
                                        <div className="inner">
                                            <h5>Exportaciones</h5>
                                            <h3>${sTotal_Fob_01}</h3>                                      
                                            <p style={{ fontSize: '13px' }}>Millones US $ - {sMes} {sAnio}</p>
                                        </div>
                                        <div className="icon">
                                            <i className="fas fa-dollar-sign"></i>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-lg-3 col-6">

                                    <div className="small-box bg-white card-rojo">
                                        <div className="inner">
                                            <h5>Exportaciones</h5>
                                            <h3>${sTotal_Fob_02}</h3>
                                            <p style={{ fontSize: '13px' }}>Millones US $ - año {sAnioA}</p>
                                        </div>
                                        <div className="icon">
                                            <i className="fas fa-shopping-cart"></i>
                                        </div>
                                    </div>
                                </div>

                                <div className="col-lg-3 col-6">
                                    <div className="small-box bg-white card-lila">
                                        <div className="inner">
                                            <h5>Importaciones</h5>
                                            <h3>${sTotal_Fob_05}</h3>
                                            <p style={{ fontSize: '13px' }}>Millones US $ - {sMes} {sAnio}</p>
                                        </div>
                                        <div className="icon">
                                            <i className="fas fa-exchange-alt"></i>
                                        </div>
                                    </div>
                                </div>


                                <div className="col-lg-3 col-6">
                                    <div className="small-box bg-white card-azul">
                                        <div className="inner">
                                            <h5>Sectores</h5>
                                            <h3>${sTotal_Fob_03}</h3>
                                            <p style={{ fontSize: '13px' }}>Millones US $ - {sMes} {sAnio}</p>
                                        </div>
                                        <div className="icon">
                                            <i className="far fa-calendar-alt"></i>
                                        </div>
                                    </div>
                                </div>

                            </div>

                            <div className="row">
                                <section className="col-lg-6 connectedSortable">
                                    <div className="card">
                                        <div className="card-header">
                                            <h3 className="card-title">
                                                Estadísticas de Exportación
                                            </h3>
                                        </div>
                                        <div className="card-body">
                                            <HighchartsReact highcharts = {Highcharts} options = {optionExportacionesA} />                          
                                        </div>
                                    </div>
                                </section>

                                <section className="col-lg-6 connectedSortable">
                                    <div className="card">
                                        <div className="card-header">
                                            <h3 className="card-title">
                                                Estadística de Importaciones
                                            </h3>
                                        </div>
                                        <div className="card-body">
                                            <HighchartsReact highcharts = {Highcharts} options = {optionImportaciones} />                                   
                                        </div>
                                    </div>
                                </section>

                            </div>

                            <div className="row">
                                <section className="col-lg-12 connectedSortable">
                                    <div className="card">
                                        <div className="card-header">
                                            <h3 className="card-title">
                                                Exportación del Perú por Sectores 
                                            </h3>
                                        </div>
                                        <div className="card-body">
                                            <HighchartsReact highcharts = {Highcharts}  options = {optionSectores} /> 
                                        </div>
                                    </div>
                                </section>
                            </div>

                        </div>
                    </section>
                </div> */}



                <FooterSesion></FooterSesion>

                <div hidden id="spinner">
                    <span id="div_mensaje_spinner" className="div_comentario_spinner">
                    </span>
                </div>

            </React.Fragment >

        )
    }

}
