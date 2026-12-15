import { useState } from 'react'
import api from '../api'

export default function Login({ onLogin }) {
  const [modo, setModo] = useState('login') // 'login' | 'register'
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [mensaje, setMensaje] = useState(null)
  const [cargando, setCargando] = useState(false)

  const esLogin = modo === 'login'

  async function enviar(e) {
    e.preventDefault()
    setMensaje(null)
    setCargando(true)
    try {
      if (esLogin) {
        const { data } = await api.post('/login', { username, password })
        onLogin(data.token, data.username)
      } else {
        await api.post('/register', { username, password })
        setModo('login')
        setMensaje({ tipo: 'ok', texto: 'Cuenta creada. Ahora inicia sesión.' })
      }
    } catch (err) {
      setMensaje({ tipo: 'error', texto: err.response?.data?.error ?? 'No se pudo conectar con el servidor' })
    } finally {
      setCargando(false)
    }
  }

  function cambiarModo() {
    setModo(esLogin ? 'register' : 'login')
    setMensaje(null)
  }

  return (
    <main className="auth">
      <form className="auth-card" onSubmit={enviar}>
        <h1>Registro de estudiantes</h1>
        <p className="auth-sub">{esLogin ? 'Inicia sesión para continuar' : 'Crea una cuenta de acceso'}</p>

        <label>
          Usuario
          <input value={username} onChange={(e) => setUsername(e.target.value)} required autoFocus />
        </label>
        <label>
          Contraseña
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={4} />
        </label>

        {mensaje && <p className={`aviso aviso-${mensaje.tipo}`}>{mensaje.texto}</p>}

        <button type="submit" className="btn btn-primario" disabled={cargando}>
          {cargando ? 'Enviando…' : esLogin ? 'Iniciar sesión' : 'Crear cuenta'}
        </button>
        <button type="button" className="btn-link" onClick={cambiarModo}>
          {esLogin ? '¿No tienes cuenta? Regístrate' : 'Ya tengo cuenta'}
        </button>
      </form>
    </main>
  )
}
