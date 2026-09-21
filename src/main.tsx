import React from 'react'
import ReactDOM from 'react-dom/client'

import './index.css'
import { ThemeProvider as MaterialThemeProvider } from "@material-tailwind/react";
import { ThemeProvider } from "./context/ThemeContext";
import { Routes } from '@generouted/react-router'
import './i18n';


ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <MaterialThemeProvider>
      <ThemeProvider>
        <Routes />
      </ThemeProvider>
    </MaterialThemeProvider>
  </React.StrictMode>,
)
