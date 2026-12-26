import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Zap, UserPlus, ArrowRight } from 'lucide-react'

import { useAuth } from '../context/AuthContext'

const inputStyle =
  'w-full bg-white border border-slate-300 rounded-xl p-3 mt-2 outline-none focus:border-emerald-500'

function Register() {

  const { register } = useAuth()
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  })

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  function handleChange(event) {

    setForm(previous => ({
      ...previous,
      [event.target.name]: event.target.value
    }))
  }

  async function handleSubmit(event) {

    event.preventDefault()
    setError('')

    if (!form.name.trim()) {
      setError('Please enter your name.')
      return
    }

    if (form.password.length < 8) {
      setError('Password must contain at least 8 characters.')
      return
    }

    if (form.password !== form.confirmPassword) {
      setError('Passwords do not match.')
      return
    }

    setLoading(true)

    try {

      await register(
        form.name.trim(),
        form.email.trim(),
        form.password
      )

      navigate('/login', { replace: true })

    } catch (err) {

      setError(
        err.response?.status === 409
          ? 'An account with this email already exists.'
          : 'Registration failed. Please check your details.'
      )

    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 to-emerald-950 flex items-center justify-center p-6">

      <div className="bg-white rounded-3xl shadow-xl p-8 w-full max-w-md">

        <div className="flex items-center gap-3 mb-6">

          <div className="bg-emerald-600 text-white p-3 rounded-xl">
            <Zap size={26} />
          </div>

          <h2 className="text-2xl font-bold">
            EnergyIQ
          </h2>

        </div>

        <h1 className="text-3xl font-bold">
          Create Account
        </h1>

        <p className="text-slate-500 mt-2">
          Start exploring energy intelligence.
        </p>

        {error && (
          <div className="bg-red-50 text-red-700 rounded-lg p-3 mt-5">
            {error}
          </div>
        )}

        <form
          onSubmit={handleSubmit}
          className="space-y-4 mt-6"
        >

          <div>

            <label className="text-sm font-semibold">
              Full Name
            </label>

            <input
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="Enter your name"
              autoComplete="name"
              required
              className={inputStyle}
            />

          </div>

          <div>

            <label className="text-sm font-semibold">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="Enter your email"
              autoComplete="email"
              required
              className={inputStyle}
            />

          </div>

          <div>

            <label className="text-sm font-semibold">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              placeholder="Minimum 8 characters"
              autoComplete="new-password"
              required
              className={inputStyle}
            />

          </div>

          <div>

            <label className="text-sm font-semibold">
              Confirm Password
            </label>

            <input
              type="password"
              name="confirmPassword"
              value={form.confirmPassword}
              onChange={handleChange}
              placeholder="Re-enter your password"
              autoComplete="new-password"
              required
              className={inputStyle}
            />

          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-xl font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
          >

            <UserPlus size={19} />

            {loading ? 'Creating Account...' : 'Create Account'}

            <ArrowRight size={18} />

          </button>

        </form>

        <p className="text-center text-slate-500 mt-6">

          Already have an account?{' '}

          <Link
            to="/login"
            className="text-emerald-600 font-semibold"
          >
            Sign In
          </Link>

        </p>

      </div>

    </div>
  )
}

export default Register