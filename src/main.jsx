import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Login from './containers/login/login'

// Global Style
import GlobalStyles from './styles/globalStyle'
import App from './app'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <GlobalStyles />
    <App />
  </StrictMode>,
)
