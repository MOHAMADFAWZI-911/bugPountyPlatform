import React from 'react';
import { useTranslation } from 'react-i18next';

export default function LanguageSwitcher() {
  const { i18n } = useTranslation();
  return (
    <div className="mb-3">
      <button className="btn btn-sm btn-outline-primary me-2" onClick={() => i18n.changeLanguage('en')}>EN</button>
      <button className="btn btn-sm btn-outline-primary" onClick={() => i18n.changeLanguage('ar')}>العربية</button>
    </div>
  );
}
