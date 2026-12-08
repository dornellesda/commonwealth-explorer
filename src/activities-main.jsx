import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ActivitiesPage from './ActivitiesPage.jsx'
import { ErrorBoundary } from './ErrorBoundary.jsx'
import PinGate from './PinGate.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ErrorBoundary>
      <PinGate>
        <ActivitiesPage />
      </PinGate>
    </ErrorBoundary>
  </StrictMode>,
)