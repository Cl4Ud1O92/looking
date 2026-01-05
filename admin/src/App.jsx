import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Login from './pages/Login'
import AdminDashboard from './pages/AdminDashboard'
import ClientDashboard from './pages/ClientDashboard'
import { useAuth } from './hooks/useAuth'

function App() {
  const { user, loading } = useAuth()
  
  if (loading) return <div>Caricamento...</div>
  
  return (
    <BrowserRouter>
      <Routes>
        {/* Login pubblico */}
        <Route path="/" element={!user ? <Login /> : <Navigate to={`/${user.role}/dashboard`} />} />
        
        {/* Admin */}
        <Route path="/admin/dashboard" element={user?.role === 'admin' ? <AdminDashboard /> : <Navigate to="/" />} />
        
        {/* Clienti */}
        <Route path="/client/dashboard" element={user?.role === 'client' ? <ClientDashboard /> : <Navigate to="/" />} />
        
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
