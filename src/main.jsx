import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { MotionConfig } from 'framer-motion'
import App from './App.jsx'
import Preferences from './contexte/Preferences.jsx'
import './index.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Preferences>
      {/* reducedMotion="user" : pas d'animation si l'utilisateur l'a désactivée dans son système */}
      <MotionConfig reducedMotion="user">
        <App />
      </MotionConfig>
    </Preferences>
  </StrictMode>,
)
