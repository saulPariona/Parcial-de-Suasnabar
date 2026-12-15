import axios from 'axios'

const api = axios.create({ baseURL: 'http://localhost:8081' })

// Adjunta el token JWT guardado en LocalStorage a cada peticion
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Si el token expiro o es invalido, se cierra la sesion
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401 && localStorage.getItem('token')) {
      localStorage.removeItem('token')
      localStorage.removeItem('username')
      window.location.reload()
    }
    return Promise.reject(err)
  }
)

export default api
