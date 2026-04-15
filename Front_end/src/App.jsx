import { Routes, Route } from 'react-router-dom';
import LandingPage from './landing-page.jsx'; // <-- Your current UI goes in here
import LoginPage from './SF_admins/login.jsx';     // <-- Your new login screen
import RegistroPage from "./alumni/registro.jsx";
import ProjectPage from "./alumni/iris_like.jsx";
import QRCodeScreen from "./alumni/qr_show.jsx";
import NotFound from './not_found.jsx';
import Dashboard from "./SF_admins/dashboard.jsx";
import Camera from "./SF_admins/scaner.jsx";

export default function App() {
  return (
    // Context: <Routes> acts like a switch statement for your URLs
    <Routes>
      {/* Context: If the URL is just "localhost:5173/", show the LandingPage */}
      <Route path="/" element={<LandingPage />} />
      
      {/* Context: If the URL is "localhost:5173/login", swap to the LoginPage */}
      <Route path="/login" element={<LoginPage />} />
      <Route path='/registro' element={<RegistroPage/>} />
      <Route path='/project-selection' element={<ProjectPage/>} />
      <Route path='/qr-code-screen' element={<QRCodeScreen/>} />
      <Route path='/dashboard' element={<Dashboard/>}/>
      <Route path='/escanear' element={<Camera/>}/>
    
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
