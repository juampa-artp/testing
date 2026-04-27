import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './login.css';
import { useAuth } from '../auth_funcs.jsx'; 

export default function LoginPage() {
  // Context: Initialize the navigation tool
  const navigate = useNavigate();

  const { loginAs } = useAuth();

  // Context: These hooks create memory spaces to store what the user types.
  // They start as empty strings ("").
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [emailError, setEmailError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  // Context: This function runs when the user clicks the submit button.
  const handleLogin = (event) => {
    event.preventDefault(); 
    
    // NEW: Define the Regex pattern
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // NEW: Test the current email state against the Regex
    if (!emailRegex.test(email)) {
      // If it fails, set the error message and STOP the function
      setEmailError('Por favor, ingresa un correo electrónico válido.');
      return; 
    }

    // If it passes, clear any old errors
    setEmailError('');
    
    const roleToAssign = email.includes('admin') ? 'admin' : 'colaborador';
    loginAs(roleToAssign);
    // ... Proceed to send data to the backend!
    console.log("Data is valid and ready for Python:", email, password);
    navigate('/dashboard');
  };

  return (
    <div className='admin login-background'>
   <div className="content-wrapper admin login-box">
  <h1 className="login-title">Admin Login</h1>
  
  <form onSubmit={handleLogin} className="login-form">
    
    {/* Email Input */}
    <div>
      <input 
        type="email" 
        placeholder="Correo electrónico" 
        value={email} 
        onChange={(e) => {
          setEmail(e.target.value);
          setEmailError(''); 
        }}
        required 
        /* Context: Combines the base input class with the conditional error class */
        className={`login-input ${emailError ? 'email-input-error' : ''}`}
      />
      {emailError && <span className="email-error-message">{emailError}</span>}
    </div>

    {/* Password Input */}
    <div className="password-container">
      <input 
        type={showPassword ? "text" : "password"} 
        placeholder="Contraseña" 
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required 
        className="password-input"
      />
      
      <button 
        className="revele-password"
        type="button" 
        onClick={() => setShowPassword(!showPassword)}
      >
        {showPassword ? "Ocultar" : "Ver"}
      </button>
    </div>

    {/* Submit Button */}
    <button type="submit" className="action-button primary login-submit-btn">
      Entrar
    </button>

  </form>
</div>
</div>
  );
}