
import { MainContent } from "../components/MainContent";
import fotoLocal from "../assets/local.jpeg"; 
import fotoMail from "../assets/mail.jpeg";   
export function Contacto() {
  return (
    <MainContent>
      <div className="contacto-page-wrapper">
        <h1 className="contacto-titulo-principal">Te podes contactar...</h1>

        <div className="contacto-grid">
          
          
          <div className="contacto-seccion">
            <div className="contacto-visual">
              <img src={fotoLocal} alt="Tienda Drinkbuuu" className="contacto-img-redondeada" />
            </div>
            <div className="contacto-info-box">
              <h3>Visita nuestra tienda</h3>
              <p>Av. Chivilcoy 12344, Ciudad Autonoma de Buenos Aires</p>
              <p>Lunes a Sábados de 10:00 a 20:00 hs.</p>
            </div>
          </div>

      
          <div className="contacto-seccion">
            <div className="contacto-visual">
            
              <img src={fotoMail} alt="Escríbenos por consultas" className="contacto-img-redondeada" />
            </div>
            <div className="contacto-info-box">
              <h3>Escríbenos por consultas</h3>
              <p>Envíanos un correo con tus dudas o pedidos</p>
              <p className="contacto-mail-destacado">drinkbuu@gmail.com</p>
            </div>
          </div>

        </div>
      </div>
    </MainContent>
  );
}