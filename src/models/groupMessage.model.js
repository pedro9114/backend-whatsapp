import mongoose from 'mongoose';
import { USER_COLLECTION_NAME } from './user.model.js';
import { GROUP_COLLECTION_NAME } from './group.model.js';

export const GROUP_MESSAGE_COLLECTION_NAME = 'MensajeGrupo';

const groupMessageSchema = new mongoose.Schema({
    fk_id_emisor: {
        type: mongoose.Schema.Types.ObjectId,
        ref: USER_COLLECTION_NAME,
        required: true
    },
    fk_id_grupo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: GROUP_COLLECTION_NAME,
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

const GroupMessage = mongoose.model(GROUP_MESSAGE_COLLECTION_NAME, groupMessageSchema);

export default GroupMessage;