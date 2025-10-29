import express from 'express';
import messageController from './controllers/messageController.js';
const router = express.Router({ mergeParams: true });

router.post('/messages', messageController.create);

export default router;
