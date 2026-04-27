import React, { useState, createContext, useContext } from 'react';

// ==========================================
// THE MAIN BUS (Auth Context)
// Upgraded with localStorage persistence!
// ==========================================
const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  
  // STAGE 1: THE READ
  // Check the hard drive the moment the app opens
  const [user, setUser] = useState(() => {
    const savedRole = localStorage.getItem('adminRole');
    const savedToken = localStorage.getItem('adminToken');
    
    if (savedRole && savedToken) {
      return { name: 'Admin/Colab', role: savedRole, token: savedToken };
    }
    return null;
  });

  // STAGE 2: THE WRITE
  const loginAs = (role) => {
    const fakeToken = 'fake-jwt-token';
    
    // Save to React's fast visual memory
    setUser({ name: 'Alex', role: role, token: fakeToken });
    
    // Save to the Browser's persistent hard drive
    localStorage.setItem('adminRole', role);
    localStorage.setItem('adminToken', fakeToken);
  };

  // STAGE 3: THE DELETE
  const logout = () => {
    // 1. Clear React's memory
    setUser(null);
    
    // 2. Wipe the token from the browser's persistent hard drive!
    localStorage.removeItem('adminRole');
    localStorage.removeItem('adminToken');
  };

  return (
    <AuthContext.Provider value={{ user, loginAs, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to easily grab the auth data anywhere
export const useAuth = () => useContext(AuthContext);