import mongoose from 'mongoose';
import ENVIRONMENT from './environment.config.js';

async function connectMongoDB() {
    try {
        await mongoose.connect(`${ENVIRONMENT.MONGO_DB_URI}/${ENVIRONMENT.MONGO_DB_NAME}`);
        console.log('Conexión a MongoDB exitosa!');
    } catch (error) {
        console.error('Error crítico al conectar a MongoDB:', error.message);
        process.exit(1);
    }
}

export default connectMongoDB;