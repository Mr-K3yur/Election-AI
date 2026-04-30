import React, { useState, useCallback, useEffect } from 'react';
import './AccessibilityPanel.css';

const AccessibilityPanel: React.FC = React.memo(() => {
  const [isOpen, setIsOpen] = useState(false);
  const [prefs, setPrefs] = useState(() => {
    try {
      const stored = localStorage.getItem('a11y-prefs');
      return stored ? JSON.parse(stored) : {
        highContrast: false,
        largeText: false,
        reducedMotion: false,
      };
    } catch {
      return { highContrast: false, largeText: false, reducedMotion: false };
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute('data-high-contrast', String(prefs.highContrast));
    document.documentElement.setAttribute('data-large-text', String(prefs.largeText));
    document.documentElement.setAttribute('data-reduced-motion', String(prefs.reducedMotion));
    localStorage.setItem('a11y-prefs', JSON.stringify(prefs));
  }, [prefs]);

  const toggle = useCallback((key: string) => {
    setPrefs((prev: Record<string, boolean>) => ({ ...prev, [key]: !prev[key] }));
  }, []);

  return (
    <div className="a11y-panel-wrapper">
      <button
        className="a11y-toggle btn btn-icon btn-secondary"
        onClick={() => setIsOpen(prev => !prev)}
        aria-label="Accessibility settings"
        aria-expanded={isOpen}
        title="Accessibility settings"
      >
        ♿
      </button>

      {isOpen && (
        <div className="a11y-panel glass-card animate-scale-in" role="dialog" aria-label="Accessibility preferences">
          <h4>Accessibility</h4>
          <div className="a11y-options">
            <label className="a11y-option">
              <input type="checkbox" checked={prefs.highContrast} onChange={() => toggle('highContrast')} />
              <span className="a11y-option-text">
                <strong>High Contrast</strong>
                <small>Increase text and border contrast</small>
              </span>
            </label>
            <label className="a11y-option">
              <input type="checkbox" checked={prefs.largeText} onChange={() => toggle('largeText')} />
              <span className="a11y-option-text">
                <strong>Large Text</strong>
                <small>Increase base font size</small>
              </span>
            </label>
            <label className="a11y-option">
              <input type="checkbox" checked={prefs.reducedMotion} onChange={() => toggle('reducedMotion')} />
              <span className="a11y-option-text">
                <strong>Reduced Motion</strong>
                <small>Minimize animations</small>
              </span>
            </label>
          </div>
        </div>
      )}
    </div>
  );
});

AccessibilityPanel.displayName = 'AccessibilityPanel';
export default AccessibilityPanel;
