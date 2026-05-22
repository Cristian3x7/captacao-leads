import LandingPage from './components/LandingPage'
import AdminDashboard from './components/admin/AdminDashboard'

function App() {
  const isAdmin = window.location.pathname === '/admin'
  return isAdmin ? <AdminDashboard /> : <LandingPage />
}

export default App
