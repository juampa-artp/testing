import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import "./qr_show.css";

export default function QRCodeScreen() {
  const location = useLocation();
  const navigate = useNavigate();

  // CHANGED: Try to get data from location state (new user), 
  // OR look in localStorage (returning user who was redirected here)
  const finalPayload = location.state?.finalPayload || JSON.parse(localStorage.getItem('savedRegistration'));

  // States to manage the "Backend Communication" simulation
  const [isSubmitting, setIsSubmitting] = useState(true);
  
  // CHANGED: Initialize ticketId with whatever is in storage
  const [ticketId, setTicketId] = useState(localStorage.getItem('savedTicketId') || null);

  // --- 1. THE ROUTE GUARD ---
  if (!finalPayload) {
    if (!localStorage.getItem('savedTicketId')){
        return (
        <div className="participant">
        <div className="glass-blob blob-1" style={{ backgroundColor: '#ff4d4f' }}></div>
        <div className="glass-blob blob-3" style={{ backgroundColor: '#ff0000' }}></div>
        <div className="content-wrapper glass-panel forbidden-container">
          <h1 className="forbidden-title">403</h1>
          <h2 className="forbidden-subtitle">Acceso Denegado</h2>
          <button className="action-button primary qr-screen-button" onClick={() => navigate('/')}>
            Volver al inicio
          </button>
        </div>
      </div>
        );
    }
  }

  // --- 2. THE BACKEND SIMULATION ---
  useEffect(() => {
    // NEW: If they already have a ticket saved, skip the backend fetch entirely!
    if (localStorage.getItem('savedTicketId')) {
      setIsSubmitting(false);
      return; 
    }

    const sendDataToBackend = async () => {
      console.log("Sending to Python Backend:", finalPayload);
      
      // Simulate network delay
      setTimeout(() => {
        const mockBackendResponseId = `TICKET-${Math.floor(Math.random() * 1000000)}`;
        setTicketId(mockBackendResponseId);
        
        // NEW: Save the data into the browser's persistent memory
        localStorage.setItem('savedRegistration', JSON.stringify(finalPayload));
        localStorage.setItem('savedTicketId', mockBackendResponseId);

        setIsSubmitting(false); // Turn off the loading screen
      }, 2000); 
    };

    sendDataToBackend();
  }, [finalPayload]);

  // --- 3. THE RENDER LOGIC ---

  // State A: Show a loading screen while "communicating with backend"
  if (isSubmitting) {
    return (
      <div className="participant">
        <div className="glass-blob blob-1"></div>
        <div className="glass-blob blob-2"></div>
        <div className="glass-blob blob-3"></div>
        <div className="content-wrapper glass-panel loading-container">
          <h2 className="loading-title">Procesando tu registro...</h2>
          <p className="loading-text">Por favor, no cierres esta ventana.</p>
        </div>
      </div>
    );
  }

  // Context: The data we want the scanner to read. 
  // We include the Ticket ID, and a flag noting that it still needs a signature.
  const qrDataString = JSON.stringify({
    ticketId: ticketId,
    name: finalPayload.nombre,
    projects:finalPayload.selectedProjects,
    requiresSignature: true
  });

  // State B: Registration successful, show the QR Code
  return (
   <div className="participant">
      {/* THE AMBIENT GLOWING BLOBS */}
      <div className="glass-blob blob-1"></div>
      <div className="glass-blob blob-2"></div>
      <div className="glass-blob blob-3"></div>

      {/* THE MAIN FROSTED GLASS CONTAINER */}
      <div className="content-wrapper glass-panel qr-screen-container">
        
        <h1 className="qr-screen-title">¡Registro Exitoso!</h1>
        <p className="qr-screen-text">
          <strong>{finalPayload.nombre}</strong>, guarda este código QR. Lo necesitarás para confirmar tu asistencia y firmar tu entrada.
        </p>

        {/* --- THE QR CODE COMPONENT --- */}
        <div className="qr-code-container">
          <img 
            src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(qrDataString)}`} 
            alt="Ticket QR Code"
            className="qr-code-image"
          />
        </div>

        <p className="qr-code-id">
          ID: {ticketId}
        </p>

        <button 
          className="action-button primary qr-screen-button" 
          onClick={() => navigate('/')}
        >
          Finalizar y Volver al Inicio
        </button>

      </div>
    </div>
  );
}