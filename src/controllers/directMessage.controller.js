import direct_message_repository from '../repositories/directMessage.repository.js';
import user_repository from '../repositories/user.repository.js';
import ServerError from '../utils/error.util.js';

export async function sendDirectMessage(request, response) {
    const emisor_id = request.user.id;
    const { receptor_id } = request.params;
    const { contenido } = request.body;

    if (!contenido || !contenido.trim()) {
        throw new ServerError('El contenido del mensaje es requerido', 400);
    }

    const receptor = await user_repository.getById(receptor_id);
    if (!receptor) {
        throw new ServerError('El usuario receptor no existe', 404);
    }

    const newMessage = await direct_message_repository.create(emisor_id, receptor_id, contenido);

    return response.status(201).json({
        ok: true,
        status: 201,
        message: 'Mensaje directo enviado',
        data: { message: newMessage }
    });
}

export async function getDirectMessages(request, response) {
    const user1_id = request.user.id;
    const { receptor_id } = request.params;

    const messages = await direct_message_repository.getConversation(user1_id, receptor_id);

    return response.status(200).json({
        ok: true,
        status: 200,
        message: 'Historial de mensajes obtenido',
        data: { messages }
    });
}