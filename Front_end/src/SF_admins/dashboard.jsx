import React, { useEffect, useState, useCallback} from 'react';
import { useNavigate } from 'react-router-dom';
import './dashboard.css';

const useProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      // Simulate a 1-second network delay to test our loading states
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Fake Data Payload
      setProjects([
        { id: 'p1', title: 'Bootcamp: Desarrollo Web', startDate: '2026-03-01', endDate: '2026-03-10', capacity: 20, registered: 15 }, 
        { id: 'p2', title: 'Taller de UI/UX', startDate: '2026-03-09', endDate: '2026-03-11', capacity: 15, registered: 15 },          
        { id: 'p3', title: 'Introducción a Python', startDate: '2026-03-15', endDate: '2026-03-17', capacity: 30, registered: 10 },    
        { id: 'p4', title: 'Machine Learning Avanzado', startDate: '2026-03-16', endDate: '2026-03-25', capacity: 10, registered: 12 }, // Intentionally overbooked to test danger colors
        { id: 'p5', title: 'Marketing Digital', startDate: '2026-03-28', endDate: '2026-03-29', capacity: 50, registered: 5 },  
      ]);
    } catch (err) {
      setError("Error al conectar con el servidor para obtener proyectos.");
    } finally {
      setLoading(false);
    }
  }, []);

  return { projects, loading, error, fetchProjects };
};

// Using inline SVG icons to keep the component self-contained
const QRIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
    <rect x="7" y="7" width="3" height="3"></rect>
    <rect x="14" y="7" width="3" height="3"></rect>
    <rect x="7" y="14" width="3" height="3"></rect>
    <rect x="14" y="14" width="3" height="3"></rect>
  </svg>
);

const LogOutIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
    <polyline points="16 17 21 12 16 7"></polyline>
    <line x1="21" y1="12" x2="9" y2="12"></line>
  </svg>
);

export default function Dashboard() {
  const navigate = useNavigate();
  // We extract exactly what we need from our global hook
  const { projects, loading, error, fetchProjects } = useProjects();

  // Fetch the data when the dashboard mounts
  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleLogout = () => {
    // In a real app, you would clear the token here
    navigate('/login');
  };

  // Quick calculations for the Top Stats
  const totalCapacity = projects.reduce((acc, proj) => acc + proj.capacity, 0);
  const totalRegistered = projects.reduce((acc, proj) => acc + proj.registered, 0);
  const activeProjects = projects.length;

  return (
    <div className="admin admin-layout">
      
      {/* --- HEADER --- */}
      <header className="admin-header">
        <h1 className="admin-header-title">Panel de Administración</h1>
        <div style={{ display: 'flex', gap: '15px' }}>
          {/* THE DEDICATED CAMERA ROUTE BUTTON */}
          <button 
            className="action-button primary" 
            style={{ padding: '10px 20px', fontSize: '1rem', gap: '8px', backgroundColor: 'var(--admin-accent)' }}
            onClick={() => navigate('/escanear')}
          >
            <QRIcon />
            Abrir Escáner
          </button>
          
          <button 
            className="action-button" 
            style={{ padding: '10px 20px', fontSize: '1rem', gap: '8px', backgroundColor: 'transparent', color: 'var(--admin-text-main)', border: '1px solid var(--admin-card-border)' }}
            onClick={handleLogout}
          >
            <LogOutIcon />
            Salir
          </button>
        </div>
      </header>

      {/* --- MAIN CONTENT --- */}
      <main className="admin-content">
        
        {loading && <p>Cargando datos desde el Main Bus...</p>}
        {error && <p style={{ color: 'red' }}>{error}</p>}

        {!loading && !error && (
          <>
            {/* STATS ROW */}
            <div className="stats-grid">
              <div className="stat-card">
                <span className="stat-title">Proyectos Activos</span>
                <p className="stat-value">{activeProjects}</p>
              </div>
              <div className="stat-card">
                <span className="stat-title">Total Registrados</span>
                <p className="stat-value">{totalRegistered}</p>
              </div>
              <div className="stat-card">
                <span className="stat-title">Capacidad Global</span>
                <p className="stat-value">{totalCapacity}</p>
              </div>
            </div>

            {/* PROJECTS LIST WITH PROGRESS BARS */}
            <div className="projects-section">
              <h2 style={{ marginTop: 0, marginBottom: '20px' }}>Estado de Proyectos</h2>
              
              <div className="project-list-container">
                {projects.map(project => {
                  // Calculate Fill Percentage
                  const fillPercentage = Math.min((project.registered / project.capacity) * 100, 100);
                  
                  // Determine Color State
                  let progressClass = '';
                  if (fillPercentage >= 100) progressClass = 'danger';
                  else if (fillPercentage >= 80) progressClass = 'warning';

                  return (
                    <div className="project-row" key={project.id}>
                      <div className="project-info">
                        <h4>{project.title}</h4>
                        <p>{project.startDate} - {project.endDate}</p>
                      </div>
                      
                      <div className="project-stats" style={{ textAlign: 'center' }}>
                        <strong>{project.registered}</strong> / {project.capacity}
                        <br />
                        <span style={{ fontSize: '0.8rem', color: 'var(--admin-text-muted)' }}>Registrados</span>
                      </div>
                      
                      <div className="project-capacity">
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', marginBottom: '4px' }}>
                          <span>Ocupación</span>
                          <span>{Math.round(fillPercentage)}%</span>
                        </div>
                        <div className="progress-container">
                          <div 
                            className={`progress-fill ${progressClass}`} 
                            style={{ width: `${fillPercentage}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}