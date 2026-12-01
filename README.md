# Backend - Clon de WhatsApp (API RESTful)

API RESTful desarrollada con **Node.js**, **Express** y **MongoDB (Mongoose)** para el Trabajo Práctico Final Integrador. Implementa arquitectura en capas (Rutas, Controladores, Servicios/Repositorios, Middlewares y Modelos), autenticación mediante **JWT**, verificación de cuenta por correo electrónico con **Nodemailer** y despliegue en producción sobre **Vercel**.

- **URL de Producción (API):** `https://backend-whatsapp-gamma.vercel.app`
- **Colección de pruebas:** Incluida en el repositorio bajo el archivo `thunder-collection_TP Final.json`.

---

## Tecnologías Utilizadas

- **Entorno y Framework:** Node.js, Express.js
- **Base de Datos:** MongoDB Atlas & Mongoose
- **Seguridad y Autenticación:** JSON Web Tokens (JWT), Bcrypt, CORS
- **Envío de Correos:** Nodemailer (SMTP Gmail)
- **Despliegue:** Vercel Serverless Functions

---

## Variables de Entorno Requeridas (`.env`)

- `PORT`: Puerto local del servidor (ej. `8080`)
- `MONGO_DB_URI`: URI de conexión al clúster de MongoDB Atlas
- `MONGO_DB_NAME`: Nombre de la base de datos en MongoDB
- `JWT_SECRET_KEY`: Clave secreta para firmar y verificar tokens JWT
- `GMAIL_USER`: Dirección de correo Gmail para el envío de mails
- `GMAIL_PASSWORD`: Contraseña de aplicación (App Password) de 16 caracteres
- `URL_BACKEND`: URL base del servidor (`https://backend-whatsapp-gamma.vercel.app`)

---

## Documentación de Endpoints

> **Autenticación:** Los endpoints marcados con **Requiere Auth: SI** necesitan enviar el token JWT en el header:
> `Authorization: Bearer <token>`

### 1. Estado del Servidor
- **`GET /api/status`** (Requiere Auth: **NO**) — Verifica que el servidor esté activo y escuchando peticiones (`200 OK`).

### 2. Autenticación (`/api/auth`)
- **`POST /api/auth/register`** (Requiere Auth: **NO**) — Registra un nuevo usuario, encripta su contraseña y envía un correo con token de verificación.
  - *Body (JSON):* `{ "nombre": "...", "email": "...", "password": "..." }`
- **`POST /api/auth/login`** (Requiere Auth: **NO**) — Valida las credenciales de un usuario verificado y devuelve su token de sesión (`auth_token`).
  - *Body (JSON):* `{ "email": "...", "password": "..." }`
- **`GET /api/auth/verify-email/:verify_email_token`** (Requiere Auth: **NO**) — Valida el token enviado por correo electrónico y activa la cuenta del usuario.
  - *Param:* `verify_email_token`

### 3. Contactos (`/api/contacts`)
- **`POST /api/contacts`** (Requiere Auth: **SI**) — Agrega un nuevo contacto a la agenda del usuario autenticado.
  - *Body (JSON):* `{ "email": "..." }`
- **`GET /api/contacts`** (Requiere Auth: **SI**) — Obtiene la lista de contactos agregados por el usuario autenticado.
- **`DELETE /api/contacts/:contact_id`** (Requiere Auth: **SI**) — Elimina un contacto específico de la lista del usuario.
  - *Param:* `contact_id`

### 4. Mensajes Directos (`/api/messages`)
- **`POST /api/messages/:receptor_id`** (Requiere Auth: **SI**) — Envía un nuevo mensaje directo a otro usuario.
  - *Param:* `receptor_id` | *Body (JSON):* `{ "content": "..." }`
- **`GET /api/messages/:receptor_id`** (Requiere Auth: **SI**) — Obtiene el historial de mensajes directos con otro usuario.
  - *Param:* `receptor_id`

### 5. Grupos (`/api/groups`)
- **`POST /api/groups`** (Requiere Auth: **SI**) — Crea un nuevo grupo y asigna al creador como administrador.
  - *Body (JSON):* `{ "name": "...", "description": "..." }`
- **`GET /api/groups`** (Requiere Auth: **SI**) — Lista todos los grupos a los que pertenece el usuario autenticado.
- **`GET /api/groups/:group_id`** (Requiere Auth: **SI**) — Obtiene el detalle, miembros y mensajes de un grupo específico.
  - *Param:* `group_id`
- **`PUT /api/groups/:group_id`** (Requiere Auth: **SI**) — Actualiza el nombre o descripción de un grupo existente.
  - *Param:* `group_id` | *Body (JSON):* `{ "name": "...", "description": "..." }`
- **`DELETE /api/groups/:group_id`** (Requiere Auth: **SI**) — Elimina un grupo existente.
  - *Param:* `group_id`
- **`POST /api/groups/:group_id/members`** (Requiere Auth: **SI**) — Agrega un nuevo miembro a un grupo existente.
  - *Param:* `group_id` | *Body (JSON):* `{ "email": "..." }` (o ID del miembro)
- **`POST /api/groups/:group_id/messages`** (Requiere Auth: **SI**) — Envía un nuevo mensaje dentro de un grupo.
  - *Param:* `group_id` | *Body (JSON):* `{ "content": "..." }`