import { useState } from 'react'

const VACIO = { codigo: '', dni: '', nombres: '', apellidos: '', correoElectronico: '', carreraProfesional: '' }

export default function EstudianteForm({ estudiante, onGuardar, onCancelar }) {
  const [datos, setDatos] = useState(estudiante ?? VACIO)
  const [error, setError] = useState(null)
  const [guardando, setGuardando] = useState(false)

  function cambiar(e) {
    setDatos({ ...datos, [e.target.name]: e.target.value })
  }

  async function enviar(e) {
    e.preventDefault()
    setError(null)
    setGuardando(true)
    try {
      await onGuardar(datos)
      setDatos(VACIO)
    } catch (err) {
      setError(err.response?.data?.error ?? 'No se pudo guardar el estudiante')
    } finally {
      setGuardando(false)
    }
  }

  return (
    <form className="panel form-estudiante" onSubmit={enviar}>
      <h2>{estudiante ? 'Editar estudiante' : 'Nuevo estudiante'}</h2>
      <div className="campos">
        <label>
          Código
          <input name="codigo" value={datos.codigo} onChange={cambiar} required />
        </label>
        <label>
          DNI
          <input name="dni" value={datos.dni} onChange={cambiar} required pattern="\d{8}" maxLength={8}
            inputMode="numeric" title="8 dígitos" />
        </label>
        <label>
          Nombres
          <input name="nombres" value={datos.nombres} onChange={cambiar} required />
        </label>
        <label>
          Apellidos
          <input name="apellidos" value={datos.apellidos} onChange={cambiar} required />
        </label>
        <label>
          Correo electrónico
          <input type="email" name="correoElectronico" value={datos.correoElectronico} onChange={cambiar} required />
        </label>
        <label>
          Carrera profesional
          <input name="carreraProfesional" value={datos.carreraProfesional} onChange={cambiar} required />
        </label>
      </div>

      {error && <p className="aviso aviso-error">{error}</p>}

      <div className="acciones">
        <button type="submit" className="btn btn-primario" disabled={guardando}>
          {guardando ? 'Guardando…' : estudiante ? 'Guardar cambios' : 'Registrar'}
        </button>
        {estudiante && (
          <button type="button" className="btn" onClick={onCancelar}>Cancelar</button>
        )}
      </div>
    </form>
  )
}
