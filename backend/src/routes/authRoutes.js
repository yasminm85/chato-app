import { Router } from 'express';
import { register, verifyEmail, login, googleLogin, sendResetOtp, verifyOtp, resetPassword } from '../controllers/authController.js';

const router = Router();

router.post('/register', register);
router.get('/verify-email', verifyEmail);
router.post('/login', login);
router.post('/google', googleLogin); 
router.post('/send-otp', sendResetOtp); 
router.post('/verify-otp', verifyOtp); 
router.post('/reset-password', resetPassword); 



export default router;