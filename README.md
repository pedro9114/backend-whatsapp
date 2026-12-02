# WhatsApp Clone — Backend API

API RESTful desarrollada con **Node.js**, **Express** y **MongoDB (Mongoose)** para dar soporte a una aplicación de mensajería instantánea estilo WhatsApp Web. Implementa autenticación con JWT, verificación de cuenta por correo electrónico, gestión de contactos bidireccional, mensajería directa y salas grupales con roles.

## Despliegue en Producción

* **URL Base API:** `https://backend-whatsapp-gamma.vercel.app`

---

## Tecnologías y Arquitectura

El proyecto sigue una arquitectura en capas desacopladas (`routes` -> `controllers` -> `repositories` -> `models`) complementada con middlewares de seguridad y manejo centralizado de errores:

* **Runtime & Framework:** Node.js (ES Modules) + Express
* **Base de Datos:** MongoDB Atlas + Mongoose
* **Autenticación y Seguridad:** JSON Web Tokens (`jsonwebtoken`), encriptación de contraseñas (`bcrypt`) y políticas `CORS`
* **Envío de Correos:** Nodemailer (verificación de email al registrarse)

### Estructura de Carpetas

    backend-whatsapp/
    ├── src/
    │   ├── config/          # Variables de entorno, conexión a MongoDB y mailer
    │   ├── controllers/     # Lógica de manejo de request/response
    │   ├── middlewares/     # Autenticación JWT y manejo centralizado de errores
    │   ├── models/          # Esquemas y modelos de Mongoose
    │   ├── repositories/    # Consultas y persistencia en MongoDB
    │   ├── routes/          # Definición de enrutadores Express
    │   ├── utils/           # Utilidades de encriptación y errores personalizados
    │   └── main.js          # Punto de entrada de la aplicación
    ├── vercel.json          # Configuración de despliegue serverless en Vercel
    ├── thunder-collection_TP Final.json
    └── package.json

---

## Instalación y Ejecución Local

1. **Clonar el repositorio e instalar dependencias:**

       npm install

2. **Configurar variables de entorno:**
   Crea un archivo `.env` en la raíz con las siguientes claves:

       PORT=8080
       MONGO_DB_URI=tu_uri_de_mongodb
       MONGO_DB_NAME=whatsapp_db
       JWT_SECRET_KEY=tu_clave_secreta
       GMAIL_USER=tu_correo@gmail.com
       GMAIL_PASSWORD=tu_app_password
       URL_BACKEND=http://localhost:8080

3. **Iniciar el servidor:**

       npm run dev

---

## Documentación de Endpoints

Todas las rutas protegidas requieren el encabezado HTTP:
`Authorization: Bearer <token>`

### 1. Estado del Servidor
| Método | Ruta | Middleware | Descripción |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/status` | — | Verifica que el servidor esté activo y escuchando peticiones. |

### 2. Autenticación (`/api/auth`)
| Método | Ruta | Middleware | Descripción |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/auth/register` | — | Registra un nuevo usuario (`nombre`, `email`, `password`), hashea su contraseña con `bcrypt` y envía un correo de verificación. |
| `GET` | `/api/auth/verify-email/:verify_email_token` | — | Valida el token enviado por correo y activa la cuenta del usuario. |
| `POST` | `/api/auth/login` | — | Valida credenciales de usuario verificado y retorna un `auth_token` (JWT) junto con los datos del usuario. |

### 3. Contactos (`/api/contacts`)
| Método | Ruta | Middleware | Descripción |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/contacts` | `authMiddleware` | Agrega un contacto mediante su `email` creando automáticamente la relación recíproca entre ambos usuarios. |
| `GET` | `/api/contacts` | `authMiddleware` | Obtiene la lista de contactos agregados por el usuario autenticado. |
| `DELETE` | `/api/contacts/:contact_id` | `authMiddleware` | Elimina un contacto de la agenda del usuario autenticado. |

### 4. Mensajes Directos (`/api/messages`)
| Método | Ruta | Middleware | Descripción |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/messages/:receptor_id` | `authMiddleware` | Envía un mensaje directo (`contenido`) hacia el usuario indicado en `:receptor_id`. |
| `GET` | `/api/messages/:receptor_id` | `authMiddleware` | Obtiene el historial completo de mensajes directos entre el usuario autenticado y `:receptor_id`. |
| `DELETE` | `/api/messages/:message_id` | `authMiddleware` | Elimina un mensaje directo específico (solo permitido para el usuario emisor del mensaje). |

### 5. Grupos y Mensajería Grupal (`/api/groups`)
| Método | Ruta | Middleware | Descripción |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/groups` | `authMiddleware` | Crea un nuevo grupo (`nombre`, `descripcion`) y asigna automáticamente al creador con rol `owner`. |
| `GET` | `/api/groups` | `authMiddleware` | Lista todos los grupos a los que pertenece el usuario autenticado. |
| `GET` | `/api/groups/:group_id` | `authMiddleware` | Obtiene el detalle del grupo, sus miembros con roles y el historial de mensajes grupales. |
| `PUT` | `/api/groups/:group_id` | `authMiddleware` | Actualiza `nombre` y/o `descripcion` del grupo (requiere rol `owner` o `admin`). |
| `DELETE` | `/api/groups/:group_id` | `authMiddleware` | Elimina el grupo por completo junto con sus miembros y mensajes (requiere rol `owner`). |
| `POST` | `/api/groups/:group_id/members` | `authMiddleware` | Agrega un nuevo miembro al grupo mediante su `email` (requiere rol `owner` o `admin`). |
| `PUT` | `/api/groups/:group_id/members/:member_id` | `authMiddleware` | Actualiza el `rol` (`user`, `admin` u `owner`) de un miembro del grupo (requiere rol `owner` o `admin`). |
| `DELETE` | `/api/groups/:group_id/members/:member_id` | `authMiddleware` | Expulsa a un miembro del grupo (requiere rol `owner` o `admin`, no permite expulsar al `owner`). |
| `POST` | `/api/groups/:group_id/messages` | `authMiddleware` | Envía un mensaje (`contenido`) dentro del grupo indicado. |
| `DELETE` | `/api/groups/:group_id/messages/:message_id` | `authMiddleware` | Elimina un mensaje del grupo (permitido para el autor del mensaje o usuarios con rol `owner`/`admin`). |