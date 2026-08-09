import messageRepository from '../repositories/messageRepository.js';
import { validateHistoryParams } from '../validators/messageValidator.js';

class MessageService {
  async getChatHistory(params) {
    const { user1, user2 } = validateHistoryParams(params);

    const messages = await messageRepository.findChatHistory(user1, user2);
    return messages;
  }

  async deleteChatHistory(params) {
    const { user1, user2 } = validateHistoryParams(params);
    
    const messages = await messageRepository.deleteMessage(user1, user2);
    return true;
  }
}

export default new MessageService();