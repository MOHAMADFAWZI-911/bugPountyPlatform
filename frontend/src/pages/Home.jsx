import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

export default function Home() {
  const { t } = useTranslation();
  return (
    <div className="text-center">
      <h1>{t('appTitle')}</h1>
      <p className="lead">MVP Bug Bounty Platform — Start reporting vulnerabilities, learn, and earn.</p>
      <div className="d-flex justify-content-center gap-2">
        <Link to="/programs" className="btn btn-primary">Browse Programs</Link>
        <Link to="/courses" className="btn btn-outline-secondary">Learning Hub</Link>
      </div>
    </div>
  );
}
