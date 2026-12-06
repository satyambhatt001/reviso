import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { StoreProvider } from './lib/store.jsx'
import { AccountProvider } from './lib/account.jsx'
import 'highlight.js/styles/github-dark.css'
import './styles.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <StoreProvider>
        <AccountProvider>
          <App />
        </AccountProvider>
      </StoreProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
