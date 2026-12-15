import api from '../api'
import EstudianteForm from './EstudianteForm'

export default function Estudiantes() {
  async function registrar(datos) {
    await api.post('/students', datos)
  }

  return (
    <div className="estudiantes">
      <EstudianteForm onGuardar={registrar} />
    </div>
  )
}
