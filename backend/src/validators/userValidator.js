import { z } from 'zod';
import { BadRequestError } from '../errors/AppError.js';

export const userIdSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid user ID format'),
});

export const validateUserId = (params) => {
  const result = userIdSchema.safeParse(params);
  if (!result.success) {
    const errorMessage = result.error.errors.map((err) => err.message).join(', ');
    throw new BadRequestError(errorMessage);
  }
  return result.data;
};

export const updateProfileSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid user ID format'),
  username: z.string().min(3, 'Username must be at least 3 characters').optional(),
  age: z.number().positive('Age must be a positive number').optional(),
  gender: z.string().optional(),
  country: z.string().optional(),
});

export const validateUpdateProfile = (params, body) => {
  const result = updateProfileSchema.safeParse({ ...params, ...body });
  if (!result.success) {
    const errorMessage = result.error.errors.map((err) => err.message).join(', ');
    throw new BadRequestError(errorMessage);
  }
  return result.data;
};

export const blockUserSchema = z.object({
  targetedId: z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid targeted user ID format'),
});

export const validateBlockUser = (body) => {
  const result = blockUserSchema.safeParse(body);
  if (!result.success) {
    const errorMessage = result.error.errors.map((err) => err.message).join(', ');
    throw new BadRequestError(errorMessage);
  }
  return result.data;
};