# Portal de Constancias Automatizadas — Manual de Usuario

Sistema de la **Universidad Tecnológica Metropolitana de Aguascalientes (UTMA)** que permite solicitar, pagar y administrar **constancias de estudio** en formato PDF.

---

## 1. Acceso al sistema

| Sección | Dirección |
|---|---|
| Solicitud de constancia (estudiante) | `http://localhost:3000` |
| Panel administrativo | `http://localhost:3000/dashboard` |

> **Nota:** Las direcciones anteriores corresponden al entorno de desarrollo. En producción, reemplaza `localhost:3000` por la URL pública del sistema.

---

## 2. Módulo del estudiante

El estudiante puede solicitar una constancia de estudio en **3 pasos**.

### Paso 1 — Captura de datos

1. Abre la página principal del portal.
2. Completa el formulario con los siguientes datos:

| Campo | Descripción | Ejemplo |
|---|---|---|
| Nombre | Nombre del estudiante | María |
| Apellido | Apellido del estudiante | González |
| Correo electrónico | Correo donde se notifica la constancia | utm23090754@utma.edu.mx |
| Matrícula | Debe iniciar con `utm` + 8 números | utm12345678 |
| Carrera | Selecciona de la lista desplegable | Desarrollo de Software |
| Cuatrimestre actual | Selecciona del 1° al 11° | 3° Cuatrimestre |
| Motivo | Motivo de la solicitud (beca, trámite, etc.) | Solicitud para trámites bancarios |

3. Todos los campos son obligatorios y se validan al momento de capturar.
4. Pulsa **"Continuar al pago >"**.

![Solicitud de constancia — Paso 1](screenshots/estudiante-paso1.png)

### Paso 2 — Resumen y pago

1. Revisa el **resumen de la solicitud** (nombre, matrícula, carrera y cuatrimestre).
2. Revisa el **desglose de costos**: el costo de la constancia es **92.00 MXN**.
3. Captura los datos de tu tarjeta débito/crédito (número, nombre en la tarjeta, vigencia y CVV).
4. Pulsa **"Pagar"** para confirmar la solicitud.

> **Recuerda:** Puedes pulsar **"< Volver"** para corregir tus datos antes de pagar.

![Solicitud de constancia — Paso 2](screenshots/estudiante-paso2.png)

### Paso 3 — Confirmación

Al terminar el pago se muestra la confirmación con:

- Correo de destino.
- Tiempo de entrega estimado (24 horas hábiles).
- **Referencia** de la solicitud (ej. `REF-123456`).
- Detalle del registro: estudiante, matrícula, carrera, cuatrimestre y total pagado.

La constancia en PDF será enviada al correo registrado por la institución.

![Solicitud de constancia — Paso 3](screenshots/estudiante-paso3.png)

---

## 3. Módulo administrativo

El personal autorizado administra las solicitudes desde el panel administrativo.

### 3.1 Iniciar sesión

1. Abre `http://localhost:3000/dashboard`.
2. Ingresa el usuario y la contraseña proporcionados por la institución.
3. Pulsa **"→ Ingresar"**.

![Panel administrativo — Iniciar sesión](screenshots/admin-login.png)

> **Credenciales por defecto (entorno de desarrollo):**
> - **Usuario:** `admin`
> - **Contraseña:** `admin123`
>
> **Importante:** cambia estas credenciales antes de usar el sistema en producción.

### 3.2 Consultar solicitudes

Una vez dentro, el panel muestra el **historial de constancias** con las columnas:

- Referencia
- Estudiante
- Matrícula
- Carrera
- Fecha
- Acciones

**Buscar:** escribe en el cuadro de búsqueda el nombre, apellido, matrícula o referencia y pulsa **"Buscar"**. La búsqueda es parcial e insensible a mayúsculas/minúsculas.

![Panel administrativo — Historial de constancias](screenshots/admin-dashboard.png)

### 3.3 Ver detalle de una solicitud

1. Pulsa el **icono de ojo** en la fila de la solicitud.
2. Se muestra una ventana con todos los datos: referencia, estudiante, correo, matrícula, carrera, cuatrimestre, motivo, total pagado y fecha.
3. Desde ahí puedes pulsar **"Descargar PDF"** o **"Cerrar"**.

![Panel administrativo — Detalle de solicitud](screenshots/admin-detalle.png)

### 3.4 Descargar constancia en PDF

Cada constancia se puede descargar en **formato estudiantil** de dos formas:

1. Pulsando el **icono de descarga** directamente en la fila de la solicitud, o
2. Abriendo el detalle y pulsando **"Descargar PDF"**.

El PDF contiene:

- Logotipo de la UTMA.
- Nombre de la universidad.
- Título **"Constancia de Estudio"**.
- Referencia de la solicitud.
- **Nombre completo del estudiante** y su matrícula.
- **Carrera** que cursa.
- **Cuatrimestre** en el que se encuentra.
- **Fecha de solicitud** del documento.
- Apartado de firma de Servicios Escolares.

El archivo se descarga como `constancia-REF-XXXXXX.pdf`.

> **Ver ejemplo:** [Descargar constancia en PDF de muestra](screenshots/constancia-ejemplo.pdf)

### 3.5 Cerrar sesión

Pulsa el botón **"Salir"** en la esquina superior derecha del panel.

---

## 4. Preguntas frecuentes

**¿Qué validez tiene la constancia?**
La constancia debe contar con firma y sello oficial de la institución para ser válida ante terceros.

**¿En cuánto tiempo recibo mi constancia?**
El envío se realiza dentro de las 24 horas hábiles posteriores al pago.

**¿Puedo corregir mis datos después de pagar?**
Contacta a Servicios Escolares para corregir datos una vez realizada la solicitud.

**¿Qué hago si no llega la constancia a mi correo?**
Verifica que la dirección escrita sea correcta y consulta la bandeja de no deseados (spam). Si el problema persiste, acude a Servicios Escolares con tu referencia de solicitud.

---

## 5. Soporte

Para dudas o incidencias, contacta a Servicios Escolares de la UTMA indicando tu **referencia** de solicitud (`REF-XXXXXX`).
