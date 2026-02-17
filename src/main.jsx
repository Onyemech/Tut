import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import siteContent from './config/siteContent.js'

function applyTheme(theme) {
  const root = document.documentElement
  const sets = {
    '--color-primary': theme.primary,
    '--color-accent': theme.accent,
    '--color-background': theme.background,
    '--color-foreground': theme.foreground,
    '--color-muted': theme.muted,
    '--color-card': theme.card,
    '--color-border': theme.border,
  }
  Object.entries(sets).forEach(([k, v]) => v && root.style.setProperty(k, v))
}

applyTheme(siteContent.theme)

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)

