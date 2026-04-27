import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import './dashboard.css';
import { useAuth } from '../auth_funcs.jsx'; 

const useProjects = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      await new Promise(resolve => setTimeout(resolve, 1000));
      setProjects([
        { id: 'p1', title: 'Bootcamp: Desarrollo Web', startDate: '2026-03-01', endDate: '2026-03-10', capacity: 20, registered: 15 }, 
        { id: 'p2', title: 'Taller de UI/UX', startDate: '2026-03-09', endDate: '2026-03-11', capacity: 15, registered: 15 },          
        { id: 'p3', title: 'Introducción a Python', startDate: '2026-03-15', endDate: '2026-03-17', capacity: 30, registered: 10 },    
        { id: 'p4', title: 'Machine Learning Avanzado', startDate: '2026-03-16', endDate: '2026-03-25', capacity: 10, registered: 12 }, 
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

// --- INLINE ICONS ---
const QRIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><rect x="7" y="7" width="3" height="3"></rect><rect x="14" y="7" width="3" height="3"></rect><rect x="7" y="14" width="3" height="3"></rect><rect x="14" y="14" width="3" height="3"></rect></svg>
);
const LogOutIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>
);
const SunIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>
);
const MoonIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>
);
// New Icons for Navigation
const MenuIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
);
const XIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
);
const HomeIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>
);
const FolderIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>
);
const UsersIcon = () => (
  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
);

export default function Dashboard() {
  const navigate = useNavigate();
  const { projects, loading, error, fetchProjects } = useProjects();
  const { logout } = useAuth();
  
  // State for controlling the mobile sidebar
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Dark mode state — persisted via localStorage
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('admin-dark-mode') === 'true';
  });

  const toggleDarkMode = () => {
    setIsDarkMode(prev => {
      localStorage.setItem('admin-dark-mode', String(!prev));
      return !prev;
    });
  };

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handelProjectPage = () => {
    navigate('/proyectos');
  };

  const handelProfile = () => {
    navigate('/perfil');
  };

  const totalCapacity = projects.reduce((acc, proj) => acc + proj.capacity, 0);
  const totalRegistered = projects.reduce((acc, proj) => acc + proj.registered, 0);
  const activeProjects = projects.length;

  return (
    <div className={`admin admin-layout${isDarkMode ? ' dark-mode' : ''}`}>
      
      {/* --- MOBILE OVERLAY --- */}
      {/* Clicking this dark background closes the menu on mobile */}
      <div 
        className={`sidebar-overlay ${isSidebarOpen ? 'open' : ''}`} 
        onClick={toggleSidebar}
      ></div>

      {/* --- SIDEBAR NAVIGATION --- */}
      <aside className={`admin-sidebar ${isSidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2 className="sidebar-brand">EventAdmin</h2>
          <button className="icon-button mobile-close-btn" onClick={toggleSidebar}>
            <XIcon />
          </button>
        </div>

        <nav className="sidebar-nav">
          <button className="nav-item active">
            <HomeIcon /> Resumen
          </button>
          <button className="nav-item" onClick={handelProjectPage}>
            <FolderIcon /> Proyectos
          </button>
          <button className="nav-item" onClick={handelProfile}>
            <UsersIcon /> Perfil
          </button>
        </nav>

        {/* Placing Logout at the bottom of the sidebar creates a clean separation of concerns */}
        <div className="sidebar-footer">
          <button className="nav-item dark-mode-toggle" onClick={toggleDarkMode} id="dark-mode-toggle">
            {isDarkMode ? <SunIcon /> : <MoonIcon />}
            <span>{isDarkMode ? 'Modo Claro' : 'Modo Oscuro'}</span>
            <div className={`toggle-switch ${isDarkMode ? 'active' : ''}`}>
              <div className="toggle-thumb"></div>
            </div>
          </button>
          <button className="nav-item logout-btn" onClick={handleLogout}>
            <LogOutIcon /> Salir
          </button>
        </div>
      </aside>

      {/* --- MAIN CONTENT AREA --- */}
      <div className="main-area">
        
        {/* HEADER */}
        <header className="admin-header">
          <div className="header-left">
            {/* Hamburger Button (Only visible on mobile) */}
            <button className="icon-button hamburger-btn" onClick={toggleSidebar}>
              <MenuIcon />
            </button>
            <h1 className="admin-header-title">Panel de Administración</h1>
          </div>
          
          <div className="header-actions">
            <button 
              className="action-button primary scanner-btn" 
              onClick={() => navigate('/escanear')}
            >
              <QRIcon />
              <span className="scanner-btn-text">Abrir Escáner</span>
            </button>
          </div>
        </header>

        {/* DASHBOARD CONTENT */}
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
                    const fillPercentage = Math.min((project.registered / project.capacity) * 100, 100);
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
    </div>
  );
}