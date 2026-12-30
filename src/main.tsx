import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles.css';
import { applicaTema, temaIniziale } from './useTheme';

// Tema applicato prima del primo render, così non compare un lampo del tema sbagliato
applicaTema(temaIniziale());

const root = document.getElementById('root');
if (!root) throw new Error('Elemento #root non trovato');

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
