import { Users } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useSocketStore } from '../store/useSocketStore';
import { useThemeStore } from '../store/useThemeStore';

const Sidebar = ({ users, selectedUser, setSelectedUser }) => {
  const { authUser } = useAuthStore();
  const { onlineUsers } = useSocketStore();
  const { bgColor, primaryColor } = useThemeStore();

  const isUserOnline = (userId) => onlineUsers.includes(userId);
  const otherUsersOnline = onlineUsers.filter(id => id !== authUser?._id);
  const onlineCount = otherUsersOnline.length;

  return (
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
  );
};

export default Sidebar;
