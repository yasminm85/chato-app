import userRepository from '../repositories/userRepository.js';
import passwordHasher from '../utils/passwordHasher.js';
import tokenGenerator from '../utils/tokenGenerator.js';
import { sendVerificationEmail } from '../utils/emailService.js';
import { BadRequestError, ConfligError } from '../errors/AppError.js';
import { validateRegisterData } from '../validators/authValidator';
import { validateVerifyEmail } from '../validators/authValidator';
import { validateLoginData } from '../validators/authValidator';
import { validateSendOtp } from '../validators/authValidator';
import { validateOtp } from '../validators/authValidator';
import { validateResetPassword } from '../validators/authValidator';
import { UnauthorizedError, NotFoundError } from '../errors/AppError.js';
import { validateGoogleLoginData } from '../validators/authValidator.js';
import { verifyGoogleToken } from '../utils/googleAuth.js';

class AuthService {
  async register(userData) {
    const validatedData = validateRegisterData(userData);
    const { email, username, password, age, gender, country } = validatedData;

    const existingUser = await userRepository.findByEmail(email);
    if (existingUser) {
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
      console.error(
        `[Email Error] Failed sending verification email to ${email}:`,
        err,
      );
    });

    return user;
  }

  async verifyEmail(queryData) {
    const { token } = validateVerifyEmail(queryData);

    const user = await userRepository.findByVerificationToken(token);
    if (!user) {
      throw new BadRequestError('Invalid or expired verification token');
    }

    await userRepository.updateResetOtp(user.id, {
      isVerified: true,
      verificationToken: null,
    });

    return true;
  }

  async login(loginData) {
    const { email, password } = validateLoginData(loginData);

    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new UnauthorizedError('Invalid email or password');
    }

    const isPasswordValid = await passwordHasher.compare(
      password,
      user.password,
    );
    if (!isPasswordValid) {
      throw new UnauthorizedError('Invalid passowrd');
    }

    if (!user.isVerified) {
      throw new UnauthorizedError('Please verify your email before login');
    }

    const accessToken = tokenGenerator.generateAccessToken({
      userId: user.id,
      email: user.email,
    });

    return {
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
      },
      accessToken,
    };
  }

  async googleLogin(payload) {
    const { idToken } = validateGoogleLoginData(payload);

    const googleUser = await verifyGoogleToken(idToken);
    const { email, name, picture, sub: googleId } = googleUser;

    let user = await userRepository.findByEmail(email);

    if (!user) {
      user = await userRepository.create({
        email,
        username: name || email.split('@')[0],
        password: null,
        isVerified: true,
        googleId,
        avatar: picture,
      });

      const accessToken = tokenGenerator.generateAccessToken({
        userId: user.id,
        email: user.email,
      });

      return {
        user: {
          id: user.id,
          username: user.username,
          email: user.email,
          avatar: user.avatar,
        },
        accessToken,
      };
    }
  }

  async OtpPassword(otpData) {
    const { email } = validateSendOtp(otpData);

    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new NotFoundError('User not found');
    }

    const otp = String(Math.floor(100000 + Math.random() * 900000));

    user.resetOtp = otp;
    user.resetOtpExpireAt = Date.now() + 15 * 60 * 1000;

    await userRepository.update(user.id, {
      resetOtp: otp,
      resetOtpExpireAt,
    });

    await sendOtp(email, otp);

    return true;
  }

  async verifyDataOtp(otpData) {
    const { email, otp } = validateOtp(otpData);

    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new NotFoundError('User not found');
    }

    if (user.resetOtp === '' || user.resetOtp !== otp) {
      throw new BadRequestError('Invalid Otp');
    }

    if (user.resetOtpExpireAt < Date.now()) {
      throw new BadRequestError('OTP Expired');
    }

    return true;
  }

  async verifyNewPassword(passwordData) {
    const { email, otp, newPassword } = validateResetPassword(passwordData);

    const user = await userRepository.findByEmail(email);
    if (!user) {
      throw new NotFoundError('User not found');
    }

    if (user.resetOtp === '' || user.resetOtp !== otp) {
      throw new BadRequestError('Invalid Otp');
    }

    if (user.resetOtpExpireAt < Date.now()) {
      throw new BadRequestError('OTP Expired');
    }

    const hashedPassword = await passwordHasher.hash(newPassword, 10);

    await userRepository.update(user.id, {
      password: hashedPassword,
      resetOtp: '',
      resetOtpExpireAt: 0,
    });

    return true;
  }
}

export default new AuthService();
