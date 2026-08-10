# Portal de Constancias Automatizadas — Manual de Desarrollador

Sistema de solicitud, pago y administración de **constancias de estudio** de la Universidad Tecnológica Metropolitana de Aguascalientes (UTMA), con descarga de constancias en formato **PDF** (formato estudiantil).

---

## 1. Tecnologías

### Backend (`backend/`)
- **Node.js** + **Express** 4 — API REST.
- **MongoDB** + **Mongoose** 8 — base de datos.
- **JWT** (`jsonwebtoken`) — autenticación y protección de rutas.
- **bcryptjs** — hashing de contraseñas.
- **pdfkit** — generación de constancias en PDF.
- **TypeScript** 5 — ejecutado con `ts-node-dev` en desarrollo.

### Frontend (`frontend/`)
- **React** 18 + **Vite** 5.
- **React Router** 6 — enrutado.
- **Tailwind CSS** 3 — estilos (paleta personalizada en `tailwind.config.js`).

---

## 2. Estructura del proyecto

```
proyecto/
├── backend/
│   ├── src/
│   │   ├── assets/                    # utma.png (logo para el PDF)
│   │   ├── controllers/
│   │   │   ├── auth.controller.ts     # login + seedAdmin
│   │   │   └── certificate.controller.ts  # CRUD solicitudes + PDF
│   │   ├── middleware/
│   │   │   └── auth.middleware.ts     # verificarToken (JWT)
│   │   ├── models/
│   │   │   ├── User.ts                # usuarios administradores
│   │   │   └── CertificateRequest.ts  # solicitudes de constancia
│   │   ├── routes/
│   │   │   └── certificate.routes.ts  # definición de endpoints
│   │   ├── services/
│   │   │   └── pdf.service.ts         # generación del PDF
│   │   └── index.ts                   # arranque del servidor
│   ├── .env
│   ├── package.json
│   └── tsconfig.json
└── frontend/
    ├── src/
    │   ├── components/                # Navbar, FooterMenu
    │   ├── pages/
    │   │   ├── StudentFlow.tsx        # flujo del estudiante (3 pasos)
    │   │   └── Dashboard.tsx          # panel administrativo
    │   ├── services/
    │   │   └── api.ts                 # cliente HTTP + descarga PDF
    │   └── App.tsx                    # rutas
    ├── vite.config.ts                 # proxy /api → localhost:5000
    ├── tailwind.config.js
    └── package.json
```

---

## 3. Requisitos previos

- **Node.js** ≥ 18 (se recomienda LTS).
- **MongoDB** instalado y ejecutándose en `localhost:27017`.
- npm (incluido con Node.js).

---

## 4. Configuración del entorno

Crea el archivo `backend/.env` (ya existe en el repo; se incluye por ser un proyecto académico):

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/portal-constancias
JWT_SECRET=utm-constancias-secret-key-2024
JWT_EXPIRES=8h
```

| Variable | Descripción | Valor por defecto |
|---|---|---|
| `PORT` | Puerto del servidor Express | `5000` |
| `MONGO_URI` | Cadena de conexión a MongoDB | `mongodb://localhost:27017/portal-constancias` |
| `JWT_SECRET` | Secreto para firmar tokens JWT | `utm-constancias-secret-key` |
| `JWT_EXPIRES` | Tiempo de expiración del token | `8h` |

> **Seguridad:** en producción usa un `JWT_SECRET` fuerte y único.

---

## 5. Instalación y ejecución

### 5.1 Instalar dependencias

```bash
# Backend
cd backend
npm install

# Frontend (en otra terminal)
cd frontend
npm install
```

### 5.2 Iniciar en desarrollo

```bash
# Terminal 1 — Backend (http://localhost:5000)
cd backend
npm run dev

# Terminal 2 — Frontend (http://localhost:3000)
cd frontend
npm run dev
```

Vite usa un **proxy** que redirige `/api` al backend en `http://localhost:5000` (definido en `frontend/vite.config.ts`), por lo que el frontend no necesita configuración adicional.

### 5.3 Usuario administrador por defecto

Al arrancar, el backend ejecuta `seedAdmin()` y crea automáticamente:

- **Usuario:** `admin`
- **Contraseña:** `admin123`

> **Importante:** cambia esta credencial en producción.

---

## 6. Scripts disponibles

### Backend
| Comando | Descripción |
|---|---|
| `npm run dev` | Ejecuta en modo desarrollo con recarga automática (`ts-node-dev`). |
| `npm run build` | Compila TypeScript a `dist/` y copia `src/assets` → `dist/assets`. |
| `npm start` | Ejecuta la versión compilada (`node dist/index.js`). |

### Frontend
| Comando | Descripción |
|---|---|
| `npm run dev` | Servidor de desarrollo Vite (puerto 3000). |
| `npm run build` | Compila TypeScript y genera el bundle en `dist/`. |
| `npm run preview` | Previsualiza el build de producción. |

---

## 6.1 Capturas del proyecto

Vistas principales del sistema (disponibles en la carpeta `screenshots/`):

### Flujo del estudiante

| | |
|---|---|
| **Paso 1 — Datos** | **Paso 2 — Pago** |
| ![Paso 1](screenshots/estudiante-paso1.png) | ![Paso 2](screenshots/estudiante-paso2.png) |
| **Paso 3 — Confirmación** | |
| ![Paso 3](screenshots/estudiante-paso3.png) | |

### Panel administrativo

| | |
|---|---|
| **Inicio de sesión** | **Historial de constancias** |
| ![Login](screenshots/admin-login.png) | ![Dashboard](screenshots/admin-dashboard.png) |
| **Detalle de solicitud** | |
| ![Detalle](screenshots/admin-detalle.png) | |

