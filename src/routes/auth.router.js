import express from 'express';
import { login, register, verifyEmail } from '../controllers/auth.controller.js';

const authRouter = express.Router();

authRouter.post('/register', register);
authRouter.post('/login', login);
authRouter.get('/verify-email/:verify_email_token', verifyEmail);

export default authRouter;