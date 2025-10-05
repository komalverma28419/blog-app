import React, { createContext, useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';


const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem('token'));
  const navigate = useNavigate();

  useEffect(() => {

    if (token) {
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
     
    }
  }, [token]);

const login = async (userData) => {
  try {
    const response = await api.post('/api/auth/login', userData);
    const { token } = response.data;
    if (token) {
      localStorage.setItem('token', token);
      const { user } = response.data;
      setToken(token);
      setUser(user);
      api.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      navigate('/');

    } else {
      console.error("❌ ERROR: Token was missing in the server response!");
    }
  } catch (error) {
    console.error('❌ ERROR: The login function failed with an error:', error);
    alert('Login Failed! An error occurred.');
  }
};

  const register = async (userData) => {
    try {
      await api.post('/api/auth/register', userData);
      // After successful registration, log the user in automatically
      await login({ email: userData.email, password: userData.password });
    } catch (error) {
      console.error('Registration failed:', error);
      alert('Registration Failed! Please try again.');
    }
  };

  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem('token');
    delete api.defaults.headers.common['Authorization'];
    navigate('/login'); // Redirect to login page after logout
  };

  return (
    <AuthContext.Provider value={{ token, user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
export const useAuth = () => {
  return useContext(AuthContext);
};