### Constancia en PDF

Ejemplo del documento generado por el backend: [constancia-ejemplo.pdf](screenshots/constancia-ejemplo.pdf)

---

## 7. API REST

Base URL: `http://localhost:5000/api`

| Método | Ruta | Protegida | Descripción |
|---|---|---|---|
| `POST` | `/auth/login` | No | Inicia sesión y devuelve el token JWT. |
| `POST` | `/certificates` | No | Crea una solicitud de constancia (flujo de pago del estudiante). |
| `GET` | `/certificates` | Sí | Lista solicitudes. Admite query `?busqueda=` (nombre, apellido, matrícula o referencia). |
| `GET` | `/certificates/:id` | Sí | Detalle de una solicitud. |
| `GET` | `/certificates/:id/pdf` | Sí | Descarga la constancia de estudio en PDF. |
| `GET` | `/health` | No | Estado del servicio. |

Las rutas protegidas requieren el header:

```
Authorization: Bearer <token>
```

### Ejemplos

**Login**
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"usuario":"admin","password":"admin123"}'
```

**Crear solicitud**
```bash
curl -X POST http://localhost:5000/api/certificates \
  -H "Content-Type: application/json" \
  -d '{"nombre":"María","apellido":"González","email":"utm23090754@utma.edu.mx","cedula":"utm12345678","carrera":"Desarrollo de Software","cuatrimestre":"3° Cuatrimestre","motivo":"Beca"}'
```

**Descargar constancia en PDF**
```bash
curl -o constancia.pdf http://localhost:5000/api/certificates/<id>/pdf \
  -H "Authorization: Bearer <token>"
```

---

## 8. Modelos de datos

### User
| Campo | Tipo | Notas |
|---|---|---|
| `usuario` | string | Único, obligatorio. |
| `password` | string | Hash bcrypt (pre-hook `save`). |
| `nombre` | string | Obligatorio. |
| `compararPassword()` | método | Compara la contraseña en texto plano contra el hash. |

### CertificateRequest
| Campo | Tipo | Notas |
|---|---|---|
| `referencia` | string | Único, formato `REF-123456`. |
| `nombre` | string | Obligatorio. |
| `apellido` | string | Obligatorio. |
| `email` | string | Obligatorio, se guarda en minúsculas. |
| `cedula` | string | Obligatorio, formato `utm` + 8 dígitos (validado). |
| `carrera` | string | Obligatorio. |
| `cuatrimestre` | string | Obligatorio (ej. `3° Cuatrimestre`). |
| `motivo` | string | Obligatorio. |
| `totalPagado` | number | Monto pagado (se asigna `29.0` al crear). |
| `fechaCreacion` | Date | Por defecto `Date.now`; es la **fecha de solicitud** que aparece en el PDF. |

---

## 9. Generación del PDF

`backend/src/services/pdf.service.ts` genera la constancia con `pdfkit` (formato `LETTER`). Contenido:

1. Logotipo `utma.png` (se lee desde `src/assets`, centrado en el encabezado).
2. Nombre de la universidad y título **"Constancia de Estudio"**.
3. Referencia, nombre completo, matrícula, carrera, cuatrimestre y **fecha de solicitud** (`fechaCreacion`).
4. Apartado de firma de Servicios Escolares.

La ruta de la imagen se resuelve con `path.join(__dirname, '..', 'assets', 'utma.png')`; el script `build` copia `src/assets` → `dist/assets` para que funcione también en producción.

> Si cambias el logo, reemplaza `backend/src/assets/utma.png` (y opcionalmente `frontend/src/assets/utma.png` para el sitio). El build de producción requiere volver a ejecutar `npm run build` en el backend.

---

## 10. Flujo del frontend

### StudentFlow (3 pasos, estado en la URL con `?step=`)
1. **Datos:** formulario validado (nombre, apellido, correo, matrícula `utm\d{8}`, carrera, cuatrimestre, motivo).
2. **Pago:** resumen y desglose de costos (92.00 MXN); al pulsar "Pagar" se llama a `crearSolicitud`.
3. **Confirmación:** muestra la referencia y los datos del registro devueltos por la API.

### Dashboard (panel administrativo)
- Login con JWT (token y usuario guardados en `localStorage`).
- Tabla de solicitudes con búsqueda por texto.
- Modal de detalle.
- Descarga de PDF por fila o desde el modal mediante `descargarConstanciaPDF(id)` en `api.ts`.

---

## 11. Compilación y despliegue

### Backend (producción)
```bash
cd backend
npm run build
npm start
```

### Frontend (producción)
```bash
cd frontend
npm run build
npm run preview
```

El frontend espera consumir la API bajo `/api` (misma raíz). En producción, configura el servidor web para servir `frontend/dist/` y hacer proxy de `/api` hacia el backend.

---

## 12. Solución de problemas

| Problema | Solución |
|---|---|
| `Conectado a MongoDB` no aparece al iniciar | Verifica que MongoDB esté ejecutándose y que `MONGO_URI` sea correcto. |
| Error CORS en el navegador | El backend usa `cors()` para todos los orígenes; revisa que el puerto del frontend sea el esperado. |
| `401 Acceso denegado` al descargar PDF | El token expiró o no se envió; vuelve a iniciar sesión en el dashboard. |
| El PDF no muestra el logo en producción | Recompila el backend (`npm run build`) para copiar `src/assets` → `dist/assets`. |
| El frontend no conecta con la API | Asegúrate de que el backend esté en `http://localhost:5000` (proxy de Vite). |
| Error de tipos al compilar `auth.controller.ts` | Usa `process.env.JWT_EXPIRES as SignOptions['expiresIn']` (ya aplicado). |
