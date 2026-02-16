import { useEffect, useState } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { useChatStore } from '../store/useChatStore';
import { useSocketStore } from '../store/useSocketStore';
import { useThemeStore } from '../store/useThemeStore';
import { MessageSquare, Users, Send, Image as ImageIcon, X } from 'lucide-react';
import Navbar from '../components/Navbar';

const HomePage = () => {
  const { authUser, checkAuth } = useAuthStore();
  const { users, getUsers, messages, getMessages, sendMessage, selectedUser, setSelectedUser } = useChatStore();
  const { onlineUsers } = useSocketStore();
  const { primaryColor, bgColor, cardColor } = useThemeStore();
  const [text, setText] = useState('');
  const [imagePreview, setImagePreview] = useState(null);

  useEffect(() => {
    checkAuth();
    getUsers();
  }, []);

  const isUserOnline = (userId) => onlineUsers.includes(userId);
  const otherUsersOnline = onlineUsers.filter(id => id !== authUser?._id);
  const onlineCount = otherUsersOnline.length;

  useEffect(() => {
    if (selectedUser) {
      getMessages(selectedUser._id);
    }
  }, [selectedUser]);

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!text.trim() && !imagePreview) return;

    await sendMessage({
      text: text.trim(),
      image: imagePreview
    });

    setText('');
    setImagePreview(null);
  };

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      setImagePreview(reader.result);
    };
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: bgColor }}>
      <Navbar />

      {/* Main Content */}
      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar - Contacts */}
        <aside className="w-72 border-r border-[#2a3441] flex flex-col" style={{ backgroundColor: bgColor }}>
          {/* Sidebar Header */}
          <div className="p-4 pb-2">
            <div className="flex items-center gap-2 text-gray-300 mb-3">
              <Users className="w-4 h-4" />
              <span className="text-sm font-medium">Contacts</span>
            </div>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <span>Show online only</span>
              <span style={{ color: primaryColor }}>({onlineCount} online)</span>
            </div>
          </div>
          
          {/* Contacts List */}
          <div className="flex-1 overflow-y-auto px-2">
            {users.length === 0 ? (
              <div className="text-center text-gray-500 py-8 text-sm">
                No users found
              </div>
            ) : (
              users.map((user) => (
                <button
                  key={user._id}
                  onClick={() => setSelectedUser(user)}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg transition-colors ${
                    selectedUser?._id === user._id
                      ? 'bg-[#2a3441]'
                      : 'hover:bg-[#1a2332]'
                  }`}
                >
                  <div className="relative">
                    <div className="w-10 h-10 rounded-full bg-[#2a3441] flex items-center justify-center overflow-hidden">
                      {user.profilePic ? (
                        <img src={user.profilePic} alt={user.fullName} className="w-full h-full object-cover" />
                      ) : (
                        <span className="text-white text-sm font-medium">
                          {user.fullName.charAt(0).toUpperCase()}
                        </span>
                      )}
                    </div>
                    {isUserOnline(user._id) && (
                      <span className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-[#0f1419] rounded-full"></span>
                    )}
                  </div>
                  <div className="text-left">
                    <p className="text-white text-sm font-medium">{user.fullName}</p>
                    <p className={`text-xs ${isUserOnline(user._id) ? 'text-green-400' : 'text-gray-500'}`}>
                      {isUserOnline(user._id) ? 'Online' : 'Offline'}
                    </p>
                  </div>
                </button>
              ))
            )}
          </div>
        </aside>

        {/* Main Chat Area */}
        <main className="flex-1 flex flex-col" style={{ backgroundColor: cardColor }}>
          {selectedUser ? (
            <>
              {/* Chat Header */}
              <div className="border-b border-[#2a3441] px-4 py-3 flex items-center gap-3" style={{ backgroundColor: bgColor }}>
                <div className="w-10 h-10 rounded-full bg-[#2a3441] flex items-center justify-center overflow-hidden">
                  {selectedUser.profilePic ? (
                    <img src={selectedUser.profilePic} alt={selectedUser.fullName} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-white text-sm font-medium">
                      {selectedUser.fullName.charAt(0).toUpperCase()}
                    </span>
                  )}
                </div>
                <div>
                  <p className="text-white text-sm font-medium">{selectedUser.fullName}</p>
                  <p className={`text-xs ${isUserOnline(selectedUser._id) ? 'text-green-400' : 'text-gray-500'}`}>
                    {isUserOnline(selectedUser._id) ? 'Online' : 'Offline'}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedUser(null)}
                  className="ml-auto text-gray-400 hover:text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {messages.length === 0 ? (
                  <div className="text-center text-gray-500 py-8">
                    No messages yet. Start a conversation!
                  </div>
                ) : (
                  messages.map((msg) => (
                    <div
                      key={msg._id}
                      className={`flex ${
                        msg.senderId === authUser._id ? 'justify-end' : 'justify-start'
                      }`}
                    >
                      <div
                        className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                          msg.senderId === authUser._id
                            ? 'rounded-tr-none'
                            : 'bg-[#2a3441] rounded-tl-none'
                        }`}
                        style={msg.senderId === authUser._id ? { backgroundColor: primaryColor } : {}}
                      >
                        {msg.image && (
                          <img
                            src={msg.image}
                            alt="Message"
                            className="max-w-full rounded-lg mb-2"
                          />
                        )}
                        {msg.text && (
                          <p className={`text-sm ${
                            msg.senderId === authUser._id ? 'text-white' : 'text-gray-200'
                          }`}>
                            {msg.text}
                          </p>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Input Area */}
              <div className="border-t border-[#2a3441] p-4" style={{ backgroundColor: bgColor }}>
                {imagePreview && (
                  <div className="mb-3 relative inline-block">
                    <img
                      src={imagePreview}
                      alt="Preview"
                      className="h-20 rounded-lg"
                    />
                    <button
                      onClick={() => setImagePreview(null)}
                      className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center"
                    >
                      <X className="w-3 h-3 text-white" />
                    </button>
                  </div>
                )}
                <form onSubmit={handleSendMessage} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={text}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Type a message..."
                    className="flex-1 bg-[#1a2332] border border-[#2a3441] rounded-lg px-4 py-2 text-white text-sm placeholder-gray-500 focus:outline-none"
                    style={{ '--focus-border': primaryColor }}
                    onFocus={(e) => e.target.style.borderColor = primaryColor}
                    onBlur={(e) => e.target.style.borderColor = ''}
                  />
                  <input
                    type="file"
                    accept="image/*"
                    id="image-input"
                    className="hidden"
                    onChange={handleImageSelect}
                  />
                  <label
                    htmlFor="image-input"
                    className="w-10 h-10 bg-[#1a2332] hover:bg-[#2a3441] rounded-lg flex items-center justify-center cursor-pointer transition-colors"
                  >
                    <ImageIcon className="w-5 h-5 text-gray-400" />
                  </label>
                  <button
                    type="submit"
                    disabled={!text.trim() && !imagePreview}
                    className="w-10 h-10 hover:opacity-90 rounded-lg flex items-center justify-center transition-colors disabled:opacity-50"
                    style={{ backgroundColor: primaryColor }}
                  >
                    <Send className="w-5 h-5 text-white" />
                  </button>
                </form>
              </div>
            </>
          ) : (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center px-4">
                <div 
                  className="w-16 h-16 rounded-2xl flex items-center justify-center border border-[#2a3441] mx-auto mb-6 shadow-lg"
                  style={{ backgroundColor: cardColor, borderColor: primaryColor }}
                >
                  <MessageSquare className="w-8 h-8" style={{ color: primaryColor }} />
                </div>
                <h2 className="text-xl font-semibold text-white mb-2">Welcome to SE Chat!</h2>
                <p className="text-gray-400 text-sm max-w-xs mx-auto">Select a conversation from the sidebar to start chatting</p>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default HomePage;
