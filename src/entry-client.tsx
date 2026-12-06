import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import './index.css';

const container = document.getElementById('root')!;
const app = (
  <StrictMode>
    <App initialPath={window.location.pathname} />
  </StrictMode>
);

if (container.innerHTML.trim().length > 0 && !container.innerHTML.includes('<!--app-html-->')) {
  hydrateRoot(container, app);
} else {
  createRoot(container).render(app);
}
