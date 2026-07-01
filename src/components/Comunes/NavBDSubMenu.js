import React, { Component } from 'react';

class NavBDSubMenu extends React.Component {

    render() {
        return (
            <React.Fragment>
                <div className="page-sub-menu">
                    <div className="row justify-content-end">
                        <div className="col-10">
                            <ul>
                                <li><a href="base-datos-cualitativas">Cualitativas</a></li>
                                <li><i className="fas fa-chevron-right"></i></li>
                                <li><a href="base-datos-cuantitativas">Cuantitativas</a></li>
                                <li><i className="fas fa-chevron-right"></i></li>
                                <li><a href="base-datos-compradores">Compradores Internacionales</a></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </React.Fragment>
        )
    }
}

export default NavBDSubMenu;
