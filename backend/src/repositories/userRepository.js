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
}

export default new userRepository();
