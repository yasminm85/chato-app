import userModel from '../../model/User';

class userRepository {
  async findAllVerified() {
    return await userModel
      .find({ isVerified: true })
      .select('-password -email -verificationToken -__v -blockedUser');
  }

  async findById(id) {
    return await userModel
      .findById(id)
      .select('-password -email -verificationToken -__v -blockedUser');
  }

  async blockUser(userId, targetedId) {
    return await userModel.findByIdAndUpdate(
      userId,
      { $addToSet: { blockedUser: targetedId } },
      { new: true }
    );
  }

  async unblockUser(userId, targetedId) {
    return await userModel.findByIdAndUpdate(
      userId,
      { $pull: { blockedUser: targetedId } },
      { new: true }
    );
  }
}

export default new userRepository();
