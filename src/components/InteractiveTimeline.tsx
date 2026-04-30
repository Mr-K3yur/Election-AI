import React, { useState, useCallback } from 'react';
import { electionSteps } from '../utils/electionData';
import type { ElectionStep } from '../utils/electionData';
import ProgressRing from './ProgressRing';
import './InteractiveTimeline.css';

interface InteractiveTimelineProps {
  filterProfile?: string;
  completedSteps: Record<string, boolean>;
  onToggleComplete: (stepId: string) => void;
}

const InteractiveTimeline: React.FC<InteractiveTimelineProps> = React.memo(({
  filterProfile,
  completedSteps,
  onToggleComplete,
}) => {
  const [activeStep, setActiveStep] = useState(0);

  const filteredSteps = filterProfile
    ? electionSteps.filter(s => s.forProfiles.includes(filterProfile))
    : electionSteps;

  const progress = filteredSteps.length > 0
    ? (filteredSteps.filter(s => completedSteps[s.id]).length / filteredSteps.length) * 100
    : 0;

  const handleStepClick = useCallback((index: number) => {
    setActiveStep(index);
  }, []);

  const handleKeyDown = useCallback((e: React.KeyboardEvent, index: number) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveStep(prev => Math.min(prev + 1, filteredSteps.length - 1));
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveStep(prev => Math.max(prev - 1, 0));
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      setActiveStep(index);
    }
  }, [filteredSteps.length]);

  const handleNav = useCallback((dir: 'prev' | 'next') => {
    setActiveStep(prev =>
      dir === 'next'
        ? Math.min(prev + 1, filteredSteps.length - 1)
        : Math.max(prev - 1, 0)
    );
  }, [filteredSteps.length]);

  const currentStep: ElectionStep | undefined = filteredSteps[activeStep];

  return (
    <section className="timeline-section" aria-label="Election process timeline">
      <div className="timeline-header">
        <div>
          <h2>Election Process Timeline</h2>
          <p className="timeline-subtitle">
            {filteredSteps.filter(s => completedSteps[s.id]).length} of {filteredSteps.length} steps completed
          </p>
        </div>
        <ProgressRing progress={progress} label="Overall election preparation progress" />
      </div>

      <div className="timeline-layout">
        {/* Timeline Sidebar */}
        <div className="timeline-sidebar" role="tablist" aria-label="Election steps">
          {filteredSteps.map((step, i) => (
            <button
              key={step.id}
              role="tab"
              id={`tab-${step.id}`}
              aria-selected={i === activeStep}
              aria-controls={`panel-${step.id}`}
              className={`timeline-node ${i === activeStep ? 'active' : ''} ${completedSteps[step.id] ? 'completed' : ''}`}
              onClick={() => handleStepClick(i)}
              onKeyDown={(e) => handleKeyDown(e, i)}
              tabIndex={i === activeStep ? 0 : -1}
            >
              <span className="node-indicator">
                {completedSteps[step.id] ? '✓' : <span className="node-number">{i + 1}</span>}
              </span>
              <div className="node-content">
                <span className="node-icon">{step.icon}</span>
                <span className="node-title">{step.title}</span>
                <span className="node-date">{step.dateRange}</span>
              </div>
              {i < filteredSteps.length - 1 && <div className="node-connector" />}
            </button>
          ))}
        </div>

        {/* Step Detail Panel */}
        {currentStep && (
          <div
            className="step-detail-panel glass-card animate-fade-in"
            role="tabpanel"
            id={`panel-${currentStep.id}`}
            aria-labelledby={`tab-${currentStep.id}`}
            key={currentStep.id}
          >
            <div className="step-header">
              <span className="step-icon-large">{currentStep.icon}</span>
              <div>
                <h3>{currentStep.title}</h3>
                <span className="badge badge-blue">{currentStep.dateRange}</span>
              </div>
            </div>
            <p className="step-description">{currentStep.description}</p>

            <div className="step-details">
              <h4>📝 What You Need to Do</h4>
              <ul>
                {currentStep.details.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>

            {currentStep.tips.length > 0 && (
              <div className="step-tips">
                <h4>💡 Pro Tips</h4>
                <ul>
                  {currentStep.tips.map((t, i) => (
                    <li key={i}>{t}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="step-actions">
              <button
                className={`btn ${completedSteps[currentStep.id] ? 'btn-secondary' : 'btn-primary'}`}
                onClick={() => onToggleComplete(currentStep.id)}
                aria-pressed={completedSteps[currentStep.id]}
              >
                {completedSteps[currentStep.id] ? '↩ Mark Incomplete' : '✓ Mark Complete'}
              </button>
              <div className="step-nav-buttons">
                <button
                  className="btn btn-ghost"
                  onClick={() => handleNav('prev')}
                  disabled={activeStep === 0}
                  aria-label="Previous step"
                >
                  ← Previous
                </button>
                <button
                  className="btn btn-ghost"
                  onClick={() => handleNav('next')}
                  disabled={activeStep === filteredSteps.length - 1}
                  aria-label="Next step"
                >
                  Next →
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
});

InteractiveTimeline.displayName = 'InteractiveTimeline';
export default InteractiveTimeline;
