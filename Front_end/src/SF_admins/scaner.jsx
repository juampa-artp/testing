import "./scaner.css";
import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Scanner as QrScanner } from '@yudiel/react-qr-scanner';

// ==========================================
// 1. EMBEDDED MOCK BACKEND (Verification Hook)
// ==========================================
const useVerifyTicket = () => {
  const [isVerifying, setIsVerifying] = useState(false);

  const verifyTicket = async (scannedData) => {
    setIsVerifying(true);
    try {
      // Simulate network delay to the Python backend
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Mock validation logic: 
      // 80% chance of success, 20% chance of failure for testing the UI
      const isValid = Math.random() > 0.2; 
      
      if (isValid) {
        return { success: true, message: 'Acceso Permitido', name: 'Participante VIP' };
      } else {
        return { success: false, message: 'Ticket inválido o ya escaneado', name: null };
      }
    } finally {
      setIsVerifying(false);
    }
  };

  return { verifyTicket, isVerifying };
};

// ==========================================
// 2. ICONS
// ==========================================
const BackIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);

const CheckIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
    <polyline points="22 4 12 14.01 9 11.01"></polyline>
  </svg>
);

const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 24 24" fill="none" stroke="#EF4444" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="15" y1="9" x2="9" y2="15"></line>
    <line x1="9" y1="9" x2="15" y2="15"></line>
  </svg>
);

export default function Camera() {
    const navigate = useNavigate();
  const videoRef = useRef(null);
  
  // NEW: A hidden canvas used to extract pixel data from the video stream
  const canvasRef = useRef(null); 
  
  // NEW: A Ref to control the scanning loop. We use a Ref instead of State 
  // because we don't want the component to re-render 60 times a second!
  const isScanningRef = useRef(true); 

  const { verifyTicket, isVerifying } = useVerifyTicket();
  const [scanResult, setScanResult] = useState(null); 

  // --- THE SCANNING ENGINE ---



  // --- THE VERIFICATION PIPELINE ---
  const handleRealScan = async (scannedData) => {
    // Note: 'scannedData' is the raw string logged to the console
    const result = await verifyTicket(scannedData);
    setScanResult(result);

    // The "Pacing" Mechanism: Reset the scanner after 2.5 seconds
    setTimeout(() => {
      setScanResult(null);
      
      // Turn the engine back on for the next person in line
      isScanningRef.current = true; 
      
      // Technically, we need to manually restart the requestAnimationFrame loop here
      // However, to keep this template simple, we just log it for now.
      console.log("Scanner ready for the next code!");
      
      // In production, you would pull the 'tick' function out of the useEffect 
      // so you can call `requestAnimationFrame(tick)` right here to resume.
    }, 2500);
  };

  return (
    <>
       <div className="scanner-layout">
        
        <header className="scanner-header">
          <button className="back-button" onClick={() => navigate('/dashboard')}>
            <BackIcon />
          </button>
          <h2>Escáner de Entradas</h2>
        </header>

        <main className="scanner-viewport">
          
          <video ref={videoRef} className="video-feed" autoPlay playsInline muted />
          
          {/* NEW: The hidden canvas used by jsQR */}
          <canvas ref={canvasRef} style={{ display: 'none' }} />
          <div className="scanner-overlay">
              <QrScanner className="scanner"
                onScan={(result) => handleRealScan(result)}
                onError={(error) => console.log(error?.message)}
              />
            </div>

          {isVerifying && (
            <div style={{ zIndex: 5, background: 'rgba(0,0,0,0.7)', padding: '20px', borderRadius: '12px' }}>
              Verificando en el Main Bus...
            </div>
          )}

          {scanResult && (
            <div className={`result-overlay ${scanResult.success ? 'success' : 'error'}`}>
              {scanResult.success ? <CheckIcon /> : <XIcon />}
              <h1>
                {scanResult.message}
              </h1>
              {scanResult.name && (
                <p>{scanResult.name}</p>
              )}
              {/* Context: Displaying the raw string captured by the jsQR engine */}
              {scanResult.scannedData && (
                <div className="scanned-data-text">
                  Datos: {scanResult.scannedData}
                </div>
              )}
            </div>
          )}

        </main>
      </div>
    </>
  );
}