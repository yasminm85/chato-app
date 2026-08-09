import messageService from '../services/messageService.js';

export const getHistoryMessage = async (req, res, next) => {
  try {
    const messages = await messageService.getChatHistory(req.params);

    return res.status(200).json({
      success: true,
      message: 'Chat history retrieved successfully',
      data: messages,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteMsgs = async (req, res) => {
  try {
    const messages = await messageService.deleteChatHistory(req.params);

    res
      .status(200)
      .json({ message: 'Successfully delete data message', result });
  } catch (error) {
    next(error);
  }
};
