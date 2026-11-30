import mongoose from 'mongoose';
import { USER_COLLECTION_NAME } from './user.model.js';

export const CONTACT_COLLECTION_NAME = 'Contacto';

const contactSchema = new mongoose.Schema({
    fk_id_usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: USER_COLLECTION_NAME,
        required: true
    },
    fk_id_contacto: {
        type: mongoose.Schema.Types.ObjectId,
        ref: USER_COLLECTION_NAME,
        required: true
    },
    fecha_creacion: {
        type: Date,
        default: Date.now
    }
});

contactSchema.index({ fk_id_usuario: 1, fk_id_contacto: 1 }, { unique: true });

const Contact = mongoose.model(CONTACT_COLLECTION_NAME, contactSchema);

export default Contact;