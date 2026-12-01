import express from 'express';
import cors from 'cors';
import ENVIRONMENT from './config/environment.config.js';
import connectMongoDB from './config/mongo.config.js';
import errorHandlerMiddleware from './middlewares/error.middleware.js';
import contactRouter from './routes/contact.router.js';
import authRouter from './routes/auth.router.js';
import directMessageRouter from './routes/directMessage.router.js';
import groupRouter from './routes/group.router.js';

const app = express();
const PORT = ENVIRONMENT.PORT || 8080;


app.use(cors());
app.use(express.json());


app.get('/api/status', (request, response) => {
    response.status(200).json({
        ok: true,
        status: 200,
        message: 'API de WhatsApp escuchando correctamente'
    });
});


app.use(async (req, res, next) => {
    try {
        await connectMongoDB();
        next();
    } catch (error) {
        next(error);
    }
});


app.use('/api/auth', authRouter);
app.use('/api/messages', directMessageRouter);
app.use('/api/groups', groupRouter);
app.use('/api/contacts', contactRouter);

app.use(errorHandlerMiddleware);


if (!process.env.VERCEL) {
    app.listen(PORT, () => {
        console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
}

export default app;