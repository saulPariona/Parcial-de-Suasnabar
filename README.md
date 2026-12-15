# Registro de estudiantes: evaluación final

**Curso:** Desarrollo de Aplicaciones Web, semestre IX
**Docente:** Dr. Jaime Suasnábar Terrel
**Alumno:** PARIONA RAMOS SAUL ANIBAL

Aplicación web para registrar estudiantes. El backend usa Java (Spring Boot), el frontend React y los datos se guardan en MySQL. Para entrar hay que autenticarse con JWT.

| Pregunta | Qué se pide | Dónde está |
|---|---|---|
| 1 | Autenticación JWT (`/register`, `/login`, token) | `backend/.../security`, `AuthController.java` |
| 2 | Entidad `Estudiante` con JPA y conexión a MySQL | `backend/.../model`, `application.properties`, `backend/database` |
| 3 | CRUD REST `/students` | `EstudianteController.java` |
| 4 | Frontend React: login, formulario, tabla, editar y eliminar | `frontend/src/components` |
| 5 | Integración con Axios, token en LocalStorage, diseño responsive | `frontend/src/api.js`, `App.jsx`, `index.css` |

---

## Arquitectura de desarrollo

```mermaid
flowchart LR
    U[Usuario] --> R["Frontend React + Vite<br/>localhost:5173"]
    R -- "Axios + Authorization: Bearer token" --> F["JwtFilter"]
    subgraph B["Backend Spring Boot · localhost:8081"]
        F --> C["Controllers<br/>AuthController · EstudianteController"]
        C --> RP["Repositories<br/>Spring Data JPA"]
    end
    RP -- "JDBC / Hibernate" --> DB[("MySQL (XAMPP)<br/>parcial_estudiantes")]
    R -. "token guardado" .-> LS[(LocalStorage)]
```

El backend está organizado en capas:

- **Controller**: recibe las peticiones HTTP y devuelve JSON (`AuthController`, `EstudianteController`)
- **Repository**: acceso a datos con Spring Data JPA (`EstudianteRepository`, `UsuarioRepository`)
- **Model**: entidades JPA que se mapean a las tablas (`Estudiante`, `Usuario`)
- **Security**: configuración de Spring Security, generación y validación del token (`JwtService`), y el filtro que revisa el header `Authorization` en cada petición (`JwtFilter`)

### Flujo de autenticación

1. `POST /register` guarda al usuario con la contraseña cifrada con **BCrypt**.
2. `POST /login` comprueba la contraseña y devuelve un **token JWT** firmado (HS384), que vence a las 24 horas.
3. El frontend guarda el token en **LocalStorage** y Axios lo envía en cada petición como `Authorization: Bearer <token>`.
4. `JwtFilter` valida el token. Si no hay token o no es válido, la API responde **401**, y el frontend cierra la sesión.

### Tecnologías

| Capa | Tecnología |
|---|---|
| Backend | Java 21, Spring Boot 4, Spring Security, Spring Data JPA, Bean Validation, JJWT 0.12 |
| Base de datos | MySQL / MariaDB (XAMPP) |
| Frontend | React 19, Vite, Axios, CSS sin frameworks |
| Pruebas | JUnit 5, Spring MockMvc |

### Estructura del proyecto

```
├── backend/
│   ├── database/parcial_estudiantes.sql      # script de la BD + 5 seeders
│   ├── src/main/java/com/parcial/backend/
│   │   ├── controller/  AuthController, EstudianteController
│   │   ├── model/       Estudiante, Usuario
│   │   ├── repository/  EstudianteRepository, UsuarioRepository
│   │   └── security/    JwtService, JwtFilter, SecurityConfig
│   ├── src/main/resources/application.properties
│   └── src/test/java/com/parcial/backend/ApiTests.java
├── frontend/
│   └── src/
│       ├── api.js                    # Axios + interceptor JWT
│       ├── App.jsx                   # sesión con LocalStorage
│       ├── index.css                 # estilos responsive
│       └── components/  Login, Estudiantes, EstudianteForm, EstudianteTabla
└── capturas/                         # capturas de funcionamiento
```

### Modelo de datos

Tabla `estudiantes`:

| Columna | Tipo | Restricción |
|---|---|---|
| `id` | BIGINT | PK, autoincremental |
| `codigo` | VARCHAR(255) | obligatorio, único |
| `dni` | VARCHAR(8) | obligatorio, único, 8 dígitos |
| `nombres` | VARCHAR(255) | obligatorio |
| `apellidos` | VARCHAR(255) | obligatorio |
| `correo_electronico` | VARCHAR(255) | obligatorio, formato email |
| `carrera_profesional` | VARCHAR(255) | obligatorio |

