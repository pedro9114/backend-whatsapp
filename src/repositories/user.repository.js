import User from '../models/user.model.js';

class UserRepository {
    async create(nombre, email, password) {
        const userCreated = await User.create({
            nombre,
            email,
            password
        });
        return userCreated;
    }

    async get() {
        const result = await User.find({ activo: true });
        return result;
    }

    async getById(user_id) {
        const result = await User.findById(user_id);
        return result;
    }

    async getByEmail(email) {
        const result = await User.findOne({ email: email });
        return result;
    }

    async updateById(user_id, update_data) {
        return await User.findByIdAndUpdate(user_id, update_data, { new: true });
    }

    async softDeleteById(user_id) {
        return await User.findByIdAndUpdate(user_id, { activo: false }, { new: true });
    }
}

// Patrón Singleton: instanciamos una sola vez y exportamos la instancia
const user_repository = new UserRepository();

export default user_repository;