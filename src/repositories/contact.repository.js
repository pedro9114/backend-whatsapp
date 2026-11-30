import Contact from '../models/contact.model.js';

class ContactRepository {
    async addContact(userId, contactId) {
        return await Contact.create({
            fk_id_usuario: userId,
            fk_id_contacto: contactId
        });
    }

    async getContactsByUserId(userId) {
        return await Contact.find({ fk_id_usuario: userId })
            .populate('fk_id_contacto', 'nombre email');
    }

    async findRelation(userId, contactId) {
        return await Contact.findOne({
            fk_id_usuario: userId,
            fk_id_contacto: contactId
        });
    }

    async deleteContact(userId, contactId) {
        return await Contact.findOneAndDelete({
            fk_id_usuario: userId,
            fk_id_contacto: contactId
        });
    }
}

const contact_repository = new ContactRepository();

export default contact_repository;