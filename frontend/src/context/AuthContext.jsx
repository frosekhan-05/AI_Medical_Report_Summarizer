import React, { createContext, useState, useEffect } from 'react';
import AuthService from '../services/AuthService';
import { useNavigate, useLocation } from 'react-router-dom';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(AuthService.isAuthenticated());
  const [userName, setUserName] = useState(localStorage.getItem('name') || '');
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // Check if auth state changed (e.g. from another tab or manual deletion)
    const checkAuth = () => {
      setIsAuthenticated(AuthService.isAuthenticated());
      setUserName(localStorage.getItem('name') || '');
    };
    
    checkAuth();
  }, [location.pathname]);

  const login = async (email, password) => {
    const data = await AuthService.login(email, password);
    setIsAuthenticated(true);
    setUserName(data.name || localStorage.getItem('name'));
    navigate('/dashboard');
    return data;
  };

  const logout = () => {
    AuthService.logout();
    setIsAuthenticated(false);
    setUserName('');
    navigate('/login');
  };

  const updateUserName = (newName) => {
    localStorage.setItem('name', newName);
    setUserName(newName);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, userName, login, logout, updateUserName }}>
      {children}
    </AuthContext.Provider>
  );
};
