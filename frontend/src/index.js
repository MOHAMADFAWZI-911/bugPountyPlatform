import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './i18nSetup';
import './index.css';

createRoot(document.getElementById('root')).render(<App />);
