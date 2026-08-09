import userModel from '../../model/User';

class UserRepository {
  async findByEmail(email) {
    return userModel.findOne({ email });
  }

  async create(userData) {
    return userModel.create(userData);
  }

  async findVerifiedUsers() {
    return userModel
      .find({ isVerified: true })
      .select('-password -email -verificationToken -__v -blockedUser');
  }

  async update(userId, updateData) {
    return await userModel.findByIdAndUpdate(
      userId,
      { $set: updateData },
      { returnDocument: 'after' }
    );
  }
}

export default new UserRepository();
