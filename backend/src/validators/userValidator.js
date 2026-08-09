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