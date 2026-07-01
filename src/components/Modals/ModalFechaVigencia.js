import React, { useState } from 'react';
import Modal from "react-awesome-modal";
import DatePicker, { registerLocale, setDefaultLocale } from "react-datepicker";

import "react-datepicker/dist/react-datepicker.css";
import es from 'date-fns/locale/es';
registerLocale('es', es)



const ModalFechaVigencia = (props) => {
    // var today = new Date();
    // var result = new Date();
    // result.setDate(today.getDate() + 1);

    const ERROR = props.errorToVigencia;
    const VISIBLE = props.addToVigencia;
    const TOGGLE_MODAL = props.showModalVigencia;
    const [startDate, setStartDate] = useState();


    return (
        <Modal visible={VISIBLE} width="70%" height="200" align="center" effect="fadeInUp" onClickAway={TOGGLE_MODAL}>
            <div className="container">
                <br></br>
                <h2 align="center" style={{ color: 'red', fontWeight: 'bold', fontSize: '15px' }}>Actualizar Vigencia </h2>
                <br></br>

                <div style={{ display: "flex", justifyContent: "center" }}>
                    <label className="col-form-label"><span className="label-red">Seleccione la fecha de vigencia </span></label>
                    <div className="col-sm-4">
                        <DatePicker
                            dateFormat="dd/MM/yyyy"
                            locale="es"
                            placeholderText='dd/mm/aaaa'
                            selected={props.currentDate}
                            onChange={(date) => props.setModalVigencia(date)}
                            minDate={props.currentDate} />
                    </div>
                </div>
                <br />
                {(ERROR) ?
                    <h2 align="center" style={{ color: 'red', fontWeight: 'bold', fontSize: '15px' }}>La fecha es requerida. </h2>
                    : null}
                <div>
                    <table align="center">
                        <tbody>
                            <tr>
                                <td>
                                    <button style={{ borderRadius: '100px', fontWeight: 'bold', color: 'white', borderColor: 'red', width: '150px', backgroundColor: 'red' }} type="button" id="BTN_ENVIARCORREO" disabled={(props.currentDate == "" || props.currentDate == null)} onClick={() => props.handleUpdateVigencia(props.currentDate)}>
                                        Guardar
                                    </button>
                                    &nbsp;&nbsp;&nbsp;&nbsp;
                                </td>
                                <td>
                                    &nbsp;&nbsp;&nbsp;&nbsp;
                                    <button style={{ borderRadius: '100px', fontWeight: 'bold', color: 'white', borderColor: 'red', width: '150px', backgroundColor: 'red' }} type="button" id="FAD_actualizarEstado" onClick={TOGGLE_MODAL}>
                                        Cancelar
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </Modal>
    )
}
export default ModalFechaVigencia;