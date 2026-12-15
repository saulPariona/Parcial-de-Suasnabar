export default function EstudianteTabla({ estudiantes }) {
  if (estudiantes.length === 0) {
    return <p className="panel vacio">Aún no hay estudiantes registrados.</p>
  }

  return (
    <div className="panel tabla-wrap">
      <table>
        <thead>
          <tr>
            <th>Código</th>
            <th>DNI</th>
            <th>Nombres</th>
            <th>Apellidos</th>
            <th>Correo electrónico</th>
            <th>Carrera profesional</th>
          </tr>
        </thead>
        <tbody>
          {estudiantes.map((e) => (
            <tr key={e.id}>
              <td data-label="Código">{e.codigo}</td>
              <td data-label="DNI">{e.dni}</td>
              <td data-label="Nombres">{e.nombres}</td>
              <td data-label="Apellidos">{e.apellidos}</td>
              <td data-label="Correo">{e.correoElectronico}</td>
              <td data-label="Carrera">{e.carreraProfesional}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
