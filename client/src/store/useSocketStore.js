import { create } from 'zustand';
import { io } from 'socket.io-client';
import { useAuthStore } from './useAuthStore';
import { useChatStore } from './useChatStore';

const BASE_URL = 'http://localhost:3000';

export const useSocketStore = create((set, get) => ({
  socket: null,
  onlineUsers: [],

  connectSocket: () => {
    const { authUser } = useAuthStore.getState();
    if (!authUser) return;

    const { socket: existingSocket } = get();
    // Don't create new socket if already connected
    if (existingSocket?.connected) {
      return;
    }

    const socket = io(BASE_URL, {
      withCredentials: true,
      query: {
        userId: authUser._id
      }
    });

    // Remove existing listeners to prevent duplicates
    socket.off('connect');
    socket.off('getOnlineUsers');
    socket.off('newMessage');
    socket.off('disconnect');

    socket.on('connect', () => {
      console.log('Socket connected:', socket.id);
    });

    socket.on('getOnlineUsers', (userIds) => {
      set({ onlineUsers: userIds });
    });

    socket.on('newMessage', (newMessage) => {
      const { selectedUser, addMessage, messages } = useChatStore.getState();
      const { authUser } = useAuthStore.getState();
      // Don't add if already exists (prevent duplicate)
      const isDuplicate = messages.some(msg => msg._id === newMessage._id || 
        (msg.text === newMessage.text && msg.file === newMessage.file && msg.senderId === newMessage.senderId));
      if (isDuplicate) return;
      // Only add if from selected user and not from myself
      const isMessageSentFromSelectedUser = newMessage.senderId === selectedUser?._id;
      const isFromMe = newMessage.senderId === authUser?._id;
      if (isMessageSentFromSelectedUser && !isFromMe) {
        addMessage(newMessage);
      }
    });

    socket.on('disconnect', () => {
      console.log('Socket disconnected');
    });

    set({ socket });
  },

  disconnectSocket: () => {
    const { socket } = get();
    if (socket) {
      socket.disconnect();
    }
    set({ socket: null, onlineUsers: [] });
  },

  sendMessageSocket: (message) => {
    const { socket } = get();
    if (socket) {
      socket.emit('sendMessage', message);
    }
  }
}));