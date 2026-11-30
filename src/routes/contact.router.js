import express from 'express';
import authMiddleware from '../middlewares/auth.middleware.js';
import { addContact, getMyContacts, removeContact } from '../controllers/contact.controller.js';

const contactRouter = express.Router();

contactRouter.use(authMiddleware);

contactRouter.post('/', addContact);
contactRouter.get('/', getMyContacts);
contactRouter.delete('/:contact_id', removeContact);

export default contactRouter;