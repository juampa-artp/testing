import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './profile.css'
import { useAuth } from '../auth_funcs.jsx'; 

// --- INLINE ICONS ---
const UserIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>;
const ShieldIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path></svg>;
const SaveIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline></svg>;
const ArrowLeftIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>;
const BriefcaseIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"></rect><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"></path></svg>;
const XIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>;
const HomeIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path><polyline points="9 22 9 12 15 12 15 22"></polyline></svg>;
const FolderIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path></svg>;
const LogOutIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path><polyline points="16 17 21 12 16 7"></polyline><line x1="21" y1="12" x2="9" y2="12"></line></svg>;
const MenuIcon = () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>;
const QRIcon = () => <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect><rect x="7" y="7" width="3" height="3"></rect><rect x="14" y="7" width="3" height="3"></rect><rect x="7" y="14" width="3" height="3"></rect><rect x="14" y="14" width="3" height="3"></rect></svg>;
const SunIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line></svg>;
const MoonIcon = () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>;


export default function UserProfile() {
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

  // --- ROLE SIMULATOR ---
  const [currentViewRole, setCurrentViewRole] = useState('colaborador'); 
  const [activeTab, setActiveTab] = useState('perfil');

  // --- 1. PERSONAL PROFILE STATE ---
  const [personalData, setPersonalData] = useState({
    name: 'Sarah Jenkins',
    email: 'sarah.j@empresa.com',
    company: 'Tech Solutions Corp',
    phone: '+52 55 1234 5678',
    bio: 'Desarrolladora Senior enfocada en arquitecturas frontend.'
  });

  const handleProfileChange = (e) => {
    setPersonalData({ ...personalData, [e.target.name]: e.target.value });
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const savePersonalData = () => {
    alert('Main Bus Action: Perfil actualizado correctamente.');
  };

  // --- 2. ADMIN: SYSTEM USERS STATE ---
  const [systemUsers, setSystemUsers] = useState([
    { id: 'u1', name: 'Sarah Jenkins', email: 'sarah.j@empresa.com', role: 'admin' },
    { id: 'u2', name: 'Alex Martinez', email: 'alex@startup.mx', role: 'colaborador' },
    { id: 'u3', name: 'Daniela Rocha', email: 'dani.r@universidad.edu', role: 'colaborador' },
  ]);

  const handleRoleChange = (userId, newRole) => {
    if (userId === 'u1' && newRole !== 'admin') {
      alert("Operación denegada: No puedes revocar tus propios permisos de Administrador.");
      return;
    }
    setSystemUsers(prevUsers => 
      prevUsers.map(user => user.id === userId ? { ...user, role: newRole } : user)
    );
    alert(`Main Bus Action: Permisos actualizados a ${newRole.toUpperCase()}`);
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
            <button className="nav-item" onClick={() => navigate('/proyectos')}>
              <FolderIcon /> Proyectos
            </button>
            {/* Active state for the current page */}
            <button className="nav-item active">
              <UserIcon /> Perfil
            </button>
          </nav>

          <div className="sidebar-footer">
            <button className="nav-item dark-mode-toggle" onClick={toggleDarkMode} id="dark-mode-toggle-profile">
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
              <h1 className="admin-header-title">Configuración de Cuenta</h1>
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
            
            {/* DEV TOGGLE - Relocated to sit naturally inside the layout */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'var(--admin-surface)', padding: '12px 20px', borderRadius: '12px', border: '1px solid var(--admin-card-border)', width: 'fit-content', marginBottom: '20px' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 'bold', color: 'var(--admin-text-muted)' }}>Vista Simulada:</span>
              <select 
                value={currentViewRole} 
                onChange={(e) => {
                  setCurrentViewRole(e.target.value);
                  if (e.target.value === 'colaborador') setActiveTab('perfil'); 
                }} 
                style={{ border: 'none', outline: 'none', color: 'var(--admin-text-main)', fontWeight: 'bold', cursor: 'pointer', background: 'transparent' }}
              >
                <option value="colaborador">Colaborador</option>
                <option value="admin">Administrador</option>
              </select>
            </div>

            {/* --- TABS --- */}
            <div className="tabs">
              <button 
                className={`tab-btn ${activeTab === 'perfil' ? 'active' : ''}`}
                onClick={() => setActiveTab('perfil')}
              >
                <UserIcon /> Mi Perfil
              </button>
              
              {/* Conditional Render for Admins */}
              {currentViewRole === 'admin' && (
                <button 
                  className={`tab-btn ${activeTab === 'accesos' ? 'active' : ''}`}
                  onClick={() => setActiveTab('accesos')}
                >
                  <ShieldIcon /> Gestión de Accesos
                </button>
              )}
            </div>

            {/* --- FORMS AND TABLES --- */}
            <div className="content-card">
              
              {/* TAB 1: PERSONAL PROFILE */}
              {activeTab === 'perfil' && (
                <div>
                  <div className="info-header">
                    <h3 style={{ margin: 0 }}>Datos Generales</h3>
                    <span className={`role-badge role-${currentViewRole}`}>
                      Nivel: {currentViewRole}
                    </span>
                  </div>

                  <div className="form-grid">
                    <div className="form-group">
                      <label className="form-label">Nombre Completo</label>
                      <input className="form-input" name="name" value={personalData.name} onChange={handleProfileChange} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Correo Electrónico (No editable)</label>
                      <input className="form-input" value={personalData.email} disabled style={{ opacity: 0.6, cursor: 'not-allowed' }} />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Institución o Empresa</label>
                      <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                        <div style={{ position: 'absolute', left: '12px', color: 'var(--admin-text-muted)' }}><BriefcaseIcon /></div>
                        <input className="form-input" name="company" value={personalData.company} onChange={handleProfileChange} style={{ width: '100%', paddingLeft: '40px' }} />
                      </div>
                    </div>
                    <div className="form-group">
                      <label className="form-label">Teléfono / Contacto</label>
                      <input className="form-input" name="phone" value={personalData.phone} onChange={handleProfileChange} />
                    </div>
                    <div className="form-group full-width">
                      <label className="form-label">Biografía / Acerca de mí</label>
                      <textarea className="form-input" name="bio" value={personalData.bio} onChange={handleProfileChange} rows="3" />
                    </div>
                  </div>

                  <div style={{ marginTop: '30px', display: 'flex', justifyContent: 'flex-end', borderTop: '1px solid var(--admin-card-border)', paddingTop: '20px' }}>
                    <button className="action-btn btn-save" onClick={savePersonalData}>
                      <SaveIcon /> Guardar Perfil
                    </button>
                  </div>
                </div>
              )}

              {/* TAB 2: ACCESS MANAGEMENT */}
              {activeTab === 'accesos' && currentViewRole === 'admin' && (
                <div style={{ overflowX: 'auto' }}>
                  <div className="info-header">
                    <h3 style={{ margin: 0 }}>Control de Roles del Sistema</h3>
                    <p style={{ margin: 0, fontSize: '0.9rem', color: 'var(--admin-text-muted)' }}>Otorga o revoca permisos a nivel plataforma.</p>
                  </div>

                  <table className="users-table">
                    <thead>
                      <tr>
                        <th>Usuario</th>
                        <th>Rol Actual</th>
                        <th style={{ textAlign: 'right' }}>Cambiar Nivel de Acceso</th>
                      </tr>
                    </thead>
                    <tbody>
                      {systemUsers.map(user => (
                        <tr key={user.id}>
                          <td>
                            <div style={{ fontWeight: 'bold' }}>{user.name}</div>
                            <div style={{ fontSize: '0.85rem', color: 'var(--admin-text-muted)' }}>{user.email}</div>
                          </td>
                          <td>
                            <span className={`role-badge role-${user.role}`}>
                              {user.role}
                            </span>
                          </td>
                          <td style={{ textAlign: 'right' }}>
                            <select 
                              className="role-select"
                              value={user.role}
                              onChange={(e) => handleRoleChange(user.id, e.target.value)}
                            >
                              <option value="admin">Administrador Total</option>
                              <option value="colaborador">Colaborador (Editor de Proyectos)</option>
                              <option value="espectador">Revocar Accesos (Solo Espectador)</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

            </div>
          </main>
        </div>
      </div>
    </>
  );
}