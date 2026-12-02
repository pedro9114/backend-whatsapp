import group_repository from '../repositories/group.repository.js';
import member_repository from '../repositories/member.repository.js';
import group_message_repository from '../repositories/groupMessage.repository.js';
import user_repository from '../repositories/user.repository.js';
import ServerError from '../utils/error.util.js';


export async function createGroup(request, response) {
    const user_id = request.user.id;
    const { nombre, descripcion } = request.body;

    if (!nombre || nombre.trim() === '') {
        throw new ServerError('El nombre del grupo es requerido', 400);
    }

    const groupCreated = await group_repository.create(nombre, descripcion || '');
    await member_repository.create(user_id, groupCreated._id, 'owner');

    return response.status(201).json({
        ok: true,
        status: 201,
        message: 'Grupo creado exitosamente',
        data: { group: groupCreated }
    });
}


export async function getUserGroups(request, response) {
    const user_id = request.user.id;
    const memberships = await member_repository.getAllGroupsByUserId(user_id);

    const groups = memberships.map((m) => ({
        member_id: m._id,
        rol: m.rol,
        group: m.fk_id_grupo
    }));

    return response.status(200).json({
        ok: true,
        status: 200,
        message: 'Grupos obtenidos exitosamente',
        data: { groups }
    });
}


export async function getGroupById(request, response) {
    const user_id = request.user.id;
    const { group_id } = request.params;

    const membership = await member_repository.getMembershipByUserAndGroup(user_id, group_id);
    if (!membership) {
        throw new ServerError('No perteneces a este grupo', 403);
    }

    const group = await group_repository.getById(group_id);
    if (!group) {
        throw new ServerError('Grupo no encontrado', 404);
    }

    const members = await member_repository.getAllMembershipsByGroupId(group_id);
    const messages = await group_message_repository.getAllByGroupId(group_id);

    return response.status(200).json({
        ok: true,
        status: 200,
        data: {
            group,
            my_role: membership.rol,
            members,
            messages
        }
    });
}


export async function updateGroup(request, response) {
    const user_id = request.user.id;
    const { group_id } = request.params;
    const { nombre, descripcion } = request.body;

    const membership = await member_repository.getMembershipByUserAndGroup(user_id, group_id);
    if (!membership || (membership.rol !== 'owner' && membership.rol !== 'admin')) {
        throw new ServerError('No tienes permisos para editar este grupo', 403);
    }

    const updatedGroup = await group_repository.updateById(group_id, { nombre, descripcion });
    if (!updatedGroup) {
        throw new ServerError('Grupo no encontrado', 404);
    }

    return response.status(200).json({
        ok: true,
        status: 200,
        message: 'Grupo actualizado exitosamente',
        data: { group: updatedGroup }
    });
}


export async function deleteGroup(request, response) {
    const user_id = request.user.id;
    const { group_id } = request.params;

    const membership = await member_repository.getMembershipByUserAndGroup(user_id, group_id);
    if (!membership || membership.rol !== 'owner') {
        throw new ServerError('Solo el creador (owner) puede eliminar el grupo', 403);
    }

    await member_repository.deleteAllByGroupId(group_id);
    await group_message_repository.deleteAllByGroupId(group_id);
    await group_repository.deleteById(group_id);

    return response.status(200).json({
        ok: true,
        status: 200,
        message: 'Grupo eliminado exitosamente'
    });
}


export async function addMemberToGroup(request, response) {
    const user_id = request.user.id;
    const { group_id } = request.params;
    const { email, rol } = request.body;

    const membership = await member_repository.getMembershipByUserAndGroup(user_id, group_id);
    if (!membership || (membership.rol !== 'owner' && membership.rol !== 'admin')) {
        throw new ServerError('No tienes permisos para agregar miembros', 403);
    }

    const userToAdd = await user_repository.getByEmail(email);
    if (!userToAdd) {
        throw new ServerError('No existe un usuario con ese email', 404);
    }

    const alreadyMember = await member_repository.getMembershipByUserAndGroup(userToAdd._id, group_id);
    if (alreadyMember) {
        throw new ServerError('El usuario ya es miembro de este grupo', 409);
    }

    const assignedRole = membership.rol === 'owner' && rol === 'admin' ? 'admin' : 'user';
    const newMember = await member_repository.create(userToAdd._id, group_id, assignedRole);

    return response.status(201).json({
        ok: true,
        status: 201,
        message: 'Miembro agregado al grupo',
        data: { member: newMember }
    });
}


