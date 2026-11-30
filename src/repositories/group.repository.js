import Group from '../models/group.model.js';

class GroupRepository {
    async create(nombre, descripcion) {
        const groupCreated = await Group.create({ nombre, descripcion });
        return groupCreated;
    }

    async getById(group_id) {
        return await Group.findById(group_id);
    }

    async updateById(group_id, update_data) {
        return await Group.findByIdAndUpdate(group_id, update_data, { new: true });
    }

    async deleteById(group_id) {
        return await Group.findByIdAndDelete(group_id);
    }
}

const group_repository = new GroupRepository();

export default group_repository;