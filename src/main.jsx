import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { AccountingProvider } from './context/AccountingContext'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AccountingProvider>
      <App />
    </AccountingProvider>
  </StrictMode>,
)
