import userRepository from '../repositories/userRepository.js';
import passwordHasher from '../utils/passwordHasher.js';
import tokenGenerator from '../utils/tokenGenerator.js';
import { sendVerificationEmail } from '../utils/emailService.js';
import { ConfligError } from '../errors/AppError.js';
import { validateRegisterData } from '../validators/authValidator';

class AuthService {
  async register(userData) {
    const validatedData = validateRegisterData(userData);
    const { email, username, password, age, gender, country } = validatedData;

    const existingUser = await userRepository.findByEmail(email);
    if(existingUser) {
      throw new ConflictError('A user with this email already exists');
    }

    const hashedPassword = await passwordHasher.hash(password);
    const verificationToken = tokenGenerator.generateVerificationToken();

    const user = await userRepository.create({
      email,
      username,
      password: hashedPassword,
      age,
      gender,
      country,
      verificationToken,
    });

    sendVerificationEmail(email, verificationToken).catch((err) => {
      console.error(`[Email Error] Failed sending verification email to ${email}:`, err);
    });

    return user;
  }
}

export default new AuthService();