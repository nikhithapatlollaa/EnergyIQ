import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import {
  Zap,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  BrainCircuit,
  ShieldCheck,
  ChartNoAxesCombined
} from 'lucide-react'

import { useAuth } from '../context/AuthContext'

function Login() {

  const { login } = useAuth()
  const navigate = useNavigate()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function handleSubmit(event) {

    event.preventDefault()

    setLoading(true)
    setError('')

    try {

      await login(email, password)

      navigate('/', { replace: true })

    } catch (err) {

      setError(
        err.response?.status === 401
          ? 'Invalid email or password.'
          : 'Unable to log in. Please try again.'
      )

    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2">

      <div className="hidden lg:flex bg-gradient-to-br from-slate-950 to-emerald-950 text-white p-12 flex-col justify-between">

        <div className="flex items-center gap-3">

          <div className="bg-emerald-500 p-3 rounded-xl">
            <Zap size={28} />
          </div>

          <div>
            <h1 className="text-2xl font-bold">
              EnergyIQ
            </h1>

            <p className="text-sm text-emerald-300">
              Intelligent Energy Platform
            </p>
          </div>

        </div>

        <div>

          <h2 className="text-5xl font-bold leading-tight">
            Powering a smarter,
            <span className="text-emerald-400">
              {' '}sustainable future.
            </span>
          </h2>

          <p className="text-slate-300 mt-6 text-lg">
            Monitor energy consumption, identify potential
            shortages and estimate demand with machine learning.
          </p>

          <div className="space-y-6 mt-12">

            {[
              {
                icon: ChartNoAxesCombined,
                title: 'Energy Analytics',
                description: 'Regional energy monitoring'
              },
              {
                icon: BrainCircuit,
                title: 'AI Demand Prediction',
                description: 'Machine learning powered estimates'
              },
              {
                icon: ShieldCheck,
                title: 'JWT Authentication',
                description: 'Authenticated access to platform APIs'
              }
            ].map(item => (

              <div
                key={item.title}
                className="flex items-center gap-4"
              >

                <div className="bg-white/10 p-3 rounded-xl">
                  <item.icon className="text-emerald-400" />
                </div>

                <div>
                  <h3 className="font-semibold">
                    {item.title}
                  </h3>

                  <p className="text-sm text-slate-400">
                    {item.description}
                  </p>
                </div>

              </div>

            ))}

          </div>

        </div>

        <p className="text-sm text-slate-400">
          EnergyIQ · Energy Intelligence Platform
        </p>

      </div>

      <div className="bg-slate-50 flex items-center justify-center p-8">

        <div className="w-full max-w-md">

          <div className="bg-emerald-100 text-emerald-700 w-fit p-4 rounded-2xl mb-6">
            <Zap size={32} />
          </div>

          <h1 className="text-3xl font-bold">
            Welcome back
          </h1>

          <p className="text-slate-500 mt-2">
            Sign in to your EnergyIQ workspace.
          </p>

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-700 p-3 rounded-lg mt-5">
              {error}
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-5 mt-8"
          >

            <div>

              <label className="text-sm font-semibold">
                Email Address
              </label>

              <div className="relative mt-2">

                <Mail
                  size={19}
                  className="absolute left-4 top-4 text-slate-400"
                />

                <input
                  type="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  autoComplete="email"
                  required
                  className="w-full bg-white border border-slate-300 rounded-xl py-3 pl-12 pr-4 outline-none focus:border-emerald-500"
                />

              </div>

            </div>

            <div>

              <label className="text-sm font-semibold">
                Password
              </label>

              <div className="relative mt-2">

                <LockKeyhole
                  size={19}
                  className="absolute left-4 top-4 text-slate-400"
                />

                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  required
                  className="w-full bg-white border border-slate-300 rounded-xl py-3 pl-12 pr-12 outline-none focus:border-emerald-500"
                />

                <button
                  type="button"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-4 text-slate-400"
                >

                  {showPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />}

                </button>

              </div>

            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl py-4 font-semibold flex items-center justify-center gap-3 disabled:opacity-50"
            >

              {loading ? 'Signing in...' : 'Sign In'}

              <ArrowRight size={19} />

            </button>

          </form>

          <p className="text-center text-slate-500 mt-6">

            Don't have an account?{' '}

            <Link
              to="/register"
              className="text-emerald-600 font-semibold"
            >
              Create Account
            </Link>

          </p>

        </div>

      </div>

    </div>
  )
}

export default Login