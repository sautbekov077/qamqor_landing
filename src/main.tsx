import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { captureUtm } from './utils/utm';
import './index.css';

// Сохраняем UTM-метки в сессию, чтобы они попадали во все диплинки.
captureUtm();

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
