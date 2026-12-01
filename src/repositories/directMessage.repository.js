import DirectMessage from '../models/directMessage.model.js';

class DirectMessageRepository {
    async create(emisor_id, receptor_id, contenido) {
        const messageCreated = await DirectMessage.create({
            emisor: emisor_id,
            receptor: receptor_id,
            contenido
        });
        return messageCreated;
    }

    async getById(messageId) {
        return await DirectMessage.findById(messageId);
    }

    async deleteById(messageId) {
        return await DirectMessage.findByIdAndDelete(messageId);
    }

    async getConversation(user1_id, user2_id) {
        const messages = await DirectMessage.find({
            $or: [
                { emisor: user1_id, receptor: user2_id },
                { emisor: user2_id, receptor: user1_id }
            ]
        })
        .populate('emisor', 'nombre email')
        .populate('receptor', 'nombre email')
        .sort({ fecha_creacion: 1 });

        return messages;
    }
}

const direct_message_repository = new DirectMessageRepository();

export default direct_message_repository;