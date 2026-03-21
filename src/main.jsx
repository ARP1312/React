import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App, { FragmentShort } from './App.jsx'
import "bootstrap/dist/css/bootstrap.min.css";
 

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  
    <FragmentShort></FragmentShort>
  </StrictMode>,
)
