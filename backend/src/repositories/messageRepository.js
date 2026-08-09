import messageModel from '../models/messageModel.js';

class MessageRepository {
  async findChatHistory(user1, user2) {
    return await messageModel
      .find({
        $or: [
          { senderId: user1, receiverId: user2 },
          { senderId: user2, receiverId: user1 },
          { senderId: 'ai-bot', receiverId: user1 },
        ],
      })
      .sort({ timestamp: 1 });
  }

  async deleteMessage(user1, user2) {
    return await messageModel.deleteMany({
      $or: [
        { senderId: user1, receiverId: user2 },
        { senderId: user2, receiverId: user1 },
        { senderId: 'ai-bot', receiverId: user1 },
      ],
    });
  }
}

export default new MessageRepository();