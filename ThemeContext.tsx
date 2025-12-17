import React, { createContext, useContext, useState, useEffect } from 'react';
import { ThemeSettings, ThemeMode } from './types';

interface ThemeContextType {
  settings: ThemeSettings;
  updateSettings: (newSettings: Partial<ThemeSettings>) => void;
  resetSettings: () => void;
}

const defaultSettings: ThemeSettings = {
  fontFamily: 'Open Sans',
  heroImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
  themeMode: 'default',
};

// Define color palettes and export them for the Settings Panel
export const THEME_PRESETS: Record<ThemeMode, Record<string, string>> = {
  default: {
    '--color-navy-800': '#0a192f', // Classic Navy
    '--color-navy-900': '#020c1b',
    '--color-amber-400': '#fbbf24', // Classic Amber
    '--color-amber-500': '#f59e0b',
    '--color-amber-600': '#d97706',
  },
  ocean: {
    '--color-navy-800': '#075985', // Sky 800
    '--color-navy-900': '#0c4a6e', // Sky 900
    '--color-amber-400': '#22d3ee', // Cyan 400
    '--color-amber-500': '#06b6d4', // Cyan 500
    '--color-amber-600': '#0891b2', // Cyan 600
  },
  forest: {
    '--color-navy-800': '#064e3b', // Emerald 900
    '--color-navy-900': '#022c22', // Emerald 950
    '--color-amber-400': '#a3e635', // Lime 400
    '--color-amber-500': '#84cc16', // Lime 500
    '--color-amber-600': '#65a30d', // Lime 600
  },
  crimson: {
    '--color-navy-800': '#7f1d1d', // Red 900
    '--color-navy-900': '#450a0a', // Red 950
    '--color-amber-400': '#fbbf24', // Amber 400
    '--color-amber-500': '#f59e0b', // Amber 500
    '--color-amber-600': '#d97706', // Amber 600
  },
  midnight: {
    '--color-navy-800': '#1f2937', // Gray 800
    '--color-navy-900': '#111827', // Gray 900
    '--color-amber-400': '#818cf8', // Indigo 400
    '--color-amber-500': '#6366f1', // Indigo 500
    '--color-amber-600': '#4f46e5', // Indigo 600
  }
};

// Helper to lighten/darken hex color
const adjustColor = (color: string, amount: number) => {
    return '#' + color.replace(/^#/, '').replace(/../g, (color) => {
        const val = parseInt(color, 16) + amount;
        return ('0' + Math.min(255, Math.max(0, val)).toString(16)).substr(-2);
    });
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [settings, setSettings] = useState<ThemeSettings>(defaultSettings);

  // Load from local storage on mount
  useEffect(() => {
    const savedSettings = localStorage.getItem('melhek_theme_settings');
    if (savedSettings) {
      try {
        const parsed = JSON.parse(savedSettings);
        setSettings({ ...defaultSettings, ...parsed });
      } catch (e) {
        console.error('Failed to parse theme settings', e);
      }
    }
  }, []);

  // Apply Theme CSS Variables
  useEffect(() => {
    const root = document.documentElement;
    const baseTheme = THEME_PRESETS[settings.themeMode] || THEME_PRESETS.default;
    
    // Create a copy to modify if custom colors are present
    const finalTheme = { ...baseTheme };

    if (settings.customColors) {
      const { primary, secondary } = settings.customColors;
      
      // Override Primary (Navy)
      finalTheme['--color-navy-900'] = primary;
      // Generate lighter shade for 800 (simulated by adding brightness)
      finalTheme['--color-navy-800'] = adjustColor(primary, 20);

      // Override Secondary (Amber)
      finalTheme['--color-amber-500'] = secondary;
      // Generate lighter shade for 400
      finalTheme['--color-amber-400'] = adjustColor(secondary, 30);
      // Generate darker shade for 600
      finalTheme['--color-amber-600'] = adjustColor(secondary, -20);
    }

    Object.entries(finalTheme).forEach(([property, value]) => {
      root.style.setProperty(property, value as string);
    });
  }, [settings.themeMode, settings.customColors]);

  const updateSettings = (newSettings: Partial<ThemeSettings>) => {
    setSettings((prev) => {
      const updated = { ...prev, ...newSettings };
      
      // If themeMode is changing and customColors is NOT provided in the update, 
      // we should probably clear customColors to allow the preset to take effect,
      // UNLESS we want to keep custom colors across themes (which is confusing).
      // Let's decide: if themeMode changes, clear customColors.
      if (newSettings.themeMode && !newSettings.customColors) {
         delete updated.customColors;
      }

      try {
        localStorage.setItem('melhek_theme_settings', JSON.stringify(updated));
      } catch (e) {
        console.error('Failed to save settings to local storage', e);
      }
      return updated;
    });
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
    localStorage.removeItem('melhek_theme_settings');
  };

  return (
    <ThemeContext.Provider value={{ settings, updateSettings, resetSettings }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};