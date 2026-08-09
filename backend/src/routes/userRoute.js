import { Router } from 'express';
import { getUsers, getUserById, updateProfile, blockUser } from '../controllers/userController.js';

const router = Router();

router.get('/', getUsers);
router.get('/:id', getUserById);
router.put('/:id', updateProfile);
router.post('/block', blockUser);

export default router;