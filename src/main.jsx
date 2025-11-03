import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CountCountextProvider } from './context/CountCountext.jsx'

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  <CountCountextProvider>
    <App />
  </CountCountextProvider>
  // </StrictMode>,
)
