import express from 'express';
import authMiddleware from '../middlewares/auth.middleware.js';
import {
    addMemberToGroup,
    createGroup,
    deleteGroup,
    deleteGroupMessage,
    getGroupById,
    getUserGroups,
    removeGroupMember,
    sendGroupMessage,
    updateGroup,
    updateMemberRole
} from '../controllers/group.controller.js';

const groupRouter = express.Router();

groupRouter.use(authMiddleware);

groupRouter.post('/', createGroup);
groupRouter.get('/', getUserGroups);
groupRouter.get('/:group_id', getGroupById);
groupRouter.put('/:group_id', updateGroup);
groupRouter.delete('/:group_id', deleteGroup);
groupRouter.delete('/:group_id/messages/:message_id', deleteGroupMessage);

groupRouter.post('/:group_id/members', addMemberToGroup);
groupRouter.put('/:group_id/members/:member_id', updateMemberRole);
groupRouter.delete('/:group_id/members/:member_id', removeGroupMember);
groupRouter.post('/:group_id/messages', sendGroupMessage);

export default groupRouter;