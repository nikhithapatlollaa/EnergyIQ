import {
  NavLink,
  useNavigate
} from 'react-router-dom'

import {
  Zap,
  LayoutDashboard,
  Database,
  TriangleAlert,
  ChartNoAxesCombined,
  CloudSun,
  BrainCircuit,
  LogOut
} from 'lucide-react'

import { useAuth } from '../context/AuthContext'

const menuItems = [
  { name: 'Dashboard', path: '/', icon: LayoutDashboard },
  { name: 'Energy Records', path: '/records', icon: Database },
  { name: 'Crisis Alerts', path: '/alerts', icon: TriangleAlert },
  { name: 'Historical Trends', path: '/trends', icon: ChartNoAxesCombined },
  { name: 'Live Weather', path: '/weather', icon: CloudSun },
  { name: 'AI Prediction', path: '/prediction', icon: BrainCircuit }
]

function Sidebar() {

  const { logout } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {

    logout()

    navigate('/login', { replace: true })
  }

  return (
    <aside className="fixed top-0 left-0 h-screen w-64 bg-slate-950 text-white flex flex-col">

      <div className="p-6 border-b border-slate-800">

        <div className="flex items-center gap-3">

          <div className="bg-emerald-600 p-3 rounded-xl">
            <Zap size={24} />
          </div>

          <div>
            <h1 className="text-xl font-bold">
              EnergyIQ
            </h1>

            <p className="text-xs text-slate-400">
              Energy Intelligence
            </p>
          </div>

        </div>

      </div>

      <nav className="flex-1 p-4 space-y-2">

        <p className="text-xs text-slate-500 px-3 py-3">
          MAIN MENU
        </p>

        {menuItems.map(item => (

          <NavLink
            key={item.name}
            to={item.path}
            end={item.path === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                isActive
                  ? 'bg-emerald-600 text-white'
                  : 'text-slate-400 hover:bg-slate-800 hover:text-white'
              }`
            }
          >

            <item.icon size={20} />

            <span className="text-sm">
              {item.name}
            </span>

          </NavLink>

        ))}

      </nav>

      <div className="p-4 border-t border-slate-800">

        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-slate-400 hover:bg-red-950 hover:text-red-400 rounded-lg"
        >

          <LogOut size={20} />

          Logout

        </button>

      </div>

    </aside>
  )
}

export default Sidebar