
import { z } from 'zod';
import { BadRequestError } from '../errors/AppError';

const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*(),.?":{}|<>]).{8,}$/;

export const registerSchema = z.object({
    email: z.string({ required_error: 'Email is required'}).email('Invalid email format'),
    username: z.string({ required_error: 'Username is required'}).min(3, 'Username must be at least 3 characters'),
    password: z.string({ required_erro: 'Password is required'}).regex(passwordRegex, 'Password must contain at least 8 characters, including uppercase, lowercase, number, and special character '),
    age: z.number().positive().optional(),
    gender: z.string().optional(),
    country: z.string().optional(),
});

export const validateRegisterData = (data) => {
    const result = registerSchema.safeParse(data);

    if(!result.success) {
        const errorMessage = result.error.errors.map((err) => err.message).join(', ');
        throw new BadRequestError(errorMessage);
    }

    return result.data;
};

export const verifyEmailSchema = z.object({
    token: z.string({ required_error: 'Verification token is required'})
});

export const validateVerifyEmail = (data) => {
    const result = verifyEmailSchema.safeParse(data);
    if(!result.success) {
        const errorMessage = result.error.errors.map((err) => err.message).join(', ');
        throw new BadRequestError(errorMessage);
    }
    return result.data;
};

export const loginSchema = z.object({
    email: z.string({ required_error: 'Email is required'}).email('Invalid email format'),
    password: z.string({ required_error: 'Password is required'}).min(1, 'Passowrd is required'),
});

export const validateLoginData = (data) => {
    const result = loginSchema.safeParse(data);
    if(!result.success) {
        const errorMessage = result.error.errors.map((err) => err.message).join(', ');
        throw new BadRequestError(errorMessage);
    }

    return result.data;
};

export const googleLoginSchema = z.object({
    idToken: z.string({ required_error: 'Google ID Token is required'}).min(1, 'ID Token cannot be empty'),
});

export const validateGoogleLoginData = (data) => {
    const result = googleLoginSchema.safeParse(data);
    if(!result.success) {
        const errorMessage = result.error.errors.map((err) => err.message).join(', ');
        throw new BadRequestError(errorMessage);
    }

    return result.data;
};

export const sendOtpSchema = z.object({
    email: z.string({ required_error: 'Email is required'}).email('Invalid email format'),
});

export const validateSendOtp = (data) => {
    const result = sendOtpSchema.safeParse(data);
    if(!result.success) {
        const errorMessage = result.error.errors.map((err) => err.message).join(', ');
        throw new BadRequestError(errorMessage);
    }
    return result.data;
};

export const verifyOtpSchema = z.object({
    email: z.string({ required_error: 'Email is required'}).email('Please input email'),
    otp: z.string({ required_error: 'Otp is required'}).length(8, 'OTP must be 8 digits'),
});

export const validateOtp = (data) => {
    const result = verifyOtpSchema.safeParse(data);
    if(!result.success) {
        const errorMessage = result.error.errors.map((err) => err.message).join(', ');
        throw new BadRequestError(errorMessage);
    }
    return result.data;
};

export const resetPasswordSchema = z.object({
    email: z.string({ required_error: 'Email is required'}).email('Please input email'),
    otp: z.string({ required_error: 'Otp is required' }).length(6, 'OTP must be 6 digits'),
    newPassword: z.string({ required_error: 'New Password is required'}).regex(passwordRegex, 'Password must contain at least 8 characters, including uppercase, lowercase, number, and special character '),
});

export const validateResetPassword = (password) => {
    const result = resetPasswordSchema.safeParse(password);
    if(!result.success) {
        const errorMessage = result.error.errors.map((err) => err.message).join(', ');
        throw new BadRequestError(errorMessage);
    }
    return result.data;
}