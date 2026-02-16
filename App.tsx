
import React, { useState, useEffect } from 'react';
import { Section, UserSettings, TimeZone } from './types';
import Header from './components/Header';
import Calculator from './components/Calculator';
import News from './components/News';
import Notes from './components/Notes';
import CalendarView from './components/CalendarView';
import SettingsModal from './components/SettingsModal';

const DEFAULT_SETTINGS: UserSettings = {
  riskAmount: 500,
  esFixedValue: 101.01,
  nqFixedValue: 100.172,
  timeZone: TimeZone.NY,
};

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>(Section.CALCULATOR);
  const [settings, setSettings] = useState<UserSettings>(DEFAULT_SETTINGS);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Initialize Settings
  useEffect(() => {
    const saved = localStorage.getItem('trading_calc_settings');
    if (saved) {
      try {
        setSettings(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse settings", e);
      }
    }
  }, []);

  const updateSettings = (newSettings: UserSettings) => {
    setSettings(newSettings);
    localStorage.setItem('trading_calc_settings', JSON.stringify(newSettings));
  };

  const handleReset = () => {
    if (confirm("Reset all settings to defaults?")) {
      updateSettings(DEFAULT_SETTINGS);
      setIsSettingsOpen(false);
    }
  };

  return (
    <div className="flex flex-col items-center justify-start min-h-screen p-4 md:p-8 space-y-6 max-w-lg mx-auto overflow-x-hidden">
      <Header 
        onOpenSettings={() => setIsSettingsOpen(true)} 
        activeSection={activeSection}
        onSectionSelect={setActiveSection}
      />
      
      <main className="w-full grid grid-cols-1 gap-6">
        <div className="transition-all duration-300">
          {activeSection === Section.CALCULATOR && (
            <Calculator settings={settings} />
          )}
          {activeSection === Section.NEWS && (
            <News settings={settings} />
          )}
          {activeSection === Section.NOTES && (
            <Notes />
          )}
          {activeSection === Section.CALENDAR && (
            <CalendarView />
          )}
        </div>
      </main>

      <SettingsModal 
        isOpen={isSettingsOpen} 
        onClose={() => setIsSettingsOpen(false)} 
        settings={settings}
        onSave={updateSettings}
        onReset={handleReset}
      />
      
      <div className="h-12 w-full" />
    </div>
  );
};

export default App;
