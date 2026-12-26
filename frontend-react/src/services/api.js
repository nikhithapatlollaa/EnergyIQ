import axios from 'axios'

const api = axios.create({
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json'
  },
  timeout: 20000
})

api.interceptors.request.use(config => {

  const token = sessionStorage.getItem('token')

  if (token && !config.url?.startsWith('/auth/')) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

api.interceptors.response.use(

  response => response,

  error => {

    if (
      error.response?.status === 401 &&
      !error.config?.url?.startsWith('/auth/')
    ) {

      sessionStorage.removeItem('token')
      sessionStorage.removeItem('user')

      window.location.replace('/login')
    }

    return Promise.reject(error)
  }
)

export default api