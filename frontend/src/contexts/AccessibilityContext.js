import React, { createContext, useState, useEffect, useContext, useCallback } from 'react';

const AccessibilityContext = createContext();

export const useAccessibility = () => useContext(AccessibilityContext);

// Translations
const translations = {
  en: {
    accessibilityTools: "Accessibility Tools",
    textSize: "Text Size",
    colorBlindness: "Color Blindness",
    darkMode: "Dark Mode",
    dyslexiaFont: "Dyslexia Font",
    highContrast: "High Contrast",
    screenReader: "Screen Reader (TTS)",
    resetAll: "Reset All",
    on: "ON",
    off: "OFF",
    none: "None",
    language: "Language"
  },
  hi: {
    accessibilityTools: "सुगमता उपकरण",
    textSize: "पाठ का आकार",
    colorBlindness: "वर्णांधता",
    darkMode: "डार्क मोड",
    dyslexiaFont: "डिस्लेक्सिया फ़ॉन्ट",
    highContrast: "उच्च कंट्रास्ट",
    screenReader: "स्क्रीन रीडर",
    resetAll: "सभी रीसेट करें",
    on: "चालू",
    off: "बंद",
    none: "कोई नहीं",
    language: "भाषा"
  }
};

export const AccessibilityProvider = ({ children }) => {
  const [fontSize, setFontSize] = useState(100); // Percentage
  const [highContrast, setHighContrast] = useState(false);
  const [ttsEnabled, setTtsEnabled] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  const [dyslexiaFont, setDyslexiaFont] = useState(false);
  const [colorBlindness, setColorBlindness] = useState('none');
  const [language, setLanguage] = useState('en');
  const [helpGuideOpen, setHelpGuideOpen] = useState(false);
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState([]);

  // Apply Font Size (Zoom)
  useEffect(() => {
    document.body.style.zoom = `${fontSize}%`;
  }, [fontSize]);

  // Apply High Contrast
  useEffect(() => {
    if (highContrast) {
      document.body.classList.add('high-contrast');
    } else {
      document.body.classList.remove('high-contrast');
    }
  }, [highContrast]);

  // Apply Dark Mode
  useEffect(() => {
    if (darkMode) {
      document.body.classList.add('dark-mode');
    } else {
      document.body.classList.remove('dark-mode');
    }
  }, [darkMode]);

  // Apply Dyslexia Friendly Font
  useEffect(() => {
    if (dyslexiaFont) {
      document.body.classList.add('dyslexia-font');
    } else {
      document.body.classList.remove('dyslexia-font');
    }
  }, [dyslexiaFont]);

  // Apply Color Blindness Filter
  useEffect(() => {
    const classes = ['cb-protanopia', 'cb-deuteranopia', 'cb-tritanopia', 'cb-achromatopsia'];
    document.body.classList.remove(...classes);
    if (colorBlindness !== 'none') {
      document.body.classList.add(`cb-${colorBlindness}`);
    }
  }, [colorBlindness]);

  const t = useCallback((key) => {
    return translations[language][key] || key;
  }, [language]);

  // Configure based on User Profile
  const configureForProfile = useCallback((category) => {
    if (!category) return;
    const lowerCat = category.toLowerCase();

    if (lowerCat.includes('visual') || lowerCat.includes('blind')) {
      setTtsEnabled(true);
    }
    if (lowerCat.includes('low vision')) {
      setHighContrast(true);
      setFontSize(120);
    }
    if (lowerCat.includes('dyslexi')) {
      setDyslexiaFont(true);
    }
  }, []);

  // Load profile settings on mount
  useEffect(() => {
    const userCategory = localStorage.getItem('userCategory');
    if (userCategory) {
      configureForProfile(userCategory);
    }
  }, [configureForProfile]);

  // Load notifications from local storage on mount
  useEffect(() => {
    const stored = localStorage.getItem('user_notifications');
    if (stored) {
      setNotifications(JSON.parse(stored));
    }
  }, []);

  // TTS Logic
  useEffect(() => {
    const handleSpeak = (e) => {
      if (!ttsEnabled) return;
      
      // Find closest readable element
      const target = e.target.closest('p, h1, h2, h3, h4, h5, h6, a, button, label, span, li, input, textarea, img');
      if (!target) return;

      // Get text
      let text = target.innerText || target.getAttribute('aria-label') || target.alt || target.placeholder;
      if (!text) return;

      // Stop previous speech
      window.speechSynthesis.cancel();

      // Speak
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language === 'hi' ? 'hi-IN' : 'en-US';
      window.speechSynthesis.speak(utterance);
      
      // Optional: Highlight element
      target.style.outline = '2px solid #4540DB';
      setTimeout(() => target.style.outline = '', 2000);
    };

    if (ttsEnabled) {
      document.addEventListener('mouseover', handleSpeak);
      document.addEventListener('focusin', handleSpeak);
    } else {
      window.speechSynthesis.cancel();
    }

    return () => {
      document.removeEventListener('mouseover', handleSpeak);
      document.removeEventListener('focusin', handleSpeak);
      window.speechSynthesis.cancel();
    };
  }, [ttsEnabled, language]);

  const increaseFontSize = () => setFontSize(prev => Math.min(prev + 10, 150));
  const decreaseFontSize = () => setFontSize(prev => Math.max(prev - 10, 80));
  const toggleHighContrast = () => setHighContrast(prev => !prev);
  const toggleTts = () => setTtsEnabled(prev => !prev);
  const toggleDarkMode = () => setDarkMode(prev => !prev);
  const toggleDyslexiaFont = () => setDyslexiaFont(prev => !prev);
  const resetSettings = () => {
    setFontSize(100);
    setHighContrast(false);
    setTtsEnabled(false);
    setDarkMode(false);
    setDyslexiaFont(false);
    setColorBlindness('none');
    setLanguage('en');
    setHelpGuideOpen(false);
    setReportModalOpen(false);
    setNotificationsOpen(false);
  };

  const toggleHelpGuide = () => setHelpGuideOpen(prev => !prev);
  const toggleReportModal = () => setReportModalOpen(prev => !prev);
  
  const markNotificationsAsRead = () => {
    setNotifications(prev => {
      if (prev.some(n => !n.read)) {
        const updated = prev.map(n => ({ ...n, read: true }));
        localStorage.setItem('user_notifications', JSON.stringify(updated));
        return updated;
      }
      return prev;
    });
  };

  const toggleNotifications = () => {
    if (!notificationsOpen) {
      markNotificationsAsRead();
    }
    setNotificationsOpen(prev => !prev);
  };

  const addNotification = (notification) => {
    setNotifications(prev => {
      const updated = [notification, ...prev];
      localStorage.setItem('user_notifications', JSON.stringify(updated));
      return updated;
    });
  };

  return (
    <AccessibilityContext.Provider value={{ fontSize, highContrast, ttsEnabled, darkMode, dyslexiaFont, colorBlindness, language, helpGuideOpen, reportModalOpen, notificationsOpen, notifications, increaseFontSize, decreaseFontSize, toggleHighContrast, toggleTts, toggleDarkMode, toggleDyslexiaFont, setColorBlindness, setLanguage, resetSettings, configureForProfile, toggleHelpGuide, setHelpGuideOpen, toggleReportModal, setReportModalOpen, toggleNotifications, setNotificationsOpen, addNotification, t }}>
      {children}
      <svg style={{ display: 'none' }}>
        <defs>
          <filter id="protanopia">
            <feColorMatrix type="matrix" values="0.567, 0.433, 0, 0, 0  0.558, 0.442, 0, 0, 0  0, 0.242, 0.758, 0, 0  0, 0, 0, 1, 0" />
          </filter>
          <filter id="deuteranopia">
            <feColorMatrix type="matrix" values="0.625, 0.375, 0, 0, 0  0.7, 0.3, 0, 0, 0  0, 0.3, 0.7, 0, 0  0, 0, 0, 1, 0" />
          </filter>
          <filter id="tritanopia">
            <feColorMatrix type="matrix" values="0.95, 0.05, 0, 0, 0  0, 0.433, 0.567, 0, 0  0, 0.475, 0.525, 0, 0  0, 0, 0, 1, 0" />
          </filter>
          <filter id="achromatopsia">
            <feColorMatrix type="matrix" values="0.299, 0.587, 0.114, 0, 0  0.299, 0.587, 0.114, 0, 0  0.299, 0.587, 0.114, 0, 0  0, 0, 0, 1, 0" />
          </filter>
        </defs>
      </svg>
    </AccessibilityContext.Provider>
  );
};