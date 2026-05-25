import React from 'react';
import ReactDOM from 'react-dom/client';
import { ThemeProvider } from './context';
import { ToastProvider } from './Toast';
import { Demo } from './Demo';
import './styles/globals.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider>
      <ToastProvider>
        <Demo />
      </ToastProvider>
    </ThemeProvider>
  </React.StrictMode>,
);
