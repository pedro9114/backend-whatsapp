import mongoose from 'mongoose';
import { USER_COLLECTION_NAME } from './user.model.js';

export const DIRECT_MESSAGE_COLLECTION_NAME = 'MensajeDirecto';

const directMessageSchema = new mongoose.Schema({
    emisor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: USER_COLLECTION_NAME,
        required: true
    },
    receptor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: USER_COLLECTION_NAME,
        required: true
    },
    contenido: {
        type: String,
        required: true
    },
    fecha_creacion: {
        type: Date,
        default: Date.now
    }
});

const DirectMessage = mongoose.model(DIRECT_MESSAGE_COLLECTION_NAME, directMessageSchema);

export default DirectMessage;