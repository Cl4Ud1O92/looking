import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { Users, Calendar, LogOut, Plus, Search, Edit3 } from 'lucide-react'

const API_BASE = 'https://salone-lidia-api-1.onrender.com'

export default function Dashboard() {
  const [customers, setCustomers] = useState([])
  const [stats, setStats] = useState({ total: 0, total_points: 0 })
  const [activeTab, setActiveTab] = useState('stats')
  const [search, setSearch] = useState('')
  const [token, setToken] = useState(localStorage.getItem('token'))
  const [showForm, setShowForm] = useState(false)
  const [formData, setFormData] = useState({
    first_name: '', last_name: '', phone: '', email: '', username: '', password: ''
  })
  const navigate = useNavigate()

  useEffect(() => {
    if (!token) return navigate('/')
    
    // Stats
    axios.get(`${API_BASE}/api/admin/stats`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setStats(res.data)).catch(() => {})

    // Customers
    axios.get(`${API_BASE}/api/admin/customers`, {
      headers: { Authorization: `Bearer ${token}` }
    }).then(res => setCustomers(res.data)).catch(() => {})
  }, [token, navigate])

  const filteredCustomers = customers.filter(c => 
    c.first_name.toLowerCase().includes(search.toLowerCase()) ||
    c.last_name.toLowerCase().includes(search.toLowerCase()) ||
    c.phone.includes(search)
  )

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await axios.post(`${API_BASE}/api/admin/customers`, formData, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setShowForm(false)
      setFormData({ first_name: '', last_name: '', phone: '', email: '', username: '', password: '' })
      // Refresh customers
      const res = await axios.get(`${API_BASE}/api/admin/customers`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      setCustomers(res.data)
    } catch (err) {
      alert('Errore creazione cliente')
    }
  }

  const logout = () => {
    localStorage.removeItem('token')
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-8">
      <div className="max-w-6xl mx-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Admin Dashboard
          </h1>
          <button 
            onClick={logout} 
            className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-xl hover:bg-red-100 border border-red-200 transition-all"
          >
            <LogOut size={20} /> Logout
          </button>
        </header>

        {/* TABS */}
        <nav className="flex bg-white rounded-2xl p-2 shadow-lg mb-8 border border-slate-200">
          <button 
            onClick={() => setActiveTab('stats')}
            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
              activeTab === 'stats' 
                ? 'bg-emerald-500 text-white shadow-lg' 
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            📊 Statistiche
          </button>
          <button 
            onClick={() => setActiveTab('customers')}
            className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all ${
              activeTab === 'customers' 
                ? 'bg-emerald-500 text-white shadow-lg' 
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            👥 Clienti ({customers.length})
          </button>
        </nav>

        {activeTab === 'stats' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100 group hover:shadow-xl transition-all">
              <Users className="w-16 h-16 text-emerald-500 mb-4 group-hover:scale-110 transition-transform" />
              <h2 className="text-2xl font-bold text-slate-800 mb-2">Clienti Totali</h2>
              <p className="text-4xl font-bold text-emerald-600">{stats.total}</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-lg border border-slate-100 group hover:shadow-xl transition-all">
              <Calendar className="w-16 h-16 text-teal-500 mb-4 group-hover:scale-110 transition-transform" />
              <h2 className="text-2xl font-bold text-slate-800 mb-2">Punti Totali</h2>
              <p className="text-4xl font-bold text-teal-600">{stats.total_points}</p>
            </div>
            <div className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white rounded-2xl p-8 shadow-2xl group hover:shadow-2xl transition-all">
              <Users className="w-16 h-16 bg-white/20 rounded-2xl p-4 mx-auto mb-4 group-hover:rotate-12 transition-transform" />
              <h2 className="text-xl font-bold mb-2">Pronto per Nuovi Clienti</h2>
              <button 
                onClick={() => { setActiveTab('customers'); setShowForm(true); }}
                className="w-full bg-white/20 backdrop-blur-sm py-3 px-6 rounded-xl font-semibold hover:bg-white/30 transition-all"
              >
                + Aggiungi Cliente
              </button>
            </div>
          </div>
        )}

        {activeTab === 'customers' && (
          <div className="bg-white rounded-3xl p-8 shadow-2xl border border-slate-100">
            <div className="flex flex-col lg:flex-row gap-4 justify-between items-start lg:items-center mb-8">
              <div className="flex items-center gap-3 flex-1 max-w-md">
                <Search className="w-5 h-5 text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cerca per nome, telefono..."
                  className="flex-1 px-4 py-3 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-300 focus:border-emerald-400 outline-none bg-slate-50"
                />
              </div>
              <button 
                onClick={() => setShowForm(true)}
                className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-3 rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all flex items-center gap-2 whitespace-nowrap"
              >
                <Plus size={20} /> Nuovo Cliente
              </button>
            </div>

            {showForm && (
              <div className="mt-8 p-8 bg-slate-50 rounded-3xl border-2 border-dashed border-emerald-200">
                <h3 className="text-2xl font-bold text-slate-800 mb-6">Nuovo Cliente</h3>
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <input 
                    placeholder="Nome" 
                    value={formData.first_name}
                    onChange={(e) => setFormData({...formData, first_name: e.target.value})}
                    className="p-4 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-300" 
                    required 
                  />
                  <input 
                    placeholder="Cognome" 
                    value={formData.last_name}
                    onChange={(e) => setFormData({...formData, last_name: e.target.value})}
                    className="p-4 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-300" 
                    required 
                  />
                  <input 
                    placeholder="Telefono (+39...)" 
                    value={formData.phone}
                    onChange={(e) => setFormData({...formData, phone: e.target.value})}
                    className="p-4 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-300" 
                    required 
                  />
                  <input 
                    placeholder="Email (opzionale)" 
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                    type="email"
                    className="p-4 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-300" 
                  />
                  <input 
                    placeholder="Username univoco" 
                    value={formData.username}
                    onChange={(e) => setFormData({...formData, username: e.target.value})}
                    className="p-4 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-300 md:col-span-2" 
                    required 
                  />
                  <input 
                    type="password" 
                    placeholder="Password" 
                    value={formData.password}
                    onChange={(e) => setFormData({...formData, password: e.target.value})}
                    className="p-4 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-emerald-300 md:col-span-2" 
                    required 
                  />
                  <div className="md:col-span-2 flex gap-3">
                    <button type="submit" className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white py-4 px-8 rounded-2xl font-semibold shadow-lg">
                      ✅ Salva Cliente
                    </button>
                    <button 
                      type="button" 
                      onClick={() => {
                        setShowForm(false)
                        setFormData({ first_name: '', last_name: '', phone: '', email: '', username: '', password: '' })
                      }} 
                      className="flex-1 bg-slate-100 hover:bg-slate-200 py-4 px-8 rounded-2xl font-semibold border"
                    >
                      Annulla
                    </button>
                  </div>
                </form>
              </div>
            )}

            <div className="overflow-x-auto">
              <table className="w-full table-auto">
                <thead>
                  <tr className="bg-slate-50 border-b border-slate-200">
                    <th className="text-left py-5 pl-6 pr-4 font-semibold text-slate-700 w-48">Nome</th>
                    <th className="text-left py-5 px-4 font-semibold text-slate-700">Telefono</th>
                    <th className="text-left py-5 px-4 font-semibold text-slate-700">Email</th>
                    <th className="text-left py-5 px-4 font-semibold text-slate-700">Punti Fidelity</th>
                    <th className="text-left py-5 pr-6 font-semibold text-slate-700 w-32">Azioni</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCustomers.map((customer) => (
                    <tr key={customer.id} className="border-b border-slate-100 hover:bg-emerald-50 transition-colors">
                      <td className="py-5 pl-6 pr-4 font-medium text-slate-800">
                        {customer.first_name} {customer.last_name}
                      </td>
                      <td className="py-5 px-4 text-slate-600 font-mono">{customer.phone}</td>
                      <td className="py-5 px-4 text-slate-600">{customer.email || '-'}</td>
                      <td className="py-5 px-4">
                        <span className="bg-emerald-100 text-emerald-800 px-4 py-2 rounded-full text-sm font-bold">
                          {customer.points} pts
                        </span>
                      </td>
                      <td className="py-5 pr-6">
                        <button className="text-emerald-600 hover:text-emerald-700 p-2 rounded-lg hover:bg-emerald-50 transition-all">
                          <Edit3 size={18} />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {filteredCustomers.length === 0 && (
                    <tr>
                      <td colSpan="5" className="py-20 text-center">
                        <Users className="w-16 h-16 text-slate-400 mx-auto mb-4 opacity-50" />
                        <p className="text-xl text-slate-500 font-semibold">Nessun cliente trovato</p>
                        <p className="text-slate-400 mt-1">
                          {search ? `Nessun risultato per "${search}"` : 'Aggiungi il primo cliente!'}
                        </p>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
