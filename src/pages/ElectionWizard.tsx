import React, { useState, useCallback, useEffect } from 'react';
import InteractiveTimeline from '../components/InteractiveTimeline';
import VoterTypeSelector from '../components/VoterTypeSelector';
import { logEvent, saveUserProgress, loadUserProgress, auth } from '../services/firebase';
import './ElectionWizard.css';

const ElectionWizard: React.FC = () => {
  const [selectedProfile, setSelectedProfile] = useState<string | undefined>();
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const loadProgress = async () => {
      const userId = auth.currentUser?.uid || 'anonymous';
      const progress = await loadUserProgress(userId);
      setCompletedSteps(progress);
    };
    loadProgress();
  }, []);

  const handleProfileSelect = useCallback((id: string | undefined) => {
    setSelectedProfile(id);
    logEvent('voter_profile_selected', { profile: id || 'all' });
  }, []);

  const handleToggleComplete = useCallback((stepId: string) => {
    setCompletedSteps(prev => {
      const updated = { ...prev, [stepId]: !prev[stepId] };
      const userId = auth.currentUser?.uid || 'anonymous';
      saveUserProgress(userId, updated);
      logEvent('step_toggled', { stepId, completed: !prev[stepId] });
      return updated;
    });
  }, []);

  return (
    <div className="wizard-page container">
      <div className="wizard-intro animate-fade-in-up">
        <h1>Your Election Journey</h1>
        <p>Follow the steps below to prepare for election day. Select your voter type for personalized guidance.</p>
      </div>

      <VoterTypeSelector selected={selectedProfile} onSelect={handleProfileSelect} />

      <InteractiveTimeline
        filterProfile={selectedProfile}
        completedSteps={completedSteps}
        onToggleComplete={handleToggleComplete}
      />
    </div>
  );
};

export default ElectionWizard;
