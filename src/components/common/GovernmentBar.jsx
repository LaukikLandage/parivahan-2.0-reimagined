import React from 'react';
import { useAppStore } from '../../store/useAppStore';

export const GovernmentBar = () => {
  const { 
    language, 
    setLanguage, 
    fontSizeScale, 
    setFontSizeScale, 
    toggleHighContrast 
  } = useAppStore();

  const handleFontChange = (delta) => {
    const newScale = Math.min(Math.max(fontSizeScale + delta, 80), 130);
    setFontSizeScale(newScale);
    document.documentElement.style.fontSize = `${newScale}%`;
  };

  return (
    <div style={{ backgroundColor: 'var(--color-navy-950)', color: '#FFFFFF', fontSize: '0.775rem', height: '34px', display: 'flex', alignItems: 'center', borderBottom: '2px solid var(--color-saffron)' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#98A2B3', fontWeight: 500 }}>
          <div style={{ display: 'inline-flex', height: '10px', width: '15px', borderRadius: '1px', overflow: 'hidden' }} aria-hidden="true">
            <span style={{ flex: 1, backgroundColor: '#FF9933' }}></span>
            <span style={{ flex: 1, backgroundColor: '#FFFFFF' }}></span>
            <span style={{ flex: 1, backgroundColor: '#138808' }}></span>
          </div>
          <span>भारत सरकार | Government of India</span>
          <span style={{ opacity: 0.4 }}>•</span>
          <span>सड़क परिवहन और राजमार्ग मंत्रालय</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }} aria-label="Accessibility controls">
            <span style={{ fontSize: '0.75rem', color: '#98A2B3', marginRight: '4px' }}>Text:</span>
            <button className="btn-acc-icon" onClick={() => handleFontChange(-10)} aria-label="Decrease font size">A-</button>
            <button className="btn-acc-icon" onClick={() => handleFontChange(100 - fontSizeScale)} aria-label="Reset font size">A</button>
            <button className="btn-acc-icon" onClick={() => handleFontChange(10)} aria-label="Increase font size">A+</button>
            <button className="btn-acc-icon" onClick={toggleHighContrast} aria-label="Toggle high contrast theme">High Contrast</button>
          </div>

          <select 
            value={language} 
            onChange={(e) => setLanguage(e.target.value)}
            className="lang-selector-select" 
            aria-label="Select Language"
            style={{ height: '24px', padding: '0 6px', fontSize: '0.75rem' }}
          >
            <option value="en">English</option>
            <option value="hi">हिन्दी (Hindi)</option>
            <option value="mr">मराठी (Marathi)</option>
          </select>
        </div>
      </div>
    </div>
  );
};
