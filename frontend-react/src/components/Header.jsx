import { CircleUserRound } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

function Header() {

  const { user } = useAuth()

  const today = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })

  return (
    <header className="bg-white border-b border-slate-200 px-8 py-4 flex justify-between items-center">

      <div>

        <h2 className="font-semibold text-slate-800">
          Energy Intelligence Workspace
        </h2>

        <p className="text-sm text-slate-500">
          {today}
        </p>

      </div>

      <div className="flex items-center gap-3">

        <div className="text-right">

          <p className="font-semibold capitalize">
            {user?.name || 'User'}
          </p>

          <p className="text-xs text-slate-500">
            {user?.email || 'EnergyIQ Workspace'}
          </p>

        </div>

        <div className="bg-emerald-100 text-emerald-700 p-2 rounded-full">
          <CircleUserRound size={30} />
        </div>

      </div>

    </header>
  )
}

export default Header