import { useEffect, useState } from 'react'
import api from '../api'
import EstudianteForm from './EstudianteForm'
import EstudianteTabla from './EstudianteTabla'

export default function Estudiantes() {
  const [estudiantes, setEstudiantes] = useState([])
  const [error, setError] = useState(null)
  const [editando, setEditando] = useState(null)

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

  async function guardar(datos) {
    if (editando) {
      await api.put(`/students/${editando.id}`, datos)
      setEditando(null)
    } else {
      await api.post('/students', datos)
    }
    await cargar()
  }

  async function eliminar(estudiante) {
    if (!window.confirm(`¿Eliminar a ${estudiante.nombres} ${estudiante.apellidos}?`)) return
    try {
      await api.delete(`/students/${estudiante.id}`)
      if (editando?.id === estudiante.id) setEditando(null)
      await cargar()
    } catch {
      setError('No se pudo eliminar el estudiante')
    }
  }

  return (
    <div className="estudiantes">
      <EstudianteForm
        key={editando?.id ?? 'nuevo'}
        estudiante={editando}
        onGuardar={guardar}
        onCancelar={() => setEditando(null)}
      />
      <section>
        <h2>Estudiantes ({estudiantes.length})</h2>
        {error && <p className="aviso aviso-error">{error}</p>}
        <EstudianteTabla
          estudiantes={estudiantes}
          onEditar={(e) => {
            setEditando(e)
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          onEliminar={eliminar}
        />
      </section>
    </div>
  )
}
