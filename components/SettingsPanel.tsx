import React, { useState, useRef } from 'react';
import { Settings, X, RotateCcw, Image, Type, Upload, Palette } from 'lucide-react';
import { useTheme, THEME_PRESETS } from '../ThemeContext';
import { ThemeMode } from '../types';

const SettingsPanel: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { settings, updateSettings, resetSettings } = useTheme();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 2 * 1024 * 1024) {
      alert("Image is too large. Please upload an image smaller than 2MB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      if (result) {
        updateSettings({ heroImage: result });
      }
    };
    reader.readAsDataURL(file);
  };

  const themes: { id: ThemeMode; name: string }[] = [
    { id: 'default', name: 'Melhek (Default)' },
    { id: 'ocean', name: 'Oceanic' },
    { id: 'forest', name: 'Forest' },
    { id: 'crimson', name: 'Crimson' },
    { id: 'midnight', name: 'Midnight' },
  ];

  // Determine current active colors for display in inputs
  const activePrimary = settings.customColors?.primary || THEME_PRESETS[settings.themeMode]['--color-navy-900'];
  const activeSecondary = settings.customColors?.secondary || THEME_PRESETS[settings.themeMode]['--color-amber-500'];

  const handleColorChange = (type: 'primary' | 'secondary', value: string) => {
      updateSettings({
          customColors: {
              primary: type === 'primary' ? value : activePrimary,
              secondary: type === 'secondary' ? value : activeSecondary,
          }
      });
  };

  return (
    <>
      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed right-0 top-1/2 transform -translate-y-1/2 z-50 bg-navy-900 text-white p-3 rounded-l-lg shadow-2xl transition-transform duration-300 ${
          isOpen ? 'translate-x-full' : 'translate-x-0'
        }`}
        title="Customize Site"
      >
        <Settings className="h-6 w-6 animate-spin-slow" />
      </button>

      {/* Panel */}
      <div
        className={`fixed right-0 top-0 h-full w-80 bg-white shadow-2xl z-[60] transform transition-transform duration-300 overflow-y-auto ${
          isOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="p-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-heading font-bold text-navy-900 flex items-center gap-2">
              <Settings className="h-5 w-5" />
              Site Settings
            </h2>
            <button
              onClick={() => setIsOpen(false)}
              className="text-slate-400 hover:text-red-500 transition-colors"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="space-y-8">
            {/* Theme Settings */}
            <div className="space-y-4">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <Palette className="h-4 w-4" />
                Color Theme
              </label>
              
              {/* Presets */}
              <div className="grid grid-cols-1 gap-2">
                {themes.map((theme) => {
                  const themeColors = THEME_PRESETS[theme.id];
                  const isActive = settings.themeMode === theme.id && !settings.customColors;
                  
                  return (
                    <button
                      key={theme.id}
                      onClick={() => updateSettings({ themeMode: theme.id, customColors: undefined })}
                      className={`flex items-center gap-3 p-2 rounded-lg border transition-all ${
                        isActive
                          ? 'border-amber-500 bg-amber-50 ring-1 ring-amber-500'
                          : 'border-slate-200 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex gap-1">
                        <div className="w-6 h-6 rounded-full shadow-sm" style={{ backgroundColor: themeColors['--color-navy-900'] }}></div>
                        <div className="w-6 h-6 rounded-full shadow-sm -ml-3 border-2 border-white" style={{ backgroundColor: themeColors['--color-amber-500'] }}></div>
                      </div>
                      <span className="text-sm font-medium text-slate-700">{theme.name}</span>
                      {isActive && <div className="ml-auto w-2 h-2 rounded-full bg-amber-500"></div>}
                    </button>
                  );
                })}
              </div>

              {/* Custom Colors */}
              <div className="pt-2 border-t border-slate-100">
                <p className="text-xs text-slate-500 mb-3 font-semibold uppercase tracking-wider">Customize Current Theme</p>
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                        <label className="text-xs text-slate-600 block">Primary</label>
                        <div className="flex items-center gap-2">
                            <input 
                                type="color" 
                                value={activePrimary}
                                onChange={(e) => handleColorChange('primary', e.target.value)}
                                className="h-8 w-8 rounded cursor-pointer border-none p-0"
                            />
                            <span className="text-xs text-slate-400 font-mono">{activePrimary}</span>
                        </div>
                    </div>
                    <div className="space-y-1">
                        <label className="text-xs text-slate-600 block">Accent</label>
                        <div className="flex items-center gap-2">
                            <input 
                                type="color" 
                                value={activeSecondary}
                                onChange={(e) => handleColorChange('secondary', e.target.value)}
                                className="h-8 w-8 rounded cursor-pointer border-none p-0"
                            />
                            <span className="text-xs text-slate-400 font-mono">{activeSecondary}</span>
                        </div>
                    </div>
                </div>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Font Settings */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <Type className="h-4 w-4" />
                Global Font
              </label>
              <select
                value={settings.fontFamily}
                onChange={(e) => updateSettings({ fontFamily: e.target.value })}
                className="w-full p-3 border border-slate-200 rounded-lg text-sm focus:ring-2 focus:ring-amber-500 outline-none"
              >
                <option value="Open Sans">Open Sans (Default)</option>
                <option value="Montserrat">Montserrat</option>
                <option value="Roboto">Roboto</option>
                <option value="Lato">Lato</option>
                <option value="Courier New">Monospace (Retro)</option>
              </select>
            </div>

            <hr className="border-slate-100" />

            {/* Image Settings */}
            <div className="space-y-3">
              <label className="text-sm font-bold text-slate-700 flex items-center gap-2">
                <Image className="h-4 w-4" />
                Hero Background Image
              </label>
              <div className="flex flex-col gap-2">
                 <input
                    type="text"
                    value={settings.heroImage}
                    onChange={(e) => updateSettings({ heroImage: e.target.value })}
                    placeholder="https://..."
                    className="w-full p-3 border border-slate-200 rounded-lg text-xs focus:ring-2 focus:ring-amber-500 outline-none"
                  />
                  
                  {/* Upload Section */}
                  <div className="flex gap-2">
                     <input 
                       type="file" 
                       ref={fileInputRef} 
                       onChange={handleFileUpload} 
                       className="hidden" 
                       accept="image/*"
                     />
                     <button 
                        onClick={() => fileInputRef.current?.click()}
                        className="flex-1 flex items-center justify-center gap-2 py-2 px-3 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors border border-slate-300"
                     >
                        <Upload className="h-3 w-3" />
                        Upload from Device
                     </button>
                  </div>

                  <p className="text-xs text-slate-400 mt-1">Or select a preset:</p>
                  
                  <div className="grid grid-cols-3 gap-2 mt-1">
                    <button 
                        onClick={() => updateSettings({ heroImage: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80' })}
                        className="h-12 rounded bg-cover bg-center border-2 hover:border-amber-500 transition-all border-transparent"
                        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80)' }}
                        title="Default Truck"
                    />
                    <button 
                        onClick={() => updateSettings({ heroImage: 'https://images.unsplash.com/photo-1494412574643-35d324698420?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80' })}
                        className="h-12 rounded bg-cover bg-center border-2 hover:border-amber-500 transition-all border-transparent"
                        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1494412574643-35d324698420?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80)' }}
                        title="Port"
                    />
                    <button 
                        onClick={() => updateSettings({ heroImage: 'https://images.unsplash.com/photo-1520183802803-06f731a2059f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80' })}
                        className="h-12 rounded bg-cover bg-center border-2 hover:border-amber-500 transition-all border-transparent"
                        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1520183802803-06f731a2059f?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80)' }}
                        title="Containers"
                    />
                  </div>
              </div>
            </div>

            <hr className="border-slate-100" />

            {/* Reset Button */}
            <button
              onClick={resetSettings}
              className="w-full flex items-center justify-center gap-2 py-3 border border-slate-300 rounded-lg text-slate-600 hover:bg-slate-50 transition-colors text-sm font-semibold"
            >
              <RotateCcw className="h-4 w-4" />
              Reset to Defaults
            </button>
          </div>
        </div>
        
        <div className="bg-slate-50 p-4 text-xs text-center text-slate-400 absolute bottom-0 w-full">
            Settings are saved to your browser.
        </div>
      </div>
      
      {/* Overlay */}
      {isOpen && (
        <div 
            className="fixed inset-0 bg-black/20 z-50"
            onClick={() => setIsOpen(false)}
        ></div>
      )}
    </>
  );
};

export default SettingsPanel;