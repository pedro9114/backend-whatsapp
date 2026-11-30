import mongoose from 'mongoose';

export const USER_COLLECTION_NAME = 'Usuario';

const userSchema = new mongoose.Schema({
    nombre: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: true
    },
    activo: {
        type: Boolean,
        default: true
    },
    fecha_creacion: {
        type: Date,
        default: Date.now
    },
    email_verificado: {
        type: Boolean,
        default: false
    }
});

const User = mongoose.model(USER_COLLECTION_NAME, userSchema);

export default User;