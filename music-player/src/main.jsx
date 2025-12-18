import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx' 
import { PlayerProvider } from "./context/PlayerContext";
import ReactDom from 'react-dom/client';
import React from 'react';

ReactDom.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
  <PlayerProvider>
    <App />
    </PlayerProvider>
  </React.StrictMode>,
)
