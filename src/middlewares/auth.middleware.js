import jwt from 'jsonwebtoken';
import ENVIRONMENT from '../config/environment.config.js';
import ServerError from '../utils/error.util.js';

function authMiddleware(request, response, next) {
    try {
        const authHeader = request.headers.authorization;
        if (!authHeader) {
            throw new ServerError('No se proporcionó token de autorización', 401);
        }

        const token = authHeader.split(' ')[1];
        if (!token) {
            throw new ServerError('Formato de token inválido', 401);
        }

        const payload = jwt.verify(token, ENVIRONMENT.JWT_SECRET_KEY);
        request.user = payload;

        next();
    } catch (error) {
        if (error instanceof ServerError) {
            return next(error);
        }
        return next(new ServerError('Token inválido o expirado', 401));
    }
}

export default authMiddleware;