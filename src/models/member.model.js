import mongoose from 'mongoose';
import { USER_COLLECTION_NAME } from './user.model.js';
import { GROUP_COLLECTION_NAME } from './group.model.js';

export const MEMBER_COLLECTION_NAME = 'Miembro';

const memberSchema = new mongoose.Schema({
    fk_id_usuario: {
        type: mongoose.Schema.Types.ObjectId,
        ref: USER_COLLECTION_NAME,
        required: true
    },
    fk_id_grupo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: GROUP_COLLECTION_NAME,
        required: true
    },
    rol: {
        type: String,
        enum: ['user', 'admin', 'owner'],
        default: 'user'
    },
    fecha_creacion: {
        type: Date,
        default: Date.now
    }
});

const Member = mongoose.model(MEMBER_COLLECTION_NAME, memberSchema);

export default Member;