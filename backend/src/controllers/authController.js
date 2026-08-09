import axios from 'axios';
import authService from '../../services/authService.js';
import { auth } from 'google-auth-library';

export const register = async (req, res) => {
  try {
    await authService.register(req.body);

    return res.status(201).json({
      success: true,
      message: 'User registeres successfully. Please check you email'
    });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res) => {
  try {
    const result = await authService.login(req.body);

    return res.status(200).json({
      success: true,
      message: 'Login successful',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};1

export const logout = async (req, res) => {
  try {
    res.clearCookie('token', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: process.env.NODE_ENV === 'production' ? 'none' : 'strict',
    });

    return res.status(200).json({ message: 'Logout Successfuly' });
  } catch (error) {
    return res.status(500).json({ message: 'logout failed' });
  }
};

export const googleLogin = async (req, res, next) => {
  try {
    const result = await authService.googleLogin(req.body);

    return res.status(200).json({
      success: true,
      message: 'Google login successful',
      data: result,
    });
  } catch (error) {
    next(error);
  }
};

export const sendResetOtp = async (req, res, next) => {
  try {
    await authService.OtpPassword(req.body);

    return res.status(200).json({
      success: true,
      message: 'OTP sent to your email',
    });
  } catch (error) {
    next(error);
  }
};

export const verifyOtp = async (req, res) => {
  try {
    await authService.verifyDataOtp(req.body);

    return res.status(200).json({
      success: true,
      message: 'OTP verified successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const resetPassword = async (req, res) => {
  try {
    await authService.verifyNewPassword(req.body);

    return res.json({
      success: true,
      message: 'Passowrd has been reset successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const verifyEmail = async (req, res) => {
  try {
    await authService.verifyEmail(req.query);

    return res.status(200).json({
      success: true,
      message: 'Email verified successfully. You can now login',
    });
  } catch (error) {
    next(error);
  }
};
