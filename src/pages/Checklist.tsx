import React, { useState, useCallback, useEffect } from 'react';
import ChecklistTracker from '../components/ChecklistTracker';
import { saveUserProgress, loadUserProgress, auth, logEvent } from '../services/firebase';

const Checklist: React.FC = () => {
  const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const loadProgress = async () => {
      const userId = auth.currentUser?.uid || 'anonymous';
      const progress = await loadUserProgress(userId);
      setCompletedSteps(progress);
    };
    loadProgress();
  }, []);

  const handleToggleComplete = useCallback((stepId: string) => {
    setCompletedSteps(prev => {
      const updated = { ...prev, [stepId]: !prev[stepId] };
      const userId = auth.currentUser?.uid || 'anonymous';
      saveUserProgress(userId, updated);
      logEvent('checklist_toggled', { stepId, completed: !prev[stepId] });
      return updated;
    });
  }, []);

  return (
    <div className="container" style={{ padding: 'var(--space-2xl) var(--space-lg)', maxWidth: '800px' }}>
      <ChecklistTracker
        completedSteps={completedSteps}
        onToggleComplete={handleToggleComplete}
      />
    </div>
  );
};

export default Checklist;
