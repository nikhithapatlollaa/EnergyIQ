import {
  createContext,
  useContext,
  useState
} from 'react'

import api from '../services/api'

const AuthContext = createContext(null)

function getStoredUser() {
  try {
    return JSON.parse(sessionStorage.getItem('user'))
  } catch {
    return null
  }
}

export function AuthProvider({ children }) {

  const [token, setToken] = useState(
    sessionStorage.getItem('token')
  )

  const [user, setUser] = useState(getStoredUser)

  async function login(email, password) {

    const response = await api.post('/auth/login', {
      email,
      password
    })

    const newToken = response.data.token

    if (!newToken) {
      throw new Error('Login response did not contain a token.')
    }

    const userData = {
      email: email,
      name: response.data.name || email.split('@')[0]
    }

    sessionStorage.setItem('token', newToken)

    sessionStorage.setItem(
      'user',
      JSON.stringify(userData)
    )

    setToken(newToken)
    setUser(userData)
  }

  async function register(name, email, password) {

    await api.post('/auth/register', {
      name,
      email,
      password
    })
  }

  function logout() {

    sessionStorage.removeItem('token')
    sessionStorage.removeItem('user')

    setToken(null)
    setUser(null)
  }

  return (
    <AuthContext.Provider
      value={{
        token,
        user,
        isAuthenticated: Boolean(token),
        login,
        register,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}