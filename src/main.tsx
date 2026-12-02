import { StrictMode } from 'react' // Highlights potential issues in development
import { createRoot } from 'react-dom/client' // React 19 DOM root renderer
import { BrowserRouter } from 'react-router' // Client-side routing for the SPA

import { App } from './App.tsx' // Root portfolio component
import './index.css' // Base Tailwind CSS and theme styles

// ENTRY POINT
// Mount the routed application into the root DOM container
const rootElement = document.getElementById('root')

if (!rootElement) {
  throw new Error('Root element #root was not found in index.html')
}

createRoot(rootElement).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
