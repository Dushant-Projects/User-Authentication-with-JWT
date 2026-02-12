import React, { useEffect, useState } from 'react';
import { Routes, Route, useNavigate } from 'react-router-dom';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import authService from './services/authService';
import PrivateRoute from './PrivateRoute';
import './App.css';


function App() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const token = authService.getToken();
    if (token && !authService.isTokenExpired(token)) {
      const u = authService.getUserFromToken(token);
      setUser(u);
    } else {
      authService.removeToken();
    }
  }, []);

  const handleLogout = () => {
    authService.logout();
    setUser(null);
    navigate('/login');
  };

  return (
    <div className="App">
      <Routes>
        <Route path="/login" element={<Login onLogin={(u) => setUser(u)} />} />
        <Route
          path="/dashboard"
          element={
            <PrivateRoute>
              <Dashboard user={user} onLogout={handleLogout} />
            </PrivateRoute>
          }
        />
        <Route path="/" element={<Login onLogin={(u) => setUser(u)} />} />
      </Routes>
    </div>
  );
}

export default App;
