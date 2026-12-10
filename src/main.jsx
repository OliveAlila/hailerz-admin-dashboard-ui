import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

const root = document.getElementById('root');

if (!root) {
  document.body.innerHTML = '<p style="padding:24px;font-family:sans-serif">Error: the root element is missing from index.html.</p>';
} else {
  createRoot(root).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}