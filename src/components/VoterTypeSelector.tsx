import React, { useCallback } from 'react';
import { voterProfiles } from '../utils/voterProfiles';
import type { VoterProfile } from '../utils/voterProfiles';
import './VoterTypeSelector.css';

interface VoterTypeSelectorProps {
  selected: string | undefined;
  onSelect: (id: string | undefined) => void;
}

const VoterTypeSelector: React.FC<VoterTypeSelectorProps> = React.memo(({ selected, onSelect }) => {
  const handleSelect = useCallback((profile: VoterProfile) => {
    onSelect(selected === profile.id ? undefined : profile.id);
  }, [selected, onSelect]);

  return (
    <section className="voter-selector" aria-label="Select your voter type">
      <h3>I am a...</h3>
      <p className="voter-selector-desc">Select your voter type for personalized guidance</p>
      <div className="voter-cards" role="radiogroup" aria-label="Voter type options">
        {voterProfiles.map(profile => (
          <button
            key={profile.id}
            className={`voter-card ${selected === profile.id ? 'selected' : ''}`}
            onClick={() => handleSelect(profile)}
            role="radio"
            aria-checked={selected === profile.id}
            style={{ '--card-accent': profile.color } as React.CSSProperties}
          >
            <span className="voter-card-icon">{profile.icon}</span>
            <span className="voter-card-title">{profile.title}</span>
            <span className="voter-card-desc">{profile.description}</span>
          </button>
        ))}
      </div>
      {selected && (
        <button className="btn btn-ghost clear-filter" onClick={() => onSelect(undefined)}>
          ✕ Clear filter — show all steps
        </button>
      )}
    </section>
  );
});

VoterTypeSelector.displayName = 'VoterTypeSelector';
export default VoterTypeSelector;
