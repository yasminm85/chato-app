import { OAuth2Client } from 'google-auth-library';
import { UnauthorizedError } from '../errors/AppError.js';

const client = new OAuth2Client(process.env.GOOGLE_CLIENT_ID);

export const verifyGoogleToken = async (idToken) => {
  try {
    const ticket = await client.verifyIdToken({
      idToken,
      audience: process.env.GOOGLE_CLIENT_ID,
    });
    
    return ticket.getPayload(); 
  } catch (error) {
    throw new UnauthorizedError('Invalid or expired Google Token');
  }
};