import { useEffect } from 'react';
import Navbar from '../components/Navbar';
import { Check } from 'lucide-react';
import { useThemeStore } from '../store/useThemeStore';
import toast from 'react-hot-toast';

const SettingsPage = () => {
  const { themes, selectedTheme, setTheme, loadTheme, getThemeColors, bgColor, cardColor } = useThemeStore();

  useEffect(() => {
    loadTheme();
  }, []);

  const handleThemeSelect = (themeName) => {
    setTheme(themeName);
    toast.success(`Theme changed to ${themeName}`);
  };

  const themeColors = getThemeColors();
  const primaryColor = themeColors[0];

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: bgColor }}>
      <Navbar />

      <div className="flex-1 p-6 overflow-y-auto">
        <div className="max-w-6xl mx-auto">
          {/* Theme Section */}
          <div className="mb-8">
            <h2 className="text-white text-lg font-medium mb-2">Theme</h2>
            <p className="text-gray-400 text-sm mb-6">Choose a theme for your chat interface</p>

            <div className="grid grid-cols-4 sm:grid-cols-6 md:grid-cols-8 lg:grid-cols-10 gap-3">
              {themes.map((theme) => (
                <button
                  key={theme.name}
                  onClick={() => handleThemeSelect(theme.name)}
                  className={`relative p-2 rounded-lg border-2 transition-all ${
                    selectedTheme === theme.name
                      ? 'border-[#ff7a59] bg-[#1a2332]'
                      : 'border-transparent bg-[#1a2332] hover:border-gray-600'
                  }`}
                >
                  <div className="flex gap-0.5 mb-1">
                    {theme.colors.slice(0, 4).map((color, i) => (
                      <div
                        key={i}
                        className="w-4 h-6 rounded-sm"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  <span className="text-[10px] text-gray-400 block text-center">
                    {theme.name}
                  </span>
                  {selectedTheme === theme.name && (
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-[#ff7a59] rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Preview Section */}
          <div>
            <h2 className="text-white text-lg font-medium mb-4">Preview</h2>
            <div className="rounded-xl border border-[#2a3441] p-6 max-w-md" style={{ backgroundColor: cardColor }}>
              {/* Chat Preview */}
              <div className="space-y-4">
                {/* Received Message */}
                <div className="flex gap-3">
                  <div 
                    className="w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-medium"
                    style={{ backgroundColor: primaryColor }}
                  >
                    J
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-white text-sm font-medium">John Doe</span>
                      <span className="text-gray-500 text-xs">Online</span>
                    </div>
                    <div className="bg-[#2a3441] rounded-lg rounded-tl-none px-4 py-2 max-w-xs">
                      <p className="text-gray-200 text-sm">Hey! How's it going?</p>
                    </div>
                    <span className="text-gray-500 text-xs mt-1 block">12:00 PM</span>
                  </div>
                </div>

                {/* Sent Message */}
                <div className="flex justify-end">
                  <div className="text-right">
                    <div 
                      className="rounded-lg rounded-tr-none px-4 py-2 max-w-xs"
                      style={{ backgroundColor: primaryColor }}
                    >
                      <p className="text-white text-sm">I'm doing great! Just working on some new features.</p>
                    </div>
                    <span className="text-gray-500 text-xs mt-1 block">12:01 PM</span>
                  </div>
                </div>
              </div>

              {/* Input Preview */}
              <div className="mt-6 pt-4 border-t border-[#2a3441]">
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-[#0f1419] rounded-lg px-4 py-2 text-gray-500 text-sm">
                    This is a preview
                  </div>
                  <button 
                    className="w-9 h-9 rounded-lg flex items-center justify-center"
                    style={{ backgroundColor: primaryColor }}
                  >
                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SettingsPage;
