import Member from '../models/member.model.js';

class MemberRepository {
    async create(user_id, group_id, rol = 'user') {
        return await Member.create({
            fk_id_usuario: user_id,
            fk_id_grupo: group_id,
            rol
        });
    }

    async getAllGroupsByUserId(user_id) {
        return await Member.find({ fk_id_usuario: user_id })
            .populate('fk_id_grupo', 'nombre descripcion fecha_creacion');
    }

    async getAllMembershipsByGroupId(group_id) {
        return await Member.find({ fk_id_grupo: group_id })
            .populate('fk_id_usuario', 'nombre email');
    }

    async getMembershipByUserAndGroup(user_id, group_id) {
        return await Member.findOne({
            fk_id_usuario: user_id,
            fk_id_grupo: group_id
        });
    }

    async deleteById(member_id) {
        return await Member.findByIdAndDelete(member_id);
    }

    async deleteAllByGroupId(group_id) {
        return await Member.deleteMany({ fk_id_grupo: group_id });
    }

    async getById(memberId) {
        return await Member.findById(memberId);
    }

    async updateRoleById(memberId, role) {
        return await Member.findByIdAndUpdate(memberId, { rol: role }, { new: true });
    }

    async deleteById(memberId) {
        return await Member.findByIdAndDelete(memberId);
    }

}

const member_repository = new MemberRepository();

export default member_repository;