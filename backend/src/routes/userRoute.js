import { Router } from 'express';
import { getUsers, getUserById } from '../controllers/userController';

const router = Router();

router.get('/get-users', getUsers);

export default router;