const Message = require('../models/message.model');
const User = require('../models/user.model');
const cloudinary = require('../config/cloudinary');
const { getReceiverSocketId, io } = require('../socket/socket');

// Get users for sidebar
const getUsersForSidebar = async (req, res) => {
  try {
    const loggedInUserId = req.user._id;
    const filteredUsers = await User.find({ _id: { $ne: loggedInUserId } }).select('-password');

    res.status(200).json(filteredUsers);
  } catch (error) {
    console.log('Error in getUsersForSidebar controller:', error.message);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Get messages
const getMessages = async (req, res) => {
  try {
    const { id: userToChatId } = req.params;
    const myId = req.user._id;

    const messages = await Message.find({
      $or: [
        { senderId: myId, receiverId: userToChatId },
        { senderId: userToChatId, receiverId: myId }
      ]
    });

    res.status(200).json(messages);
  } catch (error) {
    console.log('Error in getMessages controller:', error.message);
    res.status(500).json({ message: 'Internal server error' });
  }
};

// Send message
const sendMessage = async (req, res) => {
  try {
    const { text, file } = req.body;
    const { id: receiverId } = req.params;
    const senderId = req.user._id;

    let fileUrl;
    if (file) {
      // Upload base64 file to cloudinary
      const uploadResponse = await cloudinary.uploader.upload(file);
      fileUrl = uploadResponse.secure_url;
    }
    const newMessage = new Message({
      senderId,
      receiverId,
      text,
      file: fileUrl
    });

    await newMessage.save();

    // Send message to receiver via socket.io
    const receiverSocketId = getReceiverSocketId(receiverId);
    if (receiverSocketId) {
      io.to(receiverSocketId).emit('newMessage', newMessage);
    }

    res.status(201).json(newMessage);
  } catch (error) {
    console.log('Error in sendMessage controller:', error.message);
    res.status(500).json({ message: 'Internal server error' });
  }
};

module.exports = {
  getUsersForSidebar,
  getMessages,
  sendMessage
};
