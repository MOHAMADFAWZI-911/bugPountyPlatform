import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function NavBar({ user, onLogout }) {
  const { t } = useTranslation();
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container-fluid">
        <Link className="navbar-brand" to="/">{t('appTitle')}</Link>
        <div className="collapse navbar-collapse">
          <ul className="navbar-nav me-auto">
            <li className="nav-item"><Link className="nav-link" to="/programs">{t('programs')}</Link></li>
            <li className="nav-item"><Link className="nav-link" to="/courses">{t('courses')}</Link></li>
          </ul>
          <ul className="navbar-nav">
            {user ? (
              <>
                <li className="nav-item"><Link className="nav-link" to="/dashboard">{t('dashboard')}</Link></li>
                <li className="nav-item"><button className="btn btn-link nav-link" onClick={onLogout}>{t('logout')}</button></li>
              </>
            ) : (
              <>
                <li className="nav-item"><Link className="nav-link" to="/login">{t('login')}</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/register">{t('register')}</Link></li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
