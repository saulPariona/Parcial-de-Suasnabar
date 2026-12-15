import { useState } from 'react'
import Login from './components/Login'
import Estudiantes from './components/Estudiantes'

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem('token'))
  const [username, setUsername] = useState(() => localStorage.getItem('username'))

  function iniciarSesion(nuevoToken, usuario) {
    localStorage.setItem('token', nuevoToken)
    localStorage.setItem('username', usuario)
    setToken(nuevoToken)
    setUsername(usuario)
  }

  function cerrarSesion() {
    localStorage.removeItem('token')
    localStorage.removeItem('username')
    setToken(null)
    setUsername(null)
  }

  if (!token) return <Login onLogin={iniciarSesion} />

  return (
    <>
      <header className="topbar">
        <span className="marca">Registro de estudiantes</span>
        <div className="sesion">
          <span>{username}</span>
          <button className="btn" onClick={cerrarSesion}>Cerrar sesión</button>
        </div>
      </header>
      <main className="contenido">
        <Estudiantes />
      </main>
    </>
  )
}
