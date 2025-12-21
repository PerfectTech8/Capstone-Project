import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx' 
import { PlayerProvider } from "./context/PlayerContext";
import ReactDom from 'react-dom/client';
import React from 'react';
import { BrowserRouter } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";

ReactDom.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
  <BrowserRouter>
  <AuthProvider>
  <PlayerProvider>
    <App />
  </PlayerProvider>
  </AuthProvider>
  </BrowserRouter>
  </React.StrictMode>
)
