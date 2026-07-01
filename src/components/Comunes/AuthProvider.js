
import React, { createContext, useState, useEffect } from 'react';
import axios from 'axios';
import { API_URL, FN_GENERA_DATOS_FECH_ACT } from '../../Constantes';

export const DataContext = createContext();


export const DataProvider = ({ children }) => {
    const [dataFiltro, setDataFiltro] = useState({});
    const [data, setData] = useState({});
    const [dataRegion, setDataRegion] = useState([]);
    const [dataPais, setDataPais] = useState([]);
    const [dataNavigation, setDataNavigation] = useState([]);

    useEffect(() => {
        setDataFiltro({
            AnioDefault: "2022",
            Expo: {
                anioFiltro: '2022',
                filtroMesInicio: "01",
                filtroMesFin: "11"
            },
            Impo: {
                anioFiltro: '2022',
                filtroMesInicio: "01",
                filtroMesFin: "11"
            },
        });



        const urlPaises = `${API_URL}Comunes?TIPOCONSULTA=EjecutarPais`;
        axios.get(urlPaises).then(res => res.data)
            .then((data) => {
                var paisesInicial = [{
                    "TEXTO": "TODOS",
                    "VALOR": ""
                }];
                const PAISES = paisesInicial.concat(data.vResult);
                let FILTER_PAISES = [];
                PAISES.forEach(function (element) {
                    FILTER_PAISES.push({ VALOR: element.VALOR, TEXTO: element.TEXTO });
                });

                setDataPais(FILTER_PAISES);
            }).catch(error => {
                setDataPais([]);
            });

        const urlRegiones = `${API_URL}Comunes?TIPOCONSULTA=EjecutarDepartamento`;
        axios.get(urlRegiones).then(res => res.data)
            .then((data) => {
                let regionesInicial = [{
                    "DEPARTAMENTO": "TODOS",
                    "CODIGO_DEPARTAMENTO": ""
                }]
                const REGIONES = regionesInicial.concat(data.vResult);
                let FILTER_REGIONES = [];
                REGIONES.forEach(function (element) {
                    FILTER_REGIONES.push({ VALOR: element.CODIGO_DEPARTAMENTO, TEXTO: element.DEPARTAMENTO });
                });
                setDataRegion(FILTER_REGIONES);

            }).catch(error => {
                setDataRegion([]);
            });


        var url = `${API_URL}Comunes?TipoConsulta=EjecutarDatosFechaActualizada`;
        axios.get(url).then(res => res.data)
            .then((data) => {
                const DatosFechaActualizada = data.vResult;
                // this.setState({
                //     DatosFechaActualizada: data.vResult,
                //     MENSAJE_ACTUALIZACION_01: data.vResult[0].MENSAJE_ACTUALIZACION_01,
                //     MENSAJE_ACTUALIZACION_02: data.vResult[0].MENSAJE_ACTUALIZACION_02,
                //     MENSAJE_ACTUALIZACION_03: data.vResult[0].MENSAJE_ACTUALIZACION_03,
                //     MENSAJE_ACTUALIZACION_04: data.vResult[0].MENSAJE_ACTUALIZACION_04,
                //     MENSAJE_PROCESO_EXPO: data.vResult[0].MENSAJE_PROCESO_EXPO,
                //     MENSAJE_PROCESO_IMPO: data.vResult[0].MENSAJE_PROCESO_IMPO
                // });

                var vFECHA_ACT = DatosFechaActualizada[0].FECHA_ACT;
                var vFECHA_ACT_M30D = DatosFechaActualizada[0].FECHA_ACT_M30D;
                var vFECHA_ACT_M30D_ULTIMO_DIA = DatosFechaActualizada[0].FECHA_ACT_M30D_ULTIMO_DIA;
                var vDIA = DatosFechaActualizada[0].DIA;
                var vANIO = DatosFechaActualizada[0].ANIO;
                var vMES_CONSULTA = DatosFechaActualizada[0].MES_CONSULTA;
                var vMES_CONSULTA_VALIDAR = DatosFechaActualizada[0].MES_CONSULTA_VALIDAR;
                var vMES_CONSULTA_VALIDAR_IMP = DatosFechaActualizada[0].MES_CONSULTA_VALIDAR_IMP;
                var vMENSAJE_ACTUALIZACION_01 = DatosFechaActualizada[0].MENSAJE_ACTUALIZACION_01;
                var vMENSAJE_ACTUALIZACION_02 = DatosFechaActualizada[0].MENSAJE_ACTUALIZACION_02;
                var vMENSAJE_ACTUALIZACION_03 = DatosFechaActualizada[0].MENSAJE_ACTUALIZACION_03;
                var vMENSAJE_ACTUALIZACION_04 = DatosFechaActualizada[0].MENSAJE_ACTUALIZACION_04;
                var MENSAJE_PROCESO_EXPO = DatosFechaActualizada[0].MENSAJE_PROCESO_EXPO;
                var MENSAJE_PROCESO_IMPO = DatosFechaActualizada[0].MENSAJE_PROCESO_IMPO;

                FN_GENERA_DATOS_FECH_ACT(vFECHA_ACT, vFECHA_ACT_M30D, vFECHA_ACT_M30D_ULTIMO_DIA, vDIA, vANIO,
                    vMES_CONSULTA, vMES_CONSULTA_VALIDAR, vMES_CONSULTA_VALIDAR_IMP, vMENSAJE_ACTUALIZACION_01, vMENSAJE_ACTUALIZACION_02, vMENSAJE_ACTUALIZACION_03, vMENSAJE_ACTUALIZACION_04, MENSAJE_PROCESO_EXPO, MENSAJE_PROCESO_IMPO);

            }).catch(error => {
                // alert('Error de comunicación con el Backend');
            });

    }, []);

    return (
        <DataContext.Provider value={{
            data, setData,
            dataRegion, setDataRegion,
            dataPais, setDataPais,
            dataNavigation, setDataNavigation
        }}>
            {children}
        </DataContext.Provider>
    );
}

