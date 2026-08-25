import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import AdminApp from './AdminApp.jsx'

// Détecte l'admin de 2 façons, pour être compatible avec les deux déploiements
// possibles : sous-domaine dédié (admin.ingenierieafrica.com) OU sous-chemin
// (ingenierieafrica.com/admin).
const isAdmin =
  window.location.hostname.startsWith('admin.') ||
  window.location.pathname.startsWith('/admin')

ReactDOM.createRoot(document.getElementById('root')).render(
  isAdmin ? <AdminApp /> : <App />
)
