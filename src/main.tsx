import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import { selectMascotOnOpen } from './Mascot';
import './styles.css';

const mascot = selectMascotOnOpen();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App initialMascot={mascot} />
  </StrictMode>,
);

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const worker = new URL(`${import.meta.env.BASE_URL}sw.js`, document.baseURI);
    void navigator.serviceWorker.register(worker).catch((error: unknown) => {
      console.warn('Não foi possível ativar o modo offline.', error);
    });
  });
}
