import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './project_detille.css';
import { useAuth } from '../auth_funcs.jsx'; 

// --- INLINE ICONS (Project Editor Specific) ---
const EditIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"></path><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"></path></svg>;
const SaveIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline></svg>;
const InfoIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"></circle><line x1="12" y1="16" x2="12" y2="12"></line><line x1="12" y1="8" x2="12.01" y2="8"></line></svg>;
const ArrowLeftIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>;

// --- INLINE ICONS (Sidebar Navigation) ---
const HomeIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>;
const FolderIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>;
const UsersIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>;
const UserIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>;
const MenuIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>;
const XIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
const LogOutIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>;
const QRIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><rect x="7" y="7" width="3" height="3"></rect><rect x="14" y="7" width="3" height="3"></rect><rect x="7" y="14" width="3" height="3"></rect><rect x="14" y="14" width="3" height="3"></rect></svg>;
const SunIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>;
const MoonIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>;


export default function ProjectEditor() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  
  // --- LAYOUT STATE ---
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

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

  // --- EDITOR STATE ---
  const [activeTab, setActiveTab] = useState('detalles');
  const [isEditing, setIsEditing] = useState(false);
  
  // --- ROLE & MODAL STATE ---
  const [userRole, setUserRole] = useState('colaborador'); 
  const [selectedParticipant, setSelectedParticipant] = useState(null);
  const [transferTarget, setTransferTarget] = useState('');

  // --- 2-STEP DELETION STATE ---
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [deleteConfirmationText, setDeleteConfirmationText] = useState('');

  // MOCK DATA
  const availableProjects = [
    { id: 'p1', name: 'Bootcamp: Desarrollo Web' },
    { id: 'p2', name: 'Taller de UI/UX' },
    { id: 'p3', name: 'Introducción a Python' }
  ];

  const [project, setProject] = useState({
    name: "Proyecto V",
    registered: 3,
    capacity: 12,
    description: "Desarrollo de un sistema de registro de asistencias mediante códigos QR y validación criptográfica en tiempo real.",
    workModel: "Híbrido",
    profile: "Para carreras de Ingeniería, Sistemas, o afines.",
    period: "Semestre Ago-Dic 2026"
  });

  const participants = [
    { id: 1, name: "Alejandro Martinez", career: "Ingeniería en Sistemas" },
    { id: 2, name: "Sofía Castro", career: "Diseño Industrial" },
    { id: 3, name: "Daniel Rocha", career: "Ingeniería de Software" }
  ];

  const percentage = Math.round((project.registered / project.capacity) * 100);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProject(prev => ({ ...prev, [name]: value }));
  };

  const toggleEdit = () => {
    if (isEditing) {
      console.log("Guardando datos al Main Bus:", project);
    }
    if (!isEditing === false) {
      setShowDeleteConfirm(false);
      setDeleteConfirmationText('');
    }
    setIsEditing(!isEditing);
  };

  const handleTransfer = () => {
    alert(`Main Bus Action: ${selectedParticipant.name} transferido al proyecto seleccionado.`);
    setSelectedParticipant(null);
    setTransferTarget('');
  };

  const handleDelete = () => {
    if (window.confirm(`¿Estás seguro de que deseas eliminar a ${selectedParticipant.name} del proyecto?`)) {
      alert(`Main Bus Action: ${selectedParticipant.name} eliminado del evento.`);
      setSelectedParticipant(null);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <>
      
      {/* Wrapper matching dashboard.css architecture */}
      <div className={`admin admin-layout${isDarkMode ? ' dark-mode' : ''}`}>
        
        {/* --- MOBILE OVERLAY --- */}
        <div className={`sidebar-overlay ${isSidebarOpen ? 'open' : ''}`} onClick={toggleSidebar}></div>

        {/* --- SIDEBAR NAVIGATION --- */}
        <aside className={`admin-sidebar ${isSidebarOpen ? 'open' : ''}`}>
          <div className="sidebar-header">
            <h2 className="sidebar-brand">EventAdmin</h2>
            <button className="icon-button mobile-close-btn" onClick={toggleSidebar}>
              <XIcon />
            </button>
          </div>

          <nav className="sidebar-nav">
            <button className="nav-item" onClick={() => navigate('/dashboard')}>
              <HomeIcon /> Resumen
            </button>
            {/* Active state points to Mis Proyectos */}
            <button className="nav-item active">
              <FolderIcon /> Proyectos
            </button>
            <button className="nav-item" onClick={() => navigate('/perfil')}>
              <UserIcon /> Perfil
            </button>
          </nav>

          <div className="sidebar-footer">
            <button className="nav-item dark-mode-toggle" onClick={toggleDarkMode} id="dark-mode-toggle-projects">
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
              <button className="icon-button hamburger-btn" onClick={toggleSidebar}>
                <MenuIcon />
              </button>
              <h1 className="admin-header-title">Edición de Proyecto</h1>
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

          {/* PAGE CONTENT */}
          <main className="admin-content">
            
            {/* SUB-HEADER & ACTIONS */}
            <div className="header-bar">
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <button className="back-btn" onClick={() => navigate('/dashboard')}>
                  <ArrowLeftIcon />
                </button>
                <h2 style={{ margin: 0, opacity: 0.8 }}>Regresar al Dashboard</h2>
              </div>
              
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flexWrap: 'wrap' }}>
                
                {/* NEW PROJECT BUTTON (Admins only) */}
                {userRole === 'admin' && (
                  <button 
                    className="action-btn btn-save" 
                    style={{ backgroundColor: '#10B981', color: 'white' }}
                    onClick={() => alert('Main Bus Action: Abriendo formulario de Nuevo Proyecto')}
                  >
                    + Nuevo Proyecto
                  </button>
                )}

                {/* DEV TOGGLE */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--admin-surface)', padding: '8px 15px', borderRadius: '8px', border: '1px solid var(--admin-card-border)' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--admin-text-muted)' }}>Simular Vista:</span>
                  <select 
                    value={userRole} 
                    onChange={(e) => setUserRole(e.target.value)} 
                    style={{ border: 'none', outline: 'none', color: 'var(--admin-text-main)', fontWeight: 'bold', cursor: 'pointer', background: 'transparent' }}
                  >
                    <option value="colaborador">Colaborador</option>
                    <option value="admin">Administrador</option>
                  </select>
                </div>
              </div>
            </div>

            {/* STATUS CARD */}
            <div className="status-card">
              <div className="status-title">
                <p>Vista de Proyecto</p>
                <h1>{project.name}</h1>
              </div>
              <div className="capacity-widget">
                <div className="capacity-numbers">
                  <h2>{project.registered} <span style={{color: 'var(--admin-text-muted)'}}>/ {project.capacity}</span></h2>
                  <p>Registros</p>
                </div>
                <div className="progress-circle" style={{ background: `conic-gradient(#334EAC ${percentage}%, #E2E8F0 0)` }}>
                  <div className="progress-inner">{percentage}%</div>
                </div>
              </div>
            </div>

            {/* TABS NAVIGATION */}
            <div className="tabs">
              <button 
                className={`tab-btn ${activeTab === 'detalles' ? 'active' : ''}`}
                onClick={() => setActiveTab('detalles')}
              >
                <InfoIcon /> Detalles y Configuración
              </button>
              <button 
                className={`tab-btn ${activeTab === 'registros' ? 'active' : ''}`}
                onClick={() => setActiveTab('registros')}
              >
                <UsersIcon /> Registros
              </button>
            </div>

            {/* TAB CONTENT AREA */}
            <div className="content-card">
              
              {/* TAB 1: DETAILS */}
              {activeTab === 'detalles' && (
                <div>
                  <div className="info-header">
                    <h3 style={{ margin: 0, color: 'var(--admin-text-main)' }}>Información del Proyecto</h3>
                    <button 
                      className={`action-btn ${isEditing ? 'btn-save' : 'btn-edit'}`} 
                      onClick={toggleEdit}
                    >
                      {isEditing ? <><SaveIcon /> Guardar Cambios</> : <><EditIcon /> Editar Detalles</>}
                    </button>
                  </div>

                  <div className="form-grid">
                    <div className="form-group full-width">
                      <label className="form-label">Descripción</label>
                      <textarea 
                        className="form-input" name="description" value={project.description} 
                        onChange={handleInputChange} disabled={!isEditing} rows="3"
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Modelo de Trabajo</label>
                      {isEditing ? (
                        <select className="form-input" name="workModel" value={project.workModel} onChange={handleInputChange}>
                          <option value="Híbrido">Híbrido</option>
                          <option value="Presencial">Presencial</option>
                          <option value="Remoto">Remoto</option>
                        </select>
                      ) : (
                        <input className="form-input" disabled value={project.workModel} />
                      )}
                    </div>
                    <div className="form-group">
                      <label className="form-label">Perfil y Carreras</label>
                      <input 
                        className="form-input" name="profile" value={project.profile} 
                        onChange={handleInputChange} disabled={!isEditing}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Periodo</label>
                      <input 
                        className="form-input" name="period" value={project.period} 
                        onChange={handleInputChange} disabled={!isEditing}
                      />
                    </div>

                    {/* 2-STEP DELETION ZONE (Admins in Edit Mode) */}
                    {isEditing && userRole === 'admin' && (
                      <div className="form-group full-width" style={{ marginTop: '20px', paddingTop: '20px', borderTop: '1px solid var(--admin-card-border)' }}>
                        <h4 style={{ color: '#EF4444', margin: '0 0 10px 0', textTransform: 'uppercase', fontSize: '0.9rem' }}>Zona de Peligro</h4>
                        {!showDeleteConfirm ? (
                          <button 
                            className="action-btn btn-danger" 
                            style={{ width: 'fit-content' }}
                            onClick={() => setShowDeleteConfirm(true)}
                          >
                            Eliminar Proyecto
                          </button>
                        ) : (
                          <div style={{ background: '#FEE2E2', padding: '15px', borderRadius: '8px', border: '1px solid #FECACA' }}>
                            <p style={{ margin: '0 0 10px 0', color: '#B91C1C', fontSize: '0.9rem' }}>
                              <strong>¡Advertencia!</strong> Esta acción no se puede deshacer. Los registros asociados serán gestionados por el servidor.<br/>
                              Para confirmar, escribe <strong>{project.name}</strong> a continuación:
                            </p>
                            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                              <input 
                                type="text" className="form-input" placeholder={project.name}
                                value={deleteConfirmationText} onChange={(e) => setDeleteConfirmationText(e.target.value)}
                                style={{ flex: 1, minWidth: '200px', borderColor: '#FECACA', background: 'var(--admin-surface)' }}
                              />
                              <button 
                                className="action-btn btn-danger" disabled={deleteConfirmationText !== project.name}
                                style={{ opacity: deleteConfirmationText === project.name ? 1 : 0.5 }}
                                onClick={() => {
                                  alert(`Main Bus Action: Proyecto "${project.name}" eliminado del sistema.`);
                                  setShowDeleteConfirm(false);
                                  setDeleteConfirmationText('');
                                }}
                              >
                                Confirmar Eliminación
                              </button>
                              <button 
                                className="action-btn btn-outline" style={{ background: 'var(--admin-surface)' }}
                                onClick={() => {
                                  setShowDeleteConfirm(false);
                                  setDeleteConfirmationText('');
                                }}
                              >
                                Cancelar
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* TAB 2: PARTICIPANTS */}
              {activeTab === 'registros' && (
                <div style={{ overflowX: 'auto' }}>
                  <div className="info-header">
                    <h3 style={{ margin: 0, color: 'var(--admin-text-main)' }}>Participantes Asignados</h3>
                  </div>
                  <table className="participants-table">
                    <thead>
                      <tr>
                        <th>Nombre</th>
                        <th>Carrera</th>
                        <th style={{ textAlign: 'right' }}>Acciones</th>
                      </tr>
                    </thead>
                    <tbody>
                      {participants.map(p => (
                        <tr key={p.id}>
                          <td>{p.name}</td>
                          <td>{p.career}</td>
                          <td style={{ textAlign: 'right' }}>
                            <button 
                              className="action-btn btn-outline" 
                              style={{ padding: '6px 12px', fontSize: '0.85rem', display: 'inline-flex' }}
                              onClick={() => setSelectedParticipant(p)}
                            >
                              Gestionar
                            </button>
                          </td>
                        </tr>
                      ))}
                      {participants.length === 0 && (
                        <tr>
                          <td colSpan="3" style={{ textAlign: 'center', padding: '30px', color: 'var(--admin-text-muted)' }}>
                            Aún no hay participantes registrados en este proyecto.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}

            </div>
          </main>
        </div>
      </div>

      {/* --- THE "MINI WINDOW" (MODAL) - Kept safely outside the stack context! --- */}
      {selectedParticipant && (
        <div className="modal-overlay" onClick={() => setSelectedParticipant(null)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            
            <button className="modal-close" onClick={() => setSelectedParticipant(null)}>
              <XIcon />
            </button>
            
            <h3 style={{ margin: '0 0 5px 0', color: 'var(--admin-text-main)' }}>Gestionar Registro</h3>
            <p style={{ margin: '0 0 20px 0', color: 'var(--admin-text-muted)', fontSize: '0.9rem' }}>
              <strong>{selectedParticipant.name}</strong> <br/> {selectedParticipant.career}
            </p>

            <div className="form-group" style={{ marginBottom: '25px', background: 'var(--admin-bg)', padding: '15px', borderRadius: '12px', border: '1px solid var(--admin-card-border)' }}>
              <label className="form-label" style={{ color: 'var(--admin-text-main)' }}>Transferir a otro proyecto</label>
              <p style={{ fontSize: '0.8rem', color: 'var(--admin-text-muted)', margin: '0 0 10px 0' }}>Reasignar al participante a un equipo diferente.</p>
              <select 
                className="form-input" 
                value={transferTarget} 
                onChange={e => setTransferTarget(e.target.value)}
                style={{ background: 'var(--admin-surface)' }}
              >
                <option value="">Selecciona proyecto destino...</option>
                {availableProjects.map(proj => (
                  <option key={proj.id} value={proj.id}>{proj.name}</option>
                ))}
              </select>
              <button 
                className="action-btn btn-save" 
                style={{ marginTop: '10px', justifyContent: 'center', opacity: transferTarget ? 1 : 0.5 }}
                onClick={handleTransfer}
                disabled={!transferTarget}
              >
                Confirmar Transferencia
              </button>
            </div>

            {userRole === 'admin' && (
              <div className="form-group" style={{ paddingTop: '15px', borderTop: '1px solid var(--admin-card-border)' }}>
                <label className="form-label" style={{ color: '#EF4444' }}>Zona de Peligro (Solo Admin)</label>
                <button 
                  className="action-btn btn-danger" 
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={handleDelete}
                >
                  Eliminar Registro del Evento
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}