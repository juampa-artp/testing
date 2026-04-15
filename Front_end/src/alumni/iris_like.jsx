import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import "./iris_like.css";

export default function ProjectPage() {
  const location = useLocation();
  const navigate = useNavigate();

  // Context: If they already completed the flow, redirect them to the QR screen automatically
  useEffect(() => {
    // Revisa la memoria permanente del navegador
    if (localStorage.getItem('savedTicketId')) {
      // Si encuentra el ID, los expulsa de esta pantalla y los manda al QR
      navigate('/qr-code-screen');
    }
  }, [navigate]);

  // because we WANT it to be undefined if they didn't register.
  const participantData = location.state?.participantData;

  // --- 1. THE ROUTE GUARD (CUSTOM ERROR PAGE) ---
  // If the data is missing, React returns THIS block and completely ignores the rest of the file.
  if (!participantData) {
    return (
      <div className="participant">
        <div className="glass-blob blob-1" style={{ backgroundColor: '#ff4d4f' }}></div>
        <div className="glass-blob blob-3" style={{ backgroundColor: '#ff0000' }}></div>
        <div className="glass-panel" style={{ margin: '10vh auto', textAlign: 'center' }}>
          <h1 style={{ fontSize: '4rem', color: 'var(--text-color)', margin: '0' }}>403</h1>
          <h2 style={{ color: 'var(--text-color)', marginTop: '10px' }}>Acceso Denegado</h2>
          <p style={{ opacity: 0.8, marginBottom: '30px' }}>
            Parece que intentaste acceder a la página de proyectos directamente. Por favor, completar tu registro primero.
          </p>
          <button 
            className="action-button primary" 
            onClick={() => navigate('/')}
            style={{ backgroundColor: 'var(--text-color)', color: 'var(--bg-color)' }}
          >
            Volver al inicio
          </button>
        </div>
      </div>
    );
  }

  // --- 2. MOCK DATA (Date Ranges) ---
  // Context: Changed from a single 'date' to 'startDate' and 'endDate'
  const [projects, setProjects] = useState([
    { id: 'p1', title: 'Bootcamp: Desarrollo Web', startDate: '2026-03-01', endDate: '2026-03-10' }, // 10 days
    { id: 'p2', title: 'Taller de UI/UX', startDate: '2026-03-09', endDate: '2026-03-11' },          // 3 days (Overlaps p1 at the end)
    { id: 'p3', title: 'Introducción a Python', startDate: '2026-03-15', endDate: '2026-03-17' },    // 3 days (Clear)
    { id: 'p4', title: 'Machine Learning Avanzado', startDate: '2026-03-16', endDate: '2026-03-25' },// 10 days (Overlaps p3)
    { id: 'p5', title: 'Marketing Digital', startDate: '2026-03-28', endDate: '2026-03-29' },        // 2 days (Clear)
  ]);

  const [selectedIds, setSelectedIds] = useState([]);
  
  // NEW: State to track if the terms are accepted
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  // --- 3. THE DATE RANGE OVERLAP LOGIC ---
  const hasDateConflict = (projectToCheck) => {
    // Convert the target project's dates into comparable numbers (timestamps)
    const newStart = new Date(projectToCheck.startDate + 'T00:00:00').getTime();
    const newEnd = new Date(projectToCheck.endDate + 'T23:59:59').getTime();

    return selectedIds.some(selectedId => {
      const selectedProject = projects.find(p => p.id === selectedId);
      
      const selStart = new Date(selectedProject.startDate + 'T00:00:00').getTime();
      const selEnd = new Date(selectedProject.endDate + 'T23:59:59').getTime();

      // The universal formula for checking if two date ranges overlap:
      return (newStart <= selEnd) && (selStart <= newEnd);
    });
  };

  // --- 4. THE SELECTION HANDLER ---
  const handleToggleProject = (project) => {
    const isAlreadySelected = selectedIds.includes(project.id);

    if (isAlreadySelected) {
      setSelectedIds(selectedIds.filter(id => id !== project.id));
    } else {
      if (selectedIds.length >= 2) {
        alert("Solo puedes seleccionar un máximo de 2 proyectos.");
        return;
      }
      setSelectedIds([...selectedIds, project.id]);
    }
  };

  const handleFinalSubmit = () => {
    if (selectedIds.length === 0) {
      alert("Por favor selecciona al menos un proyecto.");
      return;
    }
    
    // NEW: Block submission if terms are not accepted
    if (!acceptedTerms) {
      alert("Debes aceptar los términos y condiciones para continuar.");
      return;
    }

    const finalPayload = {
      ...participantData,
      selectedProjects: selectedIds
    };

    console.log("Ready to send to Backend ->", finalPayload);
    navigate('/qr-code-screen',{ state: { finalPayload: finalPayload } }); 
  };

  // --- HELPER FUNCTIONS FOR UI ---
  // Formats to "1 Mar - 10 Mar"
  const formatDateRange = (start, end) => {
    const options = { month: 'short', day: 'numeric' };
    const sDate = new Date(start + 'T12:00:00').toLocaleDateString('es-ES', options);
    const eDate = new Date(end + 'T12:00:00').toLocaleDateString('es-ES', options);
    return `${sDate} - ${eDate}`;
  };

  // Calculates total days inclusive (e.g. 1st to 3rd = 3 days)
  const calculateDuration = (start, end) => {
    const date1 = new Date(start);
    const date2 = new Date(end);
    const diffTime = Math.abs(date2 - date1);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; 
    return `${diffDays} días`;
  };

  return (
    <div className="participant">
      
      {/* --- THE AMBIENT GLOWING BLOBS --- */}
      <div className="glass-blob blob-1"></div>
      <div className="glass-blob blob-2"></div>
      <div className="glass-blob blob-3"></div>

      {/* --- THE MAIN FROSTED GLASS CONTAINER --- */}
      {/* Context: We merge 'glass-panel' with 'project-page-container' but override the max-width to 800px so it's wider than the login box */}
      <div className="project-page-container glass-panel" >
        
        <h1>Selección de Proyectos</h1>
        <p>
          Hola <strong>{participantData.nombre || "Participante"}</strong>, selecciona hasta 2 proyectos. (Seleccionados: {selectedIds.length}/2)
        </p>
        <p className="project-page-subtitle">
          * No puedes elegir proyectos cuyas fechas se empalmen.
        </p>

        {/* --- THE PROJECT LIST --- */}
        <div className="project-list">
          {projects.map((project) => {
            const isSelected = selectedIds.includes(project.id);
            const isDisabled = !isSelected && hasDateConflict(project);

            return (
              <div 
                key={project.id}
                onClick={() => {
                  if (!isDisabled) handleToggleProject(project);
                }}
                /* Context: Uses the dynamic classes you set up, styled by iris_like.css */
                className={`project-item ${isSelected ? 'selected' : ''} ${isDisabled ? 'disabled' : ''}`}
              >
                <div className="project-item-details">
                  <h3 className="project-title">{project.title}</h3>
                  
                  {/* Visual Date and Duration Tags */}
                  <div className="project-tags">
                    <span className="project-tag date">
                      📅 {formatDateRange(project.startDate, project.endDate)}
                    </span>
                    <span className="project-tag duration">
                      ⏳ {calculateDuration(project.startDate, project.endDate)}
                    </span>
                  </div>
                </div>
                
                <div className="project-status">
                  {isSelected && <span className="selected-text">✓ Seleccionado</span>}
                  {isDisabled && <span className="conflict-text">Conflicto de fechas</span>}
                </div>
              </div>
            );
          })}
        </div>

        {/* --- TERMS & CONDITIONS --- */}
        <div className="terms-container">
          <input 
            type="checkbox" 
            id="terms" 
            checked={acceptedTerms}
            onChange={(e) => setAcceptedTerms(e.target.checked)}
            className="terms-checkbox"
          />
          <label htmlFor="terms" className="terms-label">
            He leído y acepto los <a href="#" className="terms-link">términos y condiciones</a>.
          </label>
        </div>

        {/* --- SUBMIT BUTTON --- */}
        <button 
          className="action-button primary submit-button" 
          onClick={handleFinalSubmit}
        >
          Confirmar Registro
        </button>

      </div>
    </div>
  );
}