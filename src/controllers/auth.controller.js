import jwt from 'jsonwebtoken';
import ENVIRONMENT from '../config/environment.config.js';
import mailer_transporter from '../config/mailer.config.js';
import user_repository from '../repositories/user.repository.js';
import { comparePassword, hashPassword } from '../utils/bcrypt.util.js';
import ServerError from '../utils/error.util.js';

export async function register(request, response) {
    const { nombre, email, password } = request.body || {};

    if (!nombre || !email || !password) {
        throw new ServerError('Todos los campos (nombre, email, password) son requeridos', 400);
    }

    const existingUser = await user_repository.getByEmail(email);
    if (existingUser) {
        throw new ServerError('El email ya se encuentra registrado', 400);
    }

    const passwordHash = await hashPassword(password);
    await user_repository.create(nombre, email, passwordHash);

    const verifyEmailToken = jwt.sign(
        { email },
        ENVIRONMENT.JWT_SECRET_KEY,
        { expiresIn: '7d' }
    );

    await mailer_transporter.sendMail({
        to: email,
        from: ENVIRONMENT.GMAIL_USER,
        subject: 'Verifica tu cuenta - WhatsApp TP',
        html: `
            <body>
                <h1>Bienvenido a nuestra plataforma</h1>
                <p>Necesitamos verificar este correo electrónico:</p>
                <a href="${ENVIRONMENT.URL_BACKEND}/api/auth/verify-email/${verifyEmailToken}">
                    Click aquí para verificar tu cuenta
                </a>
            </body>
        `
    });

    return response.status(201).json({
        ok: true,
        status: 201,
        message: 'Usuario registrado. Revisa tu correo electrónico para verificar la cuenta'
    });
}

export async function verifyEmail(request, response) {
    const { verify_email_token } = request.params;

    const { email } = jwt.verify(verify_email_token, ENVIRONMENT.JWT_SECRET_KEY);
    const userFound = await user_repository.getByEmail(email);

    if (!userFound) {
        throw new ServerError('Usuario no encontrado', 404);
    }

    if (userFound.email_verificado) {
        throw new ServerError('Ya estás verificado', 400);
    }

    await user_repository.updateById(userFound._id, {
        email_verificado: true
    });

    return response.status(200).json({
        ok: true,
        status: 200,
        message: 'Usuario verificado exitosamente'
    });
}

export async function login(request, response) {
    const { email, password } = request.body || {};

    if (!email || !password || typeof email !== 'string' || typeof password !== 'string') {
        throw new ServerError('Email y password son requeridos', 400);
    }

    const userFound = await user_repository.getByEmail(email);
    if (!userFound) {
        throw new ServerError('Usuario no encontrado', 404);
    }

    if (!userFound.email_verificado) {
        throw new ServerError('Email no verificado', 400);
    }

    const isSamePassword = await comparePassword(password, userFound.password);
    if (!isSamePassword) {
        throw new ServerError('Contraseña incorrecta', 401);
    }

    const authToken = jwt.sign(
        {
            id: userFound._id,
            nombre: userFound.nombre,
            email: userFound.email
        },
        ENVIRONMENT.JWT_SECRET_KEY,
        { expiresIn: '24h' }
    );

    return response.status(200).json({
        ok: true,
        status: 200,
        message: 'Inicio de sesión exitoso',
        data: {
            auth_token: authToken,
            user: {
                id: userFound._id,
                nombre: userFound.nombre,
                email: userFound.email
            }
        }
    });
}