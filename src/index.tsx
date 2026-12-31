import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import './index.css';
import App from './App';

const container = document.getElementById('root') as HTMLElement;

const app = (
  <React.StrictMode>
    {/* The trailing slash makes links to the home page skip a redirect. */}
    <BrowserRouter basename={`${process.env.PUBLIC_URL}/`}>
      <App />
    </BrowserRouter>
  </React.StrictMode>
);

// Prerendered pages have markup to hydrate; 404.html and the dev server don't.
if (container.hasChildNodes()) {
  ReactDOM.hydrateRoot(container, app);
} else {
  ReactDOM.createRoot(container).render(app);
}
