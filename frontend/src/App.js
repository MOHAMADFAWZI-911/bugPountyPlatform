import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Home from './pages/Home';
import ProgramsList from './pages/Programs/ProgramsList';
import ProgramCreate from './pages/Programs/ProgramCreate';
import ResearcherDashboard from './pages/Dashboard/ResearcherDashboard';
import AdminDashboard from './pages/Dashboard/AdminDashboard';
import Courses from './pages/Learning/Courses';
import NavBar from './components/NavBar';
import LanguageSwitcher from './components/LanguageSwitcher';
import API, { setAuthToken } from './services/api';
import jwtDecode from 'jwt-decode';
import ProgramDetail from './pages/Programs/ProgramDetail';

function App() {
  const { t } = useTranslation();
  const [user, setUser] = useState(null);

  useEffect(() => {
    const raw = localStorage.getItem('token');
    if (raw) {
      setAuthToken(raw);
      try {
        const decoded = jwtDecode(raw);
        setUser({ id: decoded.id, role: decoded.role, token: raw });
      } catch { setUser(null); }
    }
  }, []);

  const logout = () => {
    localStorage.removeItem('token');
    setAuthToken(null);
    setUser(null);
  };

  return (
    <BrowserRouter>
      <NavBar user={user} onLogout={logout} />
      <div className="container mt-4">
        <LanguageSwitcher />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login onLogin={setUser} />} />
          <Route path="/register" element={<Register />} />
          <Route path="/programs" element={<ProgramsList />} />
          <Route path="/programs/create" element={<ProgramCreate />} />
          <Route path="/programs/:id" element={<ProgramDetail />} />
          <Route path="/dashboard" element={user?.role === 'admin' ? <AdminDashboard /> : <ResearcherDashboard />} />
          <Route path="/courses" element={<Courses />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
