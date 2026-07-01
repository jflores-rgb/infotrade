import React, { Component } from 'react';
import ReactDOM from 'react-dom';  
import { Link } from 'react-router-dom';

class Navegacion extends React.Component {
  
    render() {
        return (
            <ul>
                <li><Link to="/partidasbolsa" >Partidas Bolsa</Link></li>
                <li><Link to="/partidabolsaxempresa" >Partidas Bolsa por Empresa</Link></li>
                <li><Link to="/partidabolsaxpartida" >Partidas Bolsa por Partida</Link></li>
            </ul>
        )
    }
}

export default Navegacion;
