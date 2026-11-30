import express from 'express';
import authMiddleware from '../middlewares/auth.middleware.js';
import { sendDirectMessage, getDirectMessages } from '../controllers/directMessage.controller.js';

const directMessageRouter = express.Router();

directMessageRouter.use(authMiddleware);

directMessageRouter.post('/:receptor_id', sendDirectMessage);
directMessageRouter.get('/:receptor_id', getDirectMessages);

export default directMessageRouter;