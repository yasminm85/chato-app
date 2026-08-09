import { z } from 'zod';
import { BadRequestError } from '../errors/AppError.js';

export const historyMessageParamsSchema = z.object({
  user1: z.string().min(1, 'User1 ID is required'),
  user2: z.string().min(1, 'User2 ID is required'),
});

export const validateHistoryParams = (params) => {
  const result = historyMessageParamsSchema.safeParse(params);
  if (!result.success) {
    const errorMessage = result.error.errors.map((err) => err.message).join(', ');
    throw new BadRequestError(errorMessage);
  }
  return result.data;
};