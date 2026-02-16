import { create } from 'zustand';

const themes = [
  { name: 'Light', colors: ['#2563eb', '#059669', '#d97706', '#dc2626'], bg: '#ffffff', card: '#f3f4f6', text: '#111827', textSecondary: '#4b5563' },
  { name: 'Dark', colors: ['#60a5fa', '#34d399', '#fbbf24', '#f87171'], bg: '#0f1419', card: '#1a2332', text: '#ffffff', textSecondary: '#9ca3af' },
  { name: 'Cupcake', colors: ['#db2777', '#06b6d4', '#f59e0b', '#8b5cf6'], bg: '#fff1f2', card: '#ffffff', text: '#881337', textSecondary: '#be123c' },
  { name: 'Bumblebee', colors: ['#fbbf24', '#f59e0b', '#1f2937', '#6b7280'], bg: '#1f2937', card: '#374151', text: '#ffffff', textSecondary: '#d1d5db' },
  { name: 'Emerald', colors: ['#10b981', '#059669', '#047857', '#065f46'], bg: '#064e3b', card: '#065f46', text: '#ffffff', textSecondary: '#6ee7b7' },
  { name: 'Corporate', colors: ['#2563eb', '#1d4ed8', '#1e40af', '#1e3a8a'], bg: '#1e3a8a', card: '#1e40af', text: '#ffffff', textSecondary: '#93c5fd' },
  { name: 'Synthwave', colors: ['#e879f9', '#22d3ee', '#fbbf24', '#f472b6'], bg: '#2d1b4e', card: '#4c1d95', text: '#ffffff', textSecondary: '#f0abfc' },
  { name: 'Retro', colors: ['#ea580c', '#ca8a04', '#16a34a', '#2563eb'], bg: '#fffbeb', card: '#fef3c7', text: '#451a03', textSecondary: '#78350f' },
  { name: 'Cyberpunk', colors: ['#fbbf24', '#f472b6', '#22d3ee', '#a78bfa'], bg: '#0a0514', card: '#1a0b2e', text: '#ffffff', textSecondary: '#f0abfc' },
  { name: 'Valentine', colors: ['#e11d48', '#be123c', '#9f1239', '#881337'], bg: '#fff1f2', card: '#ffe4e6', text: '#881337', textSecondary: '#be123c' },
  { name: 'Halloween', colors: ['#f97316', '#ea580c', '#c2410c', '#9a3412'], bg: '#1f2937', card: '#374151', text: '#ffffff', textSecondary: '#fdba74' },
  { name: 'Garden', colors: ['#22c55e', '#16a34a', '#15803d', '#166534'], bg: '#14532d', card: '#166534', text: '#ffffff', textSecondary: '#86efac' },
  { name: 'Forest', colors: ['#15803d', '#166534', '#14532d', '#052e16'], bg: '#052e16', card: '#064e3b', text: '#ffffff', textSecondary: '#86efac' },
  { name: 'Aqua', colors: ['#06b6d4', '#0891b2', '#0e7490', '#155e75'], bg: '#083344', card: '#0e7490', text: '#ffffff', textSecondary: '#67e8f9' },
  { name: 'Pastel', colors: ['#9333ea', '#7c3aed', '#db2777', '#ea580c'], bg: '#faf5ff', card: '#f3e8ff', text: '#581c87', textSecondary: '#7c3aed' },
  { name: 'Fantasy', colors: ['#c084fc', '#a855f7', '#7c3aed', '#6d28d9'], bg: '#2e1065', card: '#581c87', text: '#ffffff', textSecondary: '#e9d5ff' },
  { name: 'Wireframe', colors: ['#374151', '#4b5563', '#6b7280', '#9ca3af'], bg: '#f9fafb', card: '#f3f4f6', text: '#111827', textSecondary: '#4b5563' },
  { name: 'Black', colors: ['#3b82f6', '#10b981', '#f59e0b', '#ef4444'], bg: '#000000', card: '#111827', text: '#ffffff', textSecondary: '#9ca3af' },
  { name: 'Luxury', colors: ['#fbbf24', '#d97706', '#b45309', '#78350f'], bg: '#451a03', card: '#78350f', text: '#ffffff', textSecondary: '#fcd34d' },
  { name: 'Dracula', colors: ['#ff79c6', '#8be9fd', '#50fa7b', '#ffb86c'], bg: '#1a1a2e', card: '#16213e', text: '#f8f8f2', textSecondary: '#6272a4' },
  { name: 'CMYK', colors: ['#06b6d4', '#ec4899', '#fbbf24', '#1f2937'], bg: '#18181b', card: '#27272a', text: '#ffffff', textSecondary: '#a1a1aa' },
  { name: 'Autumn', colors: ['#ea580c', '#c2410c', '#9a3412', '#7c2d12'], bg: '#431407', card: '#7c2d12', text: '#ffffff', textSecondary: '#fdba74' },
  { name: 'Business', colors: ['#2563eb', '#1d4ed8', '#1e40af', '#1e3a8a'], bg: '#172554', card: '#1e3a8a', text: '#ffffff', textSecondary: '#93c5fd' },
  { name: 'Acid', colors: ['#a3e635', '#84cc16', '#65a30d', '#4d7c0f'], bg: '#1a2e05', card: '#365314', text: '#ffffff', textSecondary: '#bef264' },
  { name: 'Lemonade', colors: ['#ca8a04', '#a16207', '#854d0e', '#713f12'], bg: '#fefce8', card: '#fef9c3', text: '#422006', textSecondary: '#713f12' },
  { name: 'Night', colors: ['#6366f1', '#4f46e5', '#4338ca', '#3730a3'], bg: '#0f172a', card: '#1e1b4b', text: '#ffffff', textSecondary: '#a5b4fc' },
  { name: 'Coffee', colors: ['#a16207', '#92400e', '#78350f', '#451a03'], bg: '#292524', card: '#451a03', text: '#fafaf9', textSecondary: '#d6d3d1' },
  { name: 'Winter', colors: ['#3b82f6', '#2563eb', '#1d4ed8', '#1e40af'], bg: '#0c4a6e', card: '#075985', text: '#ffffff', textSecondary: '#93c5fd' },
  { name: 'Dim', colors: ['#9ca3af', '#6b7280', '#4b5563', '#374151'], bg: '#1f2937', card: '#374151', text: '#f9fafb', textSecondary: '#d1d5db' },
  { name: 'Nord', colors: ['#88c0d0', '#81a1c1', '#5e81ac', '#4c566a'], bg: '#2e3440', card: '#3b4252', text: '#eceff4', textSecondary: '#d8dee9' },
  { name: 'Sunset', colors: ['#f97316', '#ea580c', '#c2410c', '#9a3412'], bg: '#431407', card: '#9a3412', text: '#ffffff', textSecondary: '#fdba74' },
];

