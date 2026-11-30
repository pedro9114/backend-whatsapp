import jwt from 'jsonwebtoken';

function errorHandlerMiddleware(error, request, response, next) {
    // 1. Errores esperables del sistema (ServerError)
    if (error.status) {
        return response.status(error.status).send({
            ok: false,
            status: error.status,
            message: error.message
        });
    }

    // 2. Errores de validación o expiración de JWT (ej. link de verificación inválido o vencido)
    if (
        error instanceof jwt.JsonWebTokenError ||
        error instanceof jwt.TokenExpiredError ||
        error instanceof jwt.NotBeforeError
    ) {
        return response.status(401).send({
            ok: false,
            status: 401,
            message: 'El token es inválido o ha expirado'
        });
    }

    // 3. Errores inesperados del servidor
    console.error('[Middleware de Error]:', error);
    return response.status(500).send({
        ok: false,
        status: 500,
        message: 'Internal server error'
    });
}

export default errorHandlerMiddleware;