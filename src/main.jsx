import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ToastContainer } from 'react-toastify'

import { RouterProvider } from 'react-router-dom'
import { router } from './routes/routes'
import Login from './containers/login/login'

// Context 
import AppProvider from './hooks'

// Global Style
import GlobalStyles from './styles/globalStyle'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppProvider>
      <GlobalStyles />
      <RouterProvider router={router} />
      <ToastContainer />
    </AppProvider>
  </StrictMode>,
)
