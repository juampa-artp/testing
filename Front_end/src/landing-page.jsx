import "./landing-page.css";
import userIcon from './assets/man-svgrepo-com.svg';
import qrIcon from './assets/qr-scan-svgrepo-com.svg';
import registrosIcon from './assets/book-closed-svgrepo-com.svg';
import dataIcon from './assets/graphic-svgrepo-com.svg';
import { Navigate, useNavigate } from 'react-router-dom';

function LandingPage() {
  const navigate = useNavigate();
  return (
   <div className="split-screen-container">
        {/* --- LEFT PARTITION: PARTICIPANTES --- */}
        {/* Context: Uses the .participant class from main.css for variables, and .participant-side for local layout */}
        <section className="partition participant participant-side">
          <h1>Participantes</h1>
          {/* Context: Added a subtitle to give the page a bit more breathing room and context */}
          <p>
            Regístrate en los proyectos, talleres y conferencias del evento.
          </p>

          <div className="content-wrapper">
            <div className="feature-list">
              <div className="feature-item">
                <img src={userIcon} alt="User Icon" className="local-icon" />
                Pon tus datos
              </div>
              <div className="feature-item">
                {/* Context: You can add an icon here later to match the others! */}
                Elige tus proyectos
              </div>
              <div className="feature-item">
                <img src={qrIcon} alt="QR Icon" className="local-icon" />
                Realiza tu QR
              </div>
            </div>
            <button className="action-button primary" onClick={()=> navigate("/registro")}>
              Iniciar registro
            </button>
          </div>
        </section>

        {/* --- RIGHT PARTITION: ADMINS Y COLABORADORES --- */}
        {/* Context: Uses the .admin class from main.css for cosmic variables */}
        <section className="partition admin admin-side">
          <h1>Admins y Colab</h1>
          <p>
            Control de acceso y gestión de capacidad de los proyectos.
          </p>

          <div className="content-wrapper">
            {/* Context: Kept the Login button above the features as per your wireframe logic */}
            <button className="action-button primary" onClick={()=> navigate("/login")}>
              Login
            </button>
            <div className="feature-list">
              <div className="feature-item">
                <img src={dataIcon} alt="Data Icon" className="local-icon" />
                Ve estadísticas de tus proyectos
              </div>
              <div className="feature-item">
                <img src={qrIcon} alt="QR Icon" className="local-icon" />
                Escaneo de QR
              </div>
              <div className="feature-item">
                <img src={registrosIcon} alt="Registers Icon" className="local-icon" />
                Manejo de registros
              </div>
            </div>
          </div>
        </section>

      </div>
  );
}

export default LandingPage;