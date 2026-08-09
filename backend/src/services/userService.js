import userRepository from '../repositories/userRepository.js';
import { validateUserId } from '../validators/userValidator.js';
import { NotFoundError } from '../errors/AppError.js';

class UserService {
  async getAllVerifiedUsers() {
    const users = await userRepository.findAllVerified();
    return users;
  }

  async getUserById(params) {
    const { id } = validateUserId(params);

    const user = await userRepository.findById(id);
    if (!user) {
      throw new NotFoundError('User not found');
    }

    return user;
  }

  async ProfileUpdated(params, userData) {
    
  }
}

export default new UserService();