import React, { useState } from 'react';
import { useAccessibility } from '../contexts/AccessibilityContext';
import HelpGuide from './HelpGuide';
import ReportIssue from './ReportIssue';
import '../styles/accessibility.css';

const AccessibilityPanel = () => {
  const [isOpen, setIsOpen] = useState(false);
  const {
    fontSize,
    highContrast,
    ttsEnabled,
    darkMode,
    dyslexiaFont,
    colorBlindness,
    language,
    increaseFontSize,
    decreaseFontSize,
    toggleHighContrast,
    toggleTts,
    toggleDarkMode,
    toggleDyslexiaFont,
    setColorBlindness,
    setLanguage,
    resetSettings,
    toggleHelpGuide,
    toggleReportModal,
    t
  } = useAccessibility();

  return (
    <div className={`accessibility-panel ${isOpen ? 'open' : ''}`}>
      <button 
        className="accessibility-toggle" 
        onClick={() => setIsOpen(!isOpen)}
        aria-label={t('accessibilityTools')}
        title={t('accessibilityTools')}
      >
        <i className="fas fa-universal-access"></i>
      </button>

      {isOpen && (
        <div className="accessibility-content">
          <h3>{t('accessibilityTools')}</h3>
          
          <div className="control-group">
            <label>{t('language')}</label>
            <select 
              value={language} 
              onChange={(e) => setLanguage(e.target.value)}
              className="accessibility-select"
            >
              <option value="en">English</option>
              <option value="hi">हिंदी (Hindi)</option>
            </select>
          </div>

          <div className="control-group">
            <label>{t('textSize')}: {fontSize}%</label>
            <div className="btn-group">
              <button onClick={decreaseFontSize} aria-label="Decrease Font Size">A-</button>
              <button onClick={increaseFontSize} aria-label="Increase Font Size">A+</button>
            </div>
          </div>

          <div className="control-group">
            <label>{t('colorBlindness')}</label>
            <select 
              value={colorBlindness} 
              onChange={(e) => setColorBlindness(e.target.value)}
              className="accessibility-select"
            >
              <option value="none">{t('none')}</option>
              <option value="protanopia">Protanopia</option>
              <option value="deuteranopia">Deuteranopia</option>
              <option value="tritanopia">Tritanopia</option>
              <option value="achromatopsia">Achromatopsia</option>
            </select>
          </div>

          <div className="control-group">
            <button className={`toggle-btn ${darkMode ? 'active' : ''}`} onClick={toggleDarkMode}>
              {t('darkMode')} <span>{darkMode ? t('on') : t('off')}</span>
            </button>
          </div>

          <div className="control-group">
            <button className={`toggle-btn ${dyslexiaFont ? 'active' : ''}`} onClick={toggleDyslexiaFont}>
              {t('dyslexiaFont')} <span>{dyslexiaFont ? t('on') : t('off')}</span>
            </button>
          </div>

          <div className="control-group">
            <button className={`toggle-btn ${highContrast ? 'active' : ''}`} onClick={toggleHighContrast}>
              {t('highContrast')} <span>{highContrast ? t('on') : t('off')}</span>
            </button>
          </div>

          <div className="control-group">
            <button className={`toggle-btn ${ttsEnabled ? 'active' : ''}`} onClick={toggleTts}>
              {t('screenReader')} <span>{ttsEnabled ? t('on') : t('off')}</span>
            </button>
          </div>

          <div className="control-group">
            <button className="toggle-btn" onClick={toggleHelpGuide}>
              Help & Guide <span>?</span>
            </button>
          </div>

          <div className="control-group">
            <button className="toggle-btn" onClick={toggleReportModal}>
              Report Issue <span>⚠️</span>
            </button>
          </div>

          <button className="reset-btn" onClick={resetSettings}>{t('resetAll')}</button>
        </div>
      )}
      <HelpGuide />
      <ReportIssue />
    </div>
  );
};

export default AccessibilityPanel;