export const useThemeStore = create((set, get) => ({
  themes,
  selectedTheme: 'Dark',
  primaryColor: '#3b82f6',
  bgColor: '#0f1419',
  cardColor: '#1a2332',
  textColor: '#ffffff',
  textSecondary: '#9ca3af',
  
  setTheme: (themeName) => {
    const theme = themes.find(t => t.name === themeName);
    set({ 
      selectedTheme: themeName,
      primaryColor: theme?.colors[0] || '#3b82f6',
      bgColor: theme?.bg || '#0f1419',
      cardColor: theme?.card || '#1a2332',
      textColor: theme?.text || '#ffffff',
      textSecondary: theme?.textSecondary || '#9ca3af'
    });
    localStorage.setItem('chat-theme', themeName);
  },
  
  loadTheme: () => {
    const savedTheme = localStorage.getItem('chat-theme');
    if (savedTheme) {
      const theme = themes.find(t => t.name === savedTheme);
      set({ 
        selectedTheme: savedTheme,
        primaryColor: theme?.colors[0] || '#3b82f6',
        bgColor: theme?.bg || '#0f1419',
        cardColor: theme?.card || '#1a2332',
        textColor: theme?.text || '#ffffff',
        textSecondary: theme?.textSecondary || '#9ca3af'
      });
    }
  },
  
  getThemeColors: () => {
    const { selectedTheme, themes } = get();
    return themes.find(t => t.name === selectedTheme)?.colors || themes[1].colors;
  }
}));
