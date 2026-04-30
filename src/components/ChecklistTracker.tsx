import React, { useState, useCallback, useMemo } from 'react';
import { electionSteps } from '../utils/electionData';
import './ChecklistTracker.css';

interface ChecklistTrackerProps {
  completedSteps: Record<string, boolean>;
  onToggleComplete: (stepId: string) => void;
}

const ChecklistTracker: React.FC<ChecklistTrackerProps> = React.memo(({
  completedSteps,
  onToggleComplete,
}) => {
  const [filter, setFilter] = useState<'all' | 'pending' | 'done'>('all');

  const filteredSteps = useMemo(() => {
    if (filter === 'done') return electionSteps.filter(s => completedSteps[s.id]);
    if (filter === 'pending') return electionSteps.filter(s => !completedSteps[s.id]);
    return electionSteps;
  }, [filter, completedSteps]);

  const completedCount = useMemo(
    () => electionSteps.filter(s => completedSteps[s.id]).length,
    [completedSteps],
  );
  const progressPercent = (completedCount / electionSteps.length) * 100;

  const handlePrint = useCallback(() => { window.print(); }, []);

  return (
    <section className="checklist-section" aria-label="Voting preparation checklist">
      <div className="checklist-header">
        <div>
          <h2>Voting Checklist</h2>
          <p>{completedCount} of {electionSteps.length} tasks completed</p>
        </div>
        <button className="btn btn-secondary" onClick={handlePrint} aria-label="Print checklist">
          🖨️ Print
        </button>
      </div>

      <div className="checklist-progress" role="progressbar" aria-valuenow={Math.round(progressPercent)} aria-valuemin={0} aria-valuemax={100} aria-label="Checklist progress">
        <div className="progress-bar">
          <div className="progress-fill" style={{ width: `${progressPercent}%` }}></div>
        </div>
        <span className="progress-label">{Math.round(progressPercent)}%</span>
      </div>

      <div className="checklist-filters" role="group" aria-label="Filter tasks">
        {(['all', 'pending', 'done'] as const).map(f => (
          <button
            key={f}
            className={`btn btn-ghost filter-btn ${filter === f ? 'active' : ''}`}
            onClick={() => setFilter(f)}
            aria-pressed={filter === f}
          >
            {f === 'all' ? `All (${electionSteps.length})` : f === 'pending' ? `Pending (${electionSteps.length - completedCount})` : `Done (${completedCount})`}
          </button>
        ))}
      </div>

      <ul className="checklist-items" role="list">
        {filteredSteps.map(step => (
          <li key={step.id} className={`checklist-item ${completedSteps[step.id] ? 'completed' : ''}`}>
            <label className="checklist-label">
              <input
                type="checkbox"
                checked={!!completedSteps[step.id]}
                onChange={() => onToggleComplete(step.id)}
                aria-label={`Mark "${step.title}" as ${completedSteps[step.id] ? 'incomplete' : 'complete'}`}
              />
              <span className="checkmark"></span>
              <span className="checklist-icon">{step.icon}</span>
              <div className="checklist-text">
                <span className="checklist-title">{step.title}</span>
                <span className="checklist-date">{step.dateRange}</span>
              </div>
            </label>
          </li>
        ))}
      </ul>
    </section>
  );
});

ChecklistTracker.displayName = 'ChecklistTracker';
export default ChecklistTracker;
