import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import * as Components from './constants/index.ts'
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter> 
      <App />
      <Components.ScrollRestoration />
      <Components.ScrollToTop/>
    </BrowserRouter>
  </StrictMode>
);
