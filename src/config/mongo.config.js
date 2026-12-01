import mongoose from "mongoose";
import ENVIRONMENT from "./environment.config.js";

async function connectMongoDB() {
  try {
    if (mongoose.connection.readyState === 1) return;
    await mongoose.connect(`${ENVIRONMENT.MONGO_DB_URI}/${ENVIRONMENT.MONGO_DB_NAME}`);
    console.log("Conexión a MongoDB exitosa!");
  } catch (error) {
    console.error("Error crítico al conectar a MongoDB:", error.message);
    throw error;
  }
}

export default connectMongoDB;