import mongoose from 'mongoose';

export const GROUP_COLLECTION_NAME = 'Grupo';

const groupSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true
    },
    descripcion: {
        type: String,
        default: ''
    },
    fecha_creacion: {
        type: Date,
        default: Date.now
    }
});

const Group = mongoose.model(GROUP_COLLECTION_NAME, groupSchema);

export default Group;