import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiMoon, FiSun, FiBell, FiBellOff, FiGlobe, FiLock, FiUser, FiMail, FiCheck } from 'react-icons/fi';

const Settings = () => {
  const [darkMode, setDarkMode] = useState(true);
  const [notifications, setNotifications] = useState({
    taskReminders: true,
    taskUpdates: true,
    weeklyReports: false,
    marketingEmails: false,
  });
  const [language, setLanguage] = useState('en');
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedDarkMode = localStorage.getItem('taskflow_darkmode');
    if (savedDarkMode !== null) {
      setDarkMode(JSON.parse(savedDarkMode));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('taskflow_darkmode', JSON.stringify(darkMode));
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  const toggleNotification = (key) => {
    setNotifications({
      ...notifications,
      [key]: !notifications[key],
    });
  };

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const settingsSections = [
    {
      title: 'Appearance',
      icon: darkMode ? FiMoon : FiSun,
      description: 'Customize the look and feel of the application',
      content: (
        <div className="flex items-center justify-between p-4 bg-[#0F0F0F] rounded-lg border border-[#C0C0C0]/10">
          <div className="flex items-center gap-3">
            {darkMode ? <FiMoon className="text-[#22C55E]" size={20} /> : <FiSun className="text-yellow-400" size={20} />}
            <div>
              <p className="text-sm font-medium text-white">
                {darkMode ? 'Dark Mode' : 'Light Mode'}
              </p>
              <p className="text-xs text-[#C0C0C0]/60">
                {darkMode ? 'Currently using dark theme' : 'Currently using light theme'}
              </p>
            </div>
          </div>
          <button
            onClick={toggleDarkMode}
            className={`relative w-12 h-6 rounded-full transition-colors duration-300 ${
              darkMode ? 'bg-[#22C55E]' : 'bg-[#C0C0C0]/30'
            }`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full transition-transform duration-300 shadow-md ${
                darkMode ? 'translate-x-6' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      ),
    },
    {
      title: 'Notifications',
      icon: notifications.taskReminders ? FiBell : FiBellOff,
      description: 'Manage your notification preferences',
      content: (
        <div className="space-y-3">
          {Object.entries(notifications).map(([key, value]) => (
            <div key={key} className="flex items-center justify-between p-3 bg-[#0F0F0F] rounded-lg border border-[#C0C0C0]/10">
              <div>
                <p className="text-sm font-medium text-white capitalize">
                  {key.replace(/([A-Z])/g, ' $1').trim()}
                </p>
                <p className="text-xs text-[#C0C0C0]/60">
                  {value ? 'Enabled' : 'Disabled'}
                </p>
              </div>
              <button
                onClick={() => toggleNotification(key)}
                className={`relative w-10 h-5 rounded-full transition-colors duration-300 ${
                  value ? 'bg-[#22C55E]' : 'bg-[#C0C0C0]/30'
                }`}
              >
                <span
                  className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full transition-transform duration-300 shadow-md ${
                    value ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          ))}
        </div>
      ),
    },
    {
      title: 'Language',
      icon: FiGlobe,
      description: 'Select your preferred language',
      content: (
        <div className="flex items-center gap-3 p-4 bg-[#0F0F0F] rounded-lg border border-[#C0C0C0]/10">
          <FiGlobe className="text-[#C0C0C0]/40" size={20} />
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            className="flex-1 bg-transparent text-white text-sm focus:outline-none cursor-pointer"
          >
            <option value="en">English</option>
            <option value="es">Spanish</option>
            <option value="fr">French</option>
            <option value="de">German</option>
            <option value="ja">Japanese</option>
          </select>
        </div>
      ),
    },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white">Settings</h1>
        <p className="text-[#C0C0C0]/60 text-sm mt-1">
          Customize your application preferences
        </p>
      </div>

      <div className="space-y-4">
        {settingsSections.map((section, index) => {
          const Icon = section.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#1E1E1E] rounded-xl border border-[#C0C0C0]/10 overflow-hidden"
            >
              <div className="p-4 border-b border-[#C0C0C0]/10 flex items-center gap-3">
                <div className="p-2 rounded-lg bg-[#22C55E]/10 text-[#22C55E]">
                  <Icon size={18} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">{section.title}</h3>
                  <p className="text-xs text-[#C0C0C0]/60">{section.description}</p>
                </div>
              </div>
              <div className="p-4">
                {section.content}
              </div>
            </motion.div>
          );
        })}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-[#1E1E1E] rounded-xl border border-[#C0C0C0]/10 p-6"
        >
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-semibold text-white">Save Settings</h3>
              <p className="text-xs text-[#C0C0C0]/60">Apply all your changes</p>
            </div>
            <button
              onClick={handleSave}
              className="btn-primary px-6 py-2.5 flex items-center gap-2"
            >
              {saved ? (
                <>
                  <FiCheck size={18} />
                  Saved!
                </>
              ) : (
                'Save Changes'
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Settings;