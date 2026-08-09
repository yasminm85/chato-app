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

  async profileUpdated(params, body) {
    const validatedData = validateUpdateProfile(params, body);
    const { id, username, age, gender, country } = validatedData;

    const updatePayload = {};
    if (username !== undefined) updatePayload.username = username;
    if (age !== undefined) updatePayload.age = age;
    if (gender !== undefined) updatePayload.gender = gender;
    if (country !== undefined) updatePayload.country = country;

    const updatedUser = await userRepository.update(id, updatePayload);
    if (!updatedUser) {
      throw new NotFoundError('User not found');
    }

    return updatedUser;
  }

  async toggleBlockUser(myUserId, body) {
    const { targetedId } = validateBlockUser(body);

    const myUser = await userRepository.findById(myUserId);
    if (!myUser) {
      throw new NotFoundError('User not found');
    }

    const isAlreadyBlocked = (myUser.blockedUser || [])
      .map((id) => id.toString())
      .includes(targetedId.toString());

    if (isAlreadyBlocked) {
      const updatedUser = await userRepository.unblockUser(myUserId, targetedId);
      return {
        message: 'User unblocked successfully',
        blockedUser: updatedUser.blockedUser,
      };
    } else {
      const updatedUser = await userRepository.blockUser(myUserId, targetedId);
      return {
        message: 'User blocked successfully',
        blockedUser: updatedUser.blockedUser,
      };
    }
  }
}

export default new UserService();
