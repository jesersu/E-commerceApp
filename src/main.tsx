import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.invitations'; // Ensure the file './App.tsx' or './App.js' exists in the same directory
import '../index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
);