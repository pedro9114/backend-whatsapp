import contact_repository from '../repositories/contact.repository.js';
import user_repository from '../repositories/user.repository.js';
import ServerError from '../utils/error.util.js';

export async function addContact(request, response) {
    const userId = request.user.id;
    const { email } = request.body;

    if (!email) {
        throw new ServerError('El email del contacto es requerido', 400);
    }

    const contactUser = await user_repository.getByEmail(email);
    if (!contactUser) {
        throw new ServerError('No existe ningún usuario registrado con ese email', 404);
    }

    if (contactUser._id.toString() === userId) {
        throw new ServerError('No puedes agregarte a ti mismo como contacto', 400);
    }

    const existingRelation = await contact_repository.findRelation(userId, contactUser._id);
    if (existingRelation) {
        throw new ServerError('Este usuario ya está en tu lista de contactos', 409);
    }

    const newContact = await contact_repository.addContact(userId, contactUser._id);

    // Crear también la relación inversa si aún no existe para que ambos se vean en su lista
    const reverseRelation = await contact_repository.findRelation(contactUser._id, userId);
    if (!reverseRelation) {
        await contact_repository.addContact(contactUser._id, userId);
    }

    return response.status(201).json({
        ok: true,
        status: 201,
        message: 'Contacto agregado exitosamente',
        data: {
            contact: newContact,
            usuario: {
                id: contactUser._id,
                nombre: contactUser.nombre,
                email: contactUser.email
            }
        }
    });
}

export async function getMyContacts(request, response) {
    const userId = request.user.id;
    const contacts = await contact_repository.getContactsByUserId(userId);

    return response.status(200).json({
        ok: true,
        status: 200,
        message: 'Lista de contactos obtenida exitosamente',
        data: { contacts }
    });
}

export async function removeContact(request, response) {
    const userId = request.user.id;
    const { contact_id } = request.params;

    const deleted = await contact_repository.deleteContact(userId, contact_id);
    if (!deleted) {
        throw new ServerError('Contacto no encontrado en tu agenda', 404);
    }

    return response.status(200).json({
        ok: true,
        status: 200,
        message: 'Contacto eliminado exitosamente'
    });
}