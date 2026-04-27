import React, { useState, createContext, useContext } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import LandingPage from './landing-page.jsx';
import LoginPage from './SF_admins/login.jsx';
import RegistroPage from "./alumni/registro.jsx";
import ProjectPage from "./alumni/iris_like.jsx";
import QRCodeScreen from "./alumni/qr_show.jsx";
import NotFound from './not_found.jsx';
import Dashboard from "./SF_admins/dashboard.jsx";
import Camera from "./SF_admins/scaner.jsx";
import ProjectEditor from "./SF_admins/project_detille.jsx";
import UserProfile from "./SF_admins/profile.jsx";
import { useAuth, AuthProvider} from './auth_funcs.jsx'; 

// ==========================================
// 2. THE GATEKEEPER (Protected Route Component)
// ==========================================
const Gatekeeper = ({ children, allowedRoles }) => {
  const { user } = useAuth();

  if (!user) {
    console.warn("Gatekeeper: No token found. Redirecting to Login.");
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    console.warn(`Gatekeeper: Access Denied. Role '${user.role}' is not allowed here.`);
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

// ==========================================
// 3. INTERACTIVE MOCK VIEWS FOR ROUTING TEST
// ==========================================


const ProtectedNav = ({ title }) => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  return (
    <div style={{ padding: '50px', fontFamily: 'sans-serif', background: '#f8fafc', minHeight: '100vh' }}>
      <div style={{ background: 'white', padding: '30px', borderRadius: '10px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
        <h2 style={{ color: '#0f172a', margin: '0 0 10px 0' }}>{title}</h2>
        <span style={{ padding: '5px 10px', background: '#e0e7ff', color: '#4338ca', borderRadius: '20px', fontSize: '0.8rem', fontWeight: 'bold' }}>
          Rol actual: {user.role.toUpperCase()}
        </span>
        
        <div style={{ marginTop: '30px', display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          <button onClick={() => navigate('/dashboard')} style={{ padding: '8px 16px', background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '5px', cursor: 'pointer' }}>Ir a Dashboard</button>
          <button onClick={() => navigate('/perfil')} style={{ padding: '8px 16px', background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '5px', cursor: 'pointer' }}>Ir a Perfil</button>
          <button onClick={() => navigate('/settings')} style={{ padding: '8px 16px', background: '#fef2f2', color: '#ef4444', border: '1px solid #fca5a5', borderRadius: '5px', cursor: 'pointer' }}>Ir a Ajustes de Admin</button>
          <button onClick={logout} style={{ padding: '8px 16px', background: '#334155', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Cerrar Sesión</button>
        </div>
      </div>
    </div>
  );
};


const AdminSettingsPage = () => {
  const { navigate } = useNavigate();
  return (
    <div style={{ padding: '50px', fontFamily: 'sans-serif', background: '#fef2f2', minHeight: '100vh' }}>
      <div style={{ background: 'white', padding: '30px', borderRadius: '10px', border: '2px solid #ef4444' }}>
        <h2 style={{ color: '#b91c1c' }}>Ajustes Avanzados del Sistema</h2>
        <p>¡Entraste a la bóveda! Solo los administradores pueden ver esta página.</p>
        <button onClick={() => window.history.back()} style={{ marginTop: '20px', padding: '8px 16px', background: '#f1f5f9', border: '1px solid #cbd5e1', borderRadius: '5px', cursor: 'pointer' }}>Volver atrás</button>
      </div>
    </div>
  );
};

// ==========================================
// 4. THE MAIN ROUTER (The Map)
// ==========================================
export default function App() {
  return (
    <AuthProvider>
      <Routes>
        
        {/* PUBLIC ROUTES (No Gatekeeper) */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path='/registro' element={<RegistroPage />} />
        <Route path='/project-selection' element={<ProjectPage />} />
        <Route path='/qr-code-screen' element={<QRCodeScreen />} />
        
        {/* RESTRICTED ROUTES (Gatekeeper Level 1: Must be logged in) */}
        <Route 
          path="/dashboard" 
          element={
            <Gatekeeper allowedRoles={['admin', 'colaborador']}>
              <Dashboard />
            </Gatekeeper>
          } 
        />

        <Route 
          path="/perfil" 
          element={
            <Gatekeeper allowedRoles={['admin', 'colaborador']}>
              <UserProfile />
            </Gatekeeper>
          } 
        />

        <Route 
          path="/escanear" 
          element={
            <Gatekeeper allowedRoles={['admin', 'colaborador']}>
              <Camera />
            </Gatekeeper>
          } 
        />

        <Route 
          path="/proyectos" 
          element={
            <Gatekeeper allowedRoles={['admin', 'colaborador']}>
              <ProjectEditor />
            </Gatekeeper>
          } 
        />
        
        {/* HIGH SECURITY ROUTES (Gatekeeper Level 2: Admin only) */}
        <Route 
          path="/settings" 
          element={
            <Gatekeeper allowedRoles={['admin']}>
              <AdminSettingsPage />
            </Gatekeeper>
          } 
        />

        {/* CATCH-ALL REDIRECT */}
        <Route path="*" element={<NotFound/>} />

      </Routes>
    </AuthProvider>
  );
}