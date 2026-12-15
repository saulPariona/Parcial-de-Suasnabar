import { useEffect, useState } from 'react'
import api from '../api'
import EstudianteForm from './EstudianteForm'
import EstudianteTabla from './EstudianteTabla'

export default function Estudiantes() {
  const [estudiantes, setEstudiantes] = useState([])
  const [error, setError] = useState(null)

  async function cargar() {
    try {
      const { data } = await api.get('/students')
      setEstudiantes(data)
      setError(null)
    } catch {
      setError('No se pudo cargar la lista de estudiantes')
    }
  }

  useEffect(() => {
    void cargar()
  }, [])

  async function registrar(datos) {
    await api.post('/students', datos)
    await cargar()
  }

  return (
    <div className="estudiantes">
      <EstudianteForm onGuardar={registrar} />
      <section>
        <h2>Estudiantes ({estudiantes.length})</h2>
        {error && <p className="aviso aviso-error">{error}</p>}
        <EstudianteTabla estudiantes={estudiantes} />
      </section>
    </div>
  )
}
