import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import Admin from './components/admin/admin'

function Root() {
  const [admin, setAdmin] = useState(() =>
    window.location.hash.startsWith('#/admin'),
  )

  useEffect(() => {
    const onHashChange = () => {
      setAdmin(window.location.hash.startsWith('#/admin'))
    }

    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  return admin ? <Admin /> : <App />
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
