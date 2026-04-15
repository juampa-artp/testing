import { useNavigate } from 'react-router-dom';


export default function NotFound() {
  const navigate = useNavigate();

  return (
    <div className="content-wrapper glow-none forbidden-container">
      <h1 className='forbidden-title'>404</h1>
      <h2 className='forbidden-subtitle'>Página no encontrada</h2>
      <p className='forbidden-text'>
         ¿A dónde estás tratando de ir? por qué esa dirección no existe.
      </p>
      
      <button 
        className="action-button primary" 
        onClick={() => navigate('/')}
      >
        Volver al inicio
      </button>
    </div>
  );
}