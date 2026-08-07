import userModel from '../../model/User.js';

export const users = async (req, res) => {
  try {
    const getUser = await userModel
      .find({ isVerified: true })
      .select('-password -email -verificationToken -__v -blockedUser');
    res.status(200).json({ message: 'Get all user', getUser });
  } catch (error) {
    res.status(500).json({ message: 'Failed to get users' });
  }
};

export const getDataById = async (req, res) => {
  const { id } = req.params;

  try {
    const findUser = await userModel
      .findById(id)
      .select('-password -__v -email -verificationToken -__v -blockedUser');

    if (!findUser) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json({ user: findUser });
  } catch (error) {
    console.error('Failed to get Data By ID', error);
    res.status(500).json({ message: 'Error get data' });
  }
};

export const updateProfile = async (req, res) => {
  const { id } = req.params;

  const { username, age, gender, country } = req.body;

  try {
    const update = await userModel.findByIdAndUpdate(
      id,
      {
        username,
        age,
        gender,
        country,
      },
      { returnDocument: 'after' },
    );

    if (!update) {
      return res.status(404).json({ message: 'User tidak ditemukan!' });
    }
    res.status(200).json({ message: 'Update Successfully', user: update });
  } catch (error) {
    console.error('Error cant update', error);
    res.status(500).json({ message: 'Failed to update data' });
  }
};

export const blockUser = async (req, res) => {
  try {
    const myUserId = req.user.id || req.user._id;
    const { targetedId } = req.body;

    const myUser = await userModel.findById(myUserId).lean();
    if (!myUser) {
      return res
        .status(404)
        .json({ success: false, message: 'User tidak ditemukan' });
    }

    const isAlreadyBlocked = (myUser.blockedUser || [])
      .map((id) => id.toString())
      .includes(targetedId.toString());

    if (isAlreadyBlocked) {
      const updated = await userModel.findByIdAndUpdate(
        myUserId,
        { $pull: { blockedUser: targetedId } },
        { returnDocument: 'after' },
      );
      return res.status(200).json({
        success: true,
        message: 'User unblocked successfully',
        blockedUser: updated.blockedUser,
      });
    } else {
      const updated = await userModel.findByIdAndUpdate(
        myUserId,
        { $addToSet: { blockedUser: targetedId } },
        { returnDocument: 'after' },
      );
      return res.status(200).json({
        success: true,
        message: 'User blocked successfully',
        blockedUser: updated.blockedUser,
      });
    }
  } catch (error) {
    console.error('ERROR DI BACKEND CONTROLLER:', error);
    return res.status(500).json({
      success: false,
      error: 'Server error gagal memproses block/unblock',
    });
  }
};
