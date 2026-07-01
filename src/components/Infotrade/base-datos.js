import React, { Component } from 'react';
import FooterSesion from '../Comunes/FooterSesion';
import HeaderReportes from '../Comunes/HeaderReportes';
import MenuLateral from '../Comunes/MenuLateral';
import { API_URL, FN_RECUPERA_TOKEN } from '../../Constantes';
import $ from "jquery";

export default class BaseDatos extends React.Component {

    componentDidMount() {

        document.body.className = "page";
        var datosSession = FN_RECUPERA_TOKEN();
        if (datosSession == null) {
            const spinner = document.getElementById("spinner");
            spinner.removeAttribute('hidden');
            $("#div_mensaje_spinner").html("Sesión expirada, por favor vuelva a ingresar sus credenciales");
            setTimeout(function () {
                window.location.href = '/login';
            }, 2000);
        }
    }

    render() {
        return (
            <React.Fragment>
                	<link rel="stylesheet" href="css/adminlte/css/adminlte.min.css" />
			<link rel="stylesheet" href="css/customM.css?" /> 
			<link rel="stylesheet" href="css/mainF.css?" /> 
                
            <HeaderReportes></HeaderReportes>
            <MenuLateral></MenuLateral>
               
                <div class="content-wrapper page">
			<section class="page-content">
				<div class="container-fluid page-bg">
					<div class="row align-items-center">
						<div class="col-12 col-md-8 col-xl-6">
							<h1 class="page-title">Suscripciones a <span>Bases de Datos</span></h1>
							<p>Obtén acceso a data importante sobre estudios y análisis de productos y servicios de todo el mundo, realizados por empresas líderes en investigación de mercado.</p>
							<div class="accordion" id="menu-bd">
								<div class="card">
									<ul class="page-buttons">
										<li>
											<a href="" data-toggle="collapse" data-target="#menu-01" aria-expanded="true" aria-controls="menu-01">
												<span class="icon-mundo fa-lg"></span> Cuantitativas <i class="fas fa-arrow-right fa-lg"></i>
											</a>
										</li>
									</ul>
									<div id="menu-01" class="collapse" data-parent="#menu-bd">
										<ul class="menu-bd-sub-items">
											<li>Comtrade
												<a target="_blank" href="https://comtrade.un.org/db/sysLoginAccess.aspx">Acceder</a>
												<a target="_blank" href="https://promperu365-my.sharepoint.com/personal/yyaipen_promperu_gob_pe/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fyyaipen%5Fpromperu%5Fgob%5Fpe%2FDocuments%2FFUENTES%20DE%20INFORMACI%C3%93N%20DE%20COMERCIO%20EXTERIOR%2FComercio%5FExterior%5FCOMTRADE&originalPath=aHR0cHM6Ly9wcm9tcGVydTM2NS1teS5zaGFyZXBvaW50LmNvbS86ZjovZy9wZXJzb25hbC95eWFpcGVuX3Byb21wZXJ1X2dvYl9wZS9FZy1CeWcwVEdBeENzUUk2Wm42NmVyZ0I1WGFKVzludXJudm9QS0lwZDFzMlB3P3J0aW1lPTlyYXNTUVhjMTBn">Tutorial</a>
											</li>
											<li>Veritrade
												<a target="_blank" href="https://www.veritradecorp.com/">Acceder</a>
												<a target="_blank" href="https://promperu365-my.sharepoint.com/personal/yyaipen_promperu_gob_pe/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fyyaipen%5Fpromperu%5Fgob%5Fpe%2FDocuments%2FFUENTES%20DE%20INFORMACI%C3%93N%20DE%20COMERCIO%20EXTERIOR%2FEstadisticas%5FVERITRADE&originalPath=aHR0cHM6Ly9wcm9tcGVydTM2NS1teS5zaGFyZXBvaW50LmNvbS86ZjovZy9wZXJzb25hbC95eWFpcGVuX3Byb21wZXJ1X2dvYl9wZS9FaTQ3ZEx1bTk5NURtOE5PRFhXb2RhNEJTMENGdzhkRHBfV1A0QnlwNWlLaUhnP3J0aW1lPVpjam1lZ1hjMTBn">Tutorial</a>
											</li>
											<li>Penta
												<a target="_blank" href="https://v5.penta-transaction.com/PortalPenta/inicio">Acceder</a>
												<a target="_blank" href="https://promperu365-my.sharepoint.com/personal/yyaipen_promperu_gob_pe/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fyyaipen%5Fpromperu%5Fgob%5Fpe%2FDocuments%2FFUENTES%20DE%20INFORMACI%C3%93N%20DE%20COMERCIO%20EXTERIOR%2FEstadisticas%5FPENTA&originalPath=aHR0cHM6Ly9wcm9tcGVydTM2NS1teS5zaGFyZXBvaW50LmNvbS86ZjovZy9wZXJzb25hbC95eWFpcGVuX3Byb21wZXJ1X2dvYl9wZS9FaUpBcTdCMDhfbEZxdy14M1A1OGdtY0IyMk1VdFZWNnZhUHRNMFVZLU1PRVpRP3J0aW1lPXVab3NwZ1hjMTBn">Tutorial</a>
											</li>
										</ul>
									</div>
								</div>
								<div class="card">
									<ul class="page-buttons">
										<li>
											<a href="" data-toggle="collapse" data-target="#menu-02" aria-expanded="true" aria-controls="menu-02">
												<span class="icon-mundo fa-lg"></span> Cualitativas <i class="fas fa-arrow-right fa-lg"></i>
											</a>
										</li>
									</ul>
									<div id="menu-02" class="collapse" data-parent="#menu-bd">
										<ul class="menu-bd-sub-items">
											<li>Euromonitor<a target="_blank" href="https://www.portal.euromonitor.com/portal/account/login">Acceder</a><a target="_blank" href="https://promperu365-my.sharepoint.com/personal/yyaipen_promperu_gob_pe/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fyyaipen%5Fpromperu%5Fgob%5Fpe%2FDocuments%2FFUENTES%20DE%20INFORMACI%C3%93N%20DE%20COMERCIO%20EXTERIOR%2FInteligencia%5FMercado%5FEUROMONITOR&originalPath=aHR0cHM6Ly9wcm9tcGVydTM2NS1teS5zaGFyZXBvaW50LmNvbS86ZjovZy9wZXJzb25hbC95eWFpcGVuX3Byb21wZXJ1X2dvYl9wZS9FdTgxSC1UV19KbExwekVPVGNjLXBoMEI0M2FWV2pPQ2ZZa0R0ZGEtbnZ0UVZBP3J0aW1lPUd1Vk9LUVRjMTBn">Tutorial</a></li>
											<li>Mintel<a target="_blank" href="https://portal.mintel.com/portal/login?next=/">Acceder</a><a target="_blank" href="https://promperu365-my.sharepoint.com/personal/yyaipen_promperu_gob_pe/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fyyaipen%5Fpromperu%5Fgob%5Fpe%2FDocuments%2FFUENTES%20DE%20INFORMACI%C3%93N%20DE%20COMERCIO%20EXTERIOR%2FInteligencia%5FMercado%5FMINTEL&originalPath=aHR0cHM6Ly9wcm9tcGVydTM2NS1teS5zaGFyZXBvaW50LmNvbS86ZjovZy9wZXJzb25hbC95eWFpcGVuX3Byb21wZXJ1X2dvYl9wZS9FanZNcFZSUHQ2OUVxckRoM2xkU2pnWUJYdWcyTmRmQkhnRm1hZC1TRUlKRzNnP3J0aW1lPUVvNEhTZ1RjMTBn">Tutorial</a></li>
											<li>WGSN<a target="_blank" href="https://www.wgsn.com/en/login/">Acceder</a><a target="_blank" href="https://promperu365-my.sharepoint.com/:f:/g/personal/yyaipen_promperu_gob_pe/EhYcmFj1eDNLiuxpn0T-TH4BHG9wmCAFjUqe3Hcb3I2oTw">Tutorial</a></li>
											<li>EMIS<a target="_blank" href="https://www.emis.com/">Acceder</a><a target="_blank" href="https://promperu365-my.sharepoint.com/personal/yyaipen_promperu_gob_pe/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fyyaipen%5Fpromperu%5Fgob%5Fpe%2FDocuments%2FFUENTES%20DE%20INFORMACI%C3%93N%20DE%20COMERCIO%20EXTERIOR%2FInteligencia%5FMercado%5FEMIS&originalPath=aHR0cHM6Ly9wcm9tcGVydTM2NS1teS5zaGFyZXBvaW50LmNvbS86ZjovZy9wZXJzb25hbC95eWFpcGVuX3Byb21wZXJ1X2dvYl9wZS9FcV9qRzFObndWaEJrSU9vbDhTXzZXWUJqMmFIODdJSnVpZ3RyTXZueEZVN1JnP3J0aW1lPXZldHZwd1RjMTBn">Tutorial</a></li>
											<li>Seafood Source<a target="_blank" href="https://www.seafoodsource.com/">Acceder</a><a target="_blank" href="https://promperu365-my.sharepoint.com/personal/yyaipen_promperu_gob_pe/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fyyaipen%5Fpromperu%5Fgob%5Fpe%2FDocuments%2FFUENTES%20DE%20INFORMACI%C3%93N%20DE%20COMERCIO%20EXTERIOR%2FPesca%5FSEADFOOD%20SOURCE&originalPath=aHR0cHM6Ly9wcm9tcGVydTM2NS1teS5zaGFyZXBvaW50LmNvbS86ZjovZy9wZXJzb25hbC95eWFpcGVuX3Byb21wZXJ1X2dvYl9wZS9FbjIxbFBfQ1EzSkp2ak9PSnJQbDBXSUJBbGxrNkIxN0Z1d01nazBOZ0lobllnP3J0aW1lPVQ4WUV4QVRjMTBn">Tutorial</a></li>
											<li>Global MRL<a target="_blank" href="https://www.bryantchristie.com/">Acceder</a><a target="_blank" href="https://promperu365-my.sharepoint.com/personal/yyaipen_promperu_gob_pe/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fyyaipen%5Fpromperu%5Fgob%5Fpe%2FDocuments%2FFUENTES%20DE%20INFORMACI%C3%93N%20DE%20COMERCIO%20EXTERIOR%2FPlaguicidas%5FGLOBAL%20MRL%20DATABASE&originalPath=aHR0cHM6Ly9wcm9tcGVydTM2NS1teS5zaGFyZXBvaW50LmNvbS86ZjovZy9wZXJzb25hbC95eWFpcGVuX3Byb21wZXJ1X2dvYl9wZS9FcmtGS2xCYnBNcEt2OTRKa0ZXY2E4WUJ1bmxSMmd6YWxKal9zR1haeEIybl9RP3J0aW1lPUxZRjJIUVhjMTBn">Tutorial</a></li>
											<li>Undercurrent News<a target="_blank" href="https://www.undercurrentnews.com/">Acceder</a><a target="_blank" href="https://promperu365-my.sharepoint.com/:f:/g/personal/yyaipen_promperu_gob_pe/EiaKlQLNsRJAgT_AWnFSotAB9G8_ml5JkA-WUf5pCNqJ4A">Tutorial</a></li>
										</ul>
									</div>
								</div>
								<div class="card">
									<ul class="page-buttons">
										<li>
											<a href="" data-toggle="collapse" data-target="#menu-03" aria-expanded="true" aria-controls="menu-03">
												<span class="icon-mundo fa-lg"></span> Compradores Internacionales <i class="fas fa-arrow-right fa-lg"></i>
											</a>
										</li>
									</ul>
									<div id="menu-03" class="collapse" data-parent="#menu-bd">
										<ul class="menu-bd-sub-items">
											<li>Hoovers
												<a target="_blank" href="https://app.avention.com/login">Acceder</a>
												<a target="_blank" href="https://promperu365-my.sharepoint.com/personal/yyaipen_promperu_gob_pe/_layouts/15/onedrive.aspx?id=%2Fpersonal%2Fyyaipen%5Fpromperu%5Fgob%5Fpe%2FDocuments%2FFUENTES%20DE%20INFORMACI%C3%93N%20DE%20COMERCIO%20EXTERIOR%2FCompradores%5FHOOVERS&originalPath=aHR0cHM6Ly9wcm9tcGVydTM2NS1teS5zaGFyZXBvaW50LmNvbS86ZjovZy9wZXJzb25hbC95eWFpcGVuX3Byb21wZXJ1X2dvYl9wZS9FZ251NEZFQmk5NVBoUWNSZGVGTWlCWUJlNjVMd2VLczhpQzNGMWNyckRaZWJ3P3J0aW1lPWRLbWI5UVhjMTBn">Tutorial</a>
											</li>
											<li>PIERS
												<a target="_blank" href="https://login.piers.com/">Acceder</a>
												<a target="_blank" href="https://promperu365-my.sharepoint.com/:f:/g/personal/yyaipen_promperu_gob_pe/EvGosWN0n0lDhD-L0gEYrSUBTZBnipcd3_2cIev_WIzo6g">Tutorial</a>
											</li>
										</ul>
									</div>
								</div>
							</div>
						</div>
						<div class="col">
							<figure>
								<img class="img-fluid" src="img/base-datos.png" alt="Bases de Datos"/>
							</figure>
						</div>
					</div>
				</div>
			</section>
		</div>

                
                
                <FooterSesion></FooterSesion>

                <div hidden id="spinner">
                    <span id="div_mensaje_spinner" className="div_comentario_spinner">
                    </span>
                </div>

            </React.Fragment >

        )
    }

}
