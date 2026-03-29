import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App'; // Verifica que App.tsx esté en src/
import './App.css'; // Verifica que App.css esté en src/

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);