Tabla `usuarios`: `id`, `username` (único) y `password` (cifrada con BCrypt).

### Endpoints

| Método | Ruta | Protegido | Descripción |
|---|---|---|---|
| POST | `/register` | No | Registra un usuario |
| POST | `/login` | No | Devuelve `{ token, username }` |
| GET | `/students` | JWT | Lista los estudiantes |
| POST | `/students` | JWT | Registra un estudiante |
| PUT | `/students/{id}` | JWT | Actualiza un estudiante |
| DELETE | `/students/{id}` | JWT | Elimina un estudiante |

---

## Cómo ejecutarlo

**Requisitos:** Java 21, Node.js 20 o superior y XAMPP con MySQL iniciado en el puerto 3306.

1. **Base de datos:** en phpMyAdmin, pestaña *Importar*, sube `backend/database/parcial_estudiantes.sql`. Crea la base `parcial_estudiantes`, las tablas, 5 estudiantes y el usuario de acceso.
2. **Backend:**
   ```bash
   cd backend
   ./mvnw spring-boot:run      # en Windows: mvnw.cmd spring-boot:run
   ```
   Queda en `http://localhost:8081`. Se usa el 8081 porque Apache de XAMPP ocupa el 8080.
3. **Frontend:**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```
   Abre `http://localhost:5173`.
4. **Usuario de prueba:** `admin` / `admin123`. También puedes crear tu propia cuenta desde el login.

---

## Pruebas

El archivo `backend/src/test/java/com/parcial/backend/ApiTests.java` tiene pruebas de integración con **MockMvc** contra MySQL. Cada prueba corre dentro de una transacción que se revierte al terminar, así que no deja datos en la base.

```bash
cd backend
./mvnw test
```

| Prueba | Qué comprueba | Resultado |
|---|---|---|
| `registrarYLoguear` (antes de cada prueba) | `/register` devuelve 201 y `/login` devuelve un token | ✅ |
| `registroDuplicadoDevuelve409` | No se puede registrar dos veces el mismo usuario | ✅ |
| `loginConClaveIncorrectaDevuelve401` | Una contraseña incorrecta no da token | ✅ |
| `sinTokenNoSePuedeAccederAStudents` | `/students` sin token responde 401 | ✅ |
| `tokenFalsoDevuelve401` | Un token inválido responde 401 | ✅ |
| `crudCompletoDeEstudiantes` | POST 201, GET lista, PUT actualiza, DELETE 204, segundo DELETE 404 | ✅ |
| `dniInvalidoDevuelve400` | Un DNI que no tiene 8 dígitos responde 400 con mensaje | ✅ |
| `contextLoads` | La aplicación arranca y se conecta a MySQL | ✅ |

Resultado:

```
[INFO] Tests run: 6, Failures: 0, Errors: 0, Skipped: 0 -- in com.parcial.backend.ApiTests
[INFO] Tests run: 1, Failures: 0, Errors: 0, Skipped: 0 -- in com.parcial.backend.BackendApplicationTests
[INFO] Tests run: 7, Failures: 0, Errors: 0, Skipped: 0
[INFO] BUILD SUCCESS
```

También se probó la app a mano en el navegador con Playwright: login, registro, edición y eliminación, validación del DNI y la vista en celular. Las capturas de abajo salen de esa prueba.

---

## Capturas de funcionamiento

### 1. Inicio de sesión
![Login](capturas/01-login.png)

### 2. Crear cuenta de usuario
![Crear cuenta](capturas/02-crear-cuenta.png)

### 3. Lista de estudiantes después del login (5 seeders)
![Lista de estudiantes](capturas/03-lista-estudiantes.png)

### 4. Registrar un estudiante
![Registrar estudiante](capturas/04-registrar-estudiante.png)

### 5. Estudiante registrado en la tabla
![Estudiante registrado](capturas/05-estudiante-registrado.png)

### 6. Editar un estudiante
![Editar estudiante](capturas/06-editar-estudiante.png)

### 7. Después de eliminar el estudiante
![Estudiante eliminado](capturas/07-estudiante-eliminado.png)

### 8. Validación del DNI (8 dígitos)
![Validación DNI](capturas/08-validacion-dni.png)

### 9. Vista en celular (responsive)
![Móvil](capturas/09-movil-responsive.png)

### 10. Datos en MySQL (phpMyAdmin)
![phpMyAdmin](capturas/10-mysql-phpmyadmin.png)
