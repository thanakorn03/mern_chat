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
    if (!authUser || get().socket?.connected) return;

    const socket = io(BASE_URL, {
      query: {
        userId: authUser._id
      },
      withCredentials: true
    });

    socket.connect();

    socket.on('getOnlineUsers', (userIds) => {
      set({ onlineUsers: userIds });
    });

    socket.on('newMessage', (newMessage) => {
      const { selectedUser, addMessage } = useChatStore.getState();
      const isMessageSentFromSelectedUser = newMessage.senderId === selectedUser?._id;
      if (isMessageSentFromSelectedUser) {
        addMessage(newMessage);
      }
    });

    set({ socket });
  },

  disconnectSocket: () => {
    const { socket } = get();
    if (socket) {
      socket.disconnect();
      set({ socket: null, onlineUsers: [] });
    }
  },

  sendMessageSocket: (message) => {
    const { socket } = get();
    if (socket) {
      socket.emit('sendMessage', message);
    }
  }
}));
