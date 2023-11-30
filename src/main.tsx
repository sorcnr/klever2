import React from 'react'
import ReactDOM from 'react-dom/client'

import './index.css'
import { ThemeProvider } from "@material-tailwind/react";
import { Routes } from '@generouted/react-router'
import './i18n';


ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <ThemeProvider >
     
     <Routes />
     
    </ThemeProvider>
  
  </React.StrictMode>,
)
