import { MessageSquare, Settings, User, LogOut } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { useThemeStore } from '../store/useThemeStore';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const { logout } = useAuthStore();
  const { primaryColor, bgColor } = useThemeStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="border-b border-[#2a3441] px-6 py-3" style={{ backgroundColor: bgColor }}>
      <div className="flex items-center justify-between">
        {/* Logo */}
        <button 
          onClick={() => navigate('/')}
          className="flex items-center gap-2 hover:opacity-80 transition-opacity"
        >
          <div 
            className="w-7 h-7 bg-[#1a2332] rounded-md flex items-center justify-center border border-[#2a3441]"
            style={{ borderColor: primaryColor }}
          >
            <MessageSquare className="w-4 h-4" style={{ color: primaryColor }} />
          </div>
          <span className="text-white text-sm font-medium">SE Chat</span>
        </button>
        
        {/* Nav Links */}
        <div className="flex items-center gap-6">
          <Link to="/settings" className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors text-sm">
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </Link>
          <Link to="/profile" className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors text-sm">
            <User className="w-4 h-4" />
            <span>Profile</span>
          </Link>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-1.5 text-gray-400 hover:text-white transition-colors text-sm"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
