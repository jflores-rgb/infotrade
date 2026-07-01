import React, { Component } from "react";
import { json2excel } from '../../utils/json2excel';

class ExportarExcel extends React.Component {

  constructor(props) {
    super(props);

    this.exportarExcel = this.exportarExcel.bind(this);
  }

  exportarExcel() {
    let data = [
      {
        "userId": 1,
        "userPhoneNumber": "0008888888",
        "userAddress": 'xxxx',
        "date": '2013/09/10 09:10'  // string
      },
      {
        "userId": 2,
        "userPhoneNumber": 1888888888,
        "userAddress": 'xxxx',
        "date": new Date()
      },
      {
        "userId": 3,
        "userPhoneNumber": 1888888888,
        "userAddress": 'xxxx',
        "date": new Date()
      }
    ];


    try {
      json2excel({
        data,
        name: 'user-info-data',
        formateDate: 'yyyy/mm/dd'
      });
    } catch (e) {
      console.error('export error');
    }


  }


  render() {
    return (
      <button onClick={this.exportarExcel} >Exportar</button>
    )
  }
}

export default ExportarExcel;


