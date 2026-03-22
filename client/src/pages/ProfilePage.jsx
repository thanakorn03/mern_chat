import { useState, useRef, useEffect } from 'react';
import { useAuthStore } from '../store/useAuthStore';
import { useThemeStore } from '../store/useThemeStore';
import { Camera, User, Mail, Loader2 } from 'lucide-react';
import Navbar from '../components/Navbar';

const ProfilePage = () => {
  const { authUser, isUpdatingProfile, updateProfile } = useAuthStore();
  const { primaryColor, bgColor, cardColor } = useThemeStore();
  const [selectedImg, setSelectedImg] = useState(null);
  const [fullName, setFullName] = useState(authUser?.fullName || '');
  const fileInputRef = useRef(null);

  // Update local state when authUser changes
  useEffect(() => {
    if (authUser?.fullName) {
      setFullName(authUser.fullName);
    }
  }, [authUser?.fullName]);

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const base64Image = reader.result;
      setSelectedImg(base64Image);
      await updateProfile({ profilePic: base64Image });
    };
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toISOString().split('T')[0];
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: bgColor }}>
      <Navbar />

      <div className="flex-1 flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-2xl border border-[#2a3441] p-8" style={{ backgroundColor: cardColor }}>
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-semibold text-white mb-1">Profile</h1>
            <p className="text-gray-400 text-sm">Your profile information</p>
          </div>

          {/* Avatar Upload */}
          <div className="flex flex-col items-center mb-8">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-[#2a3441] border-2 border-[#3a4451] flex items-center justify-center overflow-hidden">
                {selectedImg || authUser?.profilePic ? (
                  <img
                    src={selectedImg || authUser.profilePic}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <User className="w-12 h-12 text-gray-400" />
                )}
              </div>
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isUpdatingProfile}
                className="absolute bottom-0 right-0 w-8 h-8 hover:opacity-90 rounded-full flex items-center justify-center transition-colors disabled:opacity-50"
                style={{ backgroundColor: primaryColor }}
              >
                {isUpdatingProfile ? (
                  <Loader2 className="w-4 h-4 text-white animate-spin" />
                ) : (
                  <Camera className="w-4 h-4 text-white" />
                )}
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleImageUpload}
              />
            </div>
            <p className="text-gray-400 text-xs mt-3">
              Click the camera icon to update your photo
            </p>
          </div>

          {/* Form Fields */}
          <div className="space-y-4">
            <div>
              <label className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                <User className="w-4 h-4" />
                Full Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-4 py-3 bg-[#0f1419] border border-[#2a3441] rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="flex items-center gap-2 text-gray-400 text-sm mb-2">
                <Mail className="w-4 h-4" />
                Email Address
              </label>
              <input
                type="email"
                value={authUser?.email || ''}
                disabled
                className="w-full px-4 py-3 bg-[#0f1419] border border-[#2a3441] rounded-lg text-white text-sm disabled:opacity-60"
              />
            </div>
          </div>

          {/* Save Button */}
          <div className="mt-8">
            <button
              onClick={async () => {
                if (fullName.trim() !== authUser?.fullName) {
                  await updateProfile({ fullName: fullName.trim() });
                }
              }}
              disabled={isUpdatingProfile || fullName.trim() === authUser?.fullName || fullName.trim().length < 6}
              className="w-full py-3 rounded-lg font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed hover:opacity-90"
              style={{ backgroundColor: primaryColor }}
            >
              {isUpdatingProfile ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving...
                </span>
              ) : (
                'Save Changes'
              )}
            </button>
          </div>

          {/* Account Info */}
          <div className="mt-8 pt-6 border-t border-[#2a3441]">
            <h3 className="text-white font-medium mb-4">Account Information</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Member Since</span>
                <span className="text-white">{formatDate(authUser?.createdAt)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">Account Status</span>
                <span className="text-green-400">Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
