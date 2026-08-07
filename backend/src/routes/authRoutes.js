import { Router } from 'express';
import { register, verifyEmail, login, googleLogin } from '../controllers/authController.js';

const router = Router();

router.post('/register', register);
router.get('/verify-email', verifyEmail);
router.post('/login', login);
router.post('/google', googleLogin); 

export default router;