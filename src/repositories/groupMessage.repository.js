import GroupMessage from '../models/groupMessage.model.js';

class GroupMessageRepository {
    async create(emisor_id, group_id, contenido) {
        return await GroupMessage.create({
            fk_id_emisor: emisor_id,
            fk_id_grupo: group_id,
            contenido
        });
    }

    async getAllByGroupId(group_id) {
        return await GroupMessage.find({ fk_id_grupo: group_id })
            .populate('fk_id_emisor', 'nombre email')
            .sort({ fecha_creacion: 1 });
    }

    async deleteAllByGroupId(group_id) {
        return await GroupMessage.deleteMany({ fk_id_grupo: group_id });
    }

    async getById(messageId) {
        return await GroupMessage.findById(messageId);
    }

    async deleteById(messageId) {
        return await GroupMessage.findByIdAndDelete(messageId);
    }

}

const group_message_repository = new GroupMessageRepository();

export default group_message_repository;