export async function sendGroupMessage(request, response) {
    const user_id = request.user.id;
    const { group_id } = request.params;
    const { contenido } = request.body;

    if (!contenido || contenido.trim() === '') {
        throw new ServerError('El mensaje no puede estar vacío', 400);
    }

    const membership = await member_repository.getMembershipByUserAndGroup(user_id, group_id);
    if (!membership) {
        throw new ServerError('Debes ser miembro del grupo para enviar mensajes', 403);
    }

    const messageCreated = await group_message_repository.create(user_id, group_id, contenido);

    return response.status(201).json({
        ok: true,
        status: 201,
        message: 'Mensaje enviado al grupo',
        data: { message: messageCreated }
    });
}

export async function deleteGroupMessage(request, response) {
    const user_id = request.user.id;
    const { group_id, message_id } = request.params;

    const message = await group_message_repository.getById(message_id);
    if (!message || message.fk_id_grupo.toString() !== group_id) {
        throw new ServerError('Mensaje no encontrado en este grupo', 404);
    }

    const membership = await member_repository.getMembershipByUserAndGroup(user_id, group_id);
    const isAuthor = message.fk_id_emisor.toString() === user_id;
    const isAdminOrOwner = membership && (membership.rol === 'owner' || membership.rol === 'admin');

    if (!isAuthor && !isAdminOrOwner) {
        throw new ServerError('No tienes permisos para eliminar este mensaje', 403);
    }

    await group_message_repository.deleteById(message_id);

    return response.status(200).json({
        ok: true,
        status: 200,
        message: 'Mensaje del grupo eliminado'
    });
}

export async function updateMemberRole(request, response) {
    const user_id = request.user.id;
    const { group_id, member_id } = request.params;
    const { rol } = request.body;

    if (!['user', 'admin', 'owner'].includes(rol)) {
        throw new ServerError('Rol inválido. Debe ser user, admin u owner', 400);
    }

    const myMembership = await member_repository.getMembershipByUserAndWorkspace(user_id, group_id)
        || await member_repository.getMembershipByUserAndGroup(user_id, group_id);

    if (!myMembership || !['owner', 'admin'].includes(myMembership.rol)) {
        throw new ServerError('No tienes permisos para cambiar roles en este grupo', 403);
    }

    if (rol === 'owner' && myMembership.rol !== 'owner') {
        throw new ServerError('Solo el owner actual puede asignar el rol owner', 403);
    }

    const targetMember = await member_repository.getById(member_id);
    if (!targetMember) {
        throw new ServerError('Miembro no encontrado', 404);
    }

    if (targetMember.rol === 'owner' && myMembership.rol !== 'owner') {
        throw new ServerError('No puedes modificar el rol del owner', 403);
    }

    const updated = await member_repository.updateRoleById(member_id, rol);

    return response.status(200).json({
        ok: true,
        status: 200,
        message: 'Rol actualizado correctamente',
        data: { member: updated }
    });
}

export async function removeGroupMember(request, response) {
    const user_id = request.user.id;
    const { group_id, member_id } = request.params;

    const myMembership = await member_repository.getMembershipByUserAndWorkspace(user_id, group_id)
        || await member_repository.getMembershipByUserAndGroup(user_id, group_id);

    if (!myMembership || !['owner', 'admin'].includes(myMembership.rol)) {
        throw new ServerError('No tienes permisos para eliminar miembros', 403);
    }

    const targetMember = await member_repository.getById(member_id);
    if (!targetMember) {
        throw new ServerError('Miembro no encontrado', 404);
    }

    if (targetMember.rol === 'owner') {
        throw new ServerError('No se puede expulsar al owner del grupo', 403);
    }

    await member_repository.deleteById(member_id);

    return response.status(200).json({
        ok: true,
        status: 200,
        message: 'Miembro eliminado del grupo'
    });
}   