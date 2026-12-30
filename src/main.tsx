import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom';
import './index.css'
import App from "./pages/App.tsx";
import { registerServiceWorker } from './utils/registerSW';

// Keep automatic browser install prompts from interrupting visitors.
window.addEventListener('beforeinstallprompt', event => event.preventDefault());

const root = document.getElementById('root')!;
const app = <BrowserRouter><App /></BrowserRouter>;
const path = window.location.pathname.replace(/\/+$/, '') || '/';

// Reuse prerendered HTML only when it was built for this address. The dev
// server, the 404 page, and the offline fallback render from scratch.
if (root.dataset.path === path) {
  hydrateRoot(root, app);
} else {
  root.replaceChildren();
  createRoot(root).render(app);
}

// Register service worker for PWA
registerServiceWorker();
