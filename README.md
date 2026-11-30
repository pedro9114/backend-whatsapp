# Backend - Clon de WhatsApp (API RESTful)

API RESTful desarrollada con **Node.js**, **Express** y **MongoDB (Mongoose)** para una aplicación de mensajería estilo WhatsApp. Implementa autenticación con **JWT**, encriptación de contraseñas con **bcrypt**, verificación de cuentas por correo electrónico mediante **Nodemailer**, gestión de grupos, agenda de contactos y mensajería directa 1 a 1.

---

## Tecnologías Utilizadas

* **Entorno de ejecución:** Node.js (ES Modules)
* **Framework Web:** Express.js
* **Base de datos y ODM:** MongoDB + Mongoose
* **Seguridad y Autenticación:** JSON Web Tokens (`jsonwebtoken`) y `bcrypt`
* **Envío de correos:** Nodemailer
* **Variables de entorno y CORS:** `dotenv` y `cors`

---

## Instalación y Ejecución Local

1. **Clonar el repositorio e instalar dependencias:**
   ```bash
   npm install