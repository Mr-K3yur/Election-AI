import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import InteractiveTimeline from '../components/InteractiveTimeline';
import ChecklistTracker from '../components/ChecklistTracker';
import VoterTypeSelector from '../components/VoterTypeSelector';
import ProgressRing from '../components/ProgressRing';
import { electionSteps } from '../utils/electionData';
import { voterProfiles } from '../utils/voterProfiles';

// ─── InteractiveTimeline Tests ───
describe('InteractiveTimeline', () => {
  const defaultProps = {
    completedSteps: {},
    onToggleComplete: vi.fn(),
  };

  beforeEach(() => { vi.clearAllMocks(); });

  it('renders all election steps', () => {
    render(<InteractiveTimeline {...defaultProps} />);
    electionSteps.forEach(step => {
      expect(screen.getAllByText(step.title).length).toBeGreaterThan(0);
    });
  });

  it('shows the first step details by default', () => {
    render(<InteractiveTimeline {...defaultProps} />);
    expect(screen.getByText(electionSteps[0].description)).toBeInTheDocument();
  });

  it('navigates to next step on button click', () => {
    render(<InteractiveTimeline {...defaultProps} />);
    const nextBtn = screen.getByLabelText('Next step');
    fireEvent.click(nextBtn);
    expect(screen.getByText(electionSteps[1].description)).toBeInTheDocument();
  });

  it('disables previous button on first step', () => {
    render(<InteractiveTimeline {...defaultProps} />);
    const prevBtn = screen.getByLabelText('Previous step');
    expect(prevBtn).toBeDisabled();
  });

  it('calls onToggleComplete when marking a step', () => {
    render(<InteractiveTimeline {...defaultProps} />);
    const completeBtn = screen.getByText('✓ Mark Complete');
    fireEvent.click(completeBtn);
    expect(defaultProps.onToggleComplete).toHaveBeenCalledWith(electionSteps[0].id);
  });

  it('shows Mark Incomplete for completed steps', () => {
    render(
      <InteractiveTimeline
        completedSteps={{ [electionSteps[0].id]: true }}
        onToggleComplete={vi.fn()}
      />
    );
    expect(screen.getByText('↩ Mark Incomplete')).toBeInTheDocument();
  });

  it('filters steps by voter profile', () => {
    render(
      <InteractiveTimeline
        {...defaultProps}
        filterProfile="overseas"
      />
    );
    const overseasSteps = electionSteps.filter(s => s.forProfiles.includes('overseas'));
    const nonOverseasSteps = electionSteps.filter(s => !s.forProfiles.includes('overseas'));
    overseasSteps.forEach(step => {
      expect(screen.getAllByText(step.title).length).toBeGreaterThan(0);
    });
    nonOverseasSteps.forEach(step => {
      expect(screen.queryByText(step.title)).not.toBeInTheDocument();
    });
  });

  it('calculates progress correctly', () => {
    render(
      <InteractiveTimeline
        completedSteps={{ [electionSteps[0].id]: true, [electionSteps[1].id]: true }}
        onToggleComplete={vi.fn()}
      />
    );
    expect(screen.getByText('2 of 8 steps completed')).toBeInTheDocument();
  });

  it('supports keyboard navigation', () => {
    render(<InteractiveTimeline {...defaultProps} />);
    const firstTab = screen.getByRole('tab', { name: /Voter Registration/i });
    fireEvent.keyDown(firstTab, { key: 'ArrowDown' });
    // After arrow down, the second step should be active
    expect(screen.getByText(electionSteps[1].description)).toBeInTheDocument();
  });
});

// ─── ChecklistTracker Tests ───
describe('ChecklistTracker', () => {
  const defaultProps = {
    completedSteps: {},
    onToggleComplete: vi.fn(),
  };

  beforeEach(() => { vi.clearAllMocks(); });

  it('renders all steps as checklist items', () => {
    render(<ChecklistTracker {...defaultProps} />);
    electionSteps.forEach(step => {
      expect(screen.getByText(step.title)).toBeInTheDocument();
    });
  });

  it('shows correct progress count', () => {
    render(
      <ChecklistTracker
        completedSteps={{ [electionSteps[0].id]: true }}
        onToggleComplete={vi.fn()}
      />
    );
    expect(screen.getByText('1 of 8 tasks completed')).toBeInTheDocument();
  });

  it('toggles step completion', () => {
    render(<ChecklistTracker {...defaultProps} />);
    const checkboxes = screen.getAllByRole('checkbox');
    fireEvent.click(checkboxes[0]);
    expect(defaultProps.onToggleComplete).toHaveBeenCalledWith(electionSteps[0].id);
  });

  it('filters to show only pending items', () => {
    render(
      <ChecklistTracker
        completedSteps={{ [electionSteps[0].id]: true }}
        onToggleComplete={vi.fn()}
      />
    );
    const pendingBtn = screen.getByText(/Pending \(7\)/);
    fireEvent.click(pendingBtn);
    expect(screen.queryByText(electionSteps[0].title)).not.toBeInTheDocument();
  });

  it('filters to show only done items', () => {
    render(
      <ChecklistTracker
        completedSteps={{ [electionSteps[0].id]: true }}
        onToggleComplete={vi.fn()}
      />
    );
    const doneBtn = screen.getByText(/Done \(1\)/);
    fireEvent.click(doneBtn);
    expect(screen.getByText(electionSteps[0].title)).toBeInTheDocument();
    expect(screen.queryByText(electionSteps[1].title)).not.toBeInTheDocument();
  });

  it('has a print button', () => {
    render(<ChecklistTracker {...defaultProps} />);
    expect(screen.getByLabelText('Print checklist')).toBeInTheDocument();
  });
});

// ─── VoterTypeSelector Tests ───
describe('VoterTypeSelector', () => {
  it('renders all voter profiles', () => {
    render(<VoterTypeSelector selected={undefined} onSelect={vi.fn()} />);
    voterProfiles.forEach(p => {
      expect(screen.getByText(p.title)).toBeInTheDocument();
    });
  });

  it('calls onSelect when a profile is clicked', () => {
    const onSelect = vi.fn();
    render(<VoterTypeSelector selected={undefined} onSelect={onSelect} />);
    fireEvent.click(screen.getByText('First-Time Voter'));
    expect(onSelect).toHaveBeenCalledWith('first-time');
  });

  it('shows clear filter button when selected', () => {
    render(<VoterTypeSelector selected="first-time" onSelect={vi.fn()} />);
    expect(screen.getByText(/Clear filter/)).toBeInTheDocument();
  });

  it('deselects on clicking selected profile', () => {
    const onSelect = vi.fn();
    render(<VoterTypeSelector selected="first-time" onSelect={onSelect} />);
    fireEvent.click(screen.getByText('First-Time Voter'));
    expect(onSelect).toHaveBeenCalledWith(undefined);
  });

  it('uses radiogroup role for accessibility', () => {
    render(<VoterTypeSelector selected={undefined} onSelect={vi.fn()} />);
    expect(screen.getByRole('radiogroup')).toBeInTheDocument();
  });
});

// ─── ProgressRing Tests ───
describe('ProgressRing', () => {
  it('renders with correct percentage', () => {
    render(<ProgressRing progress={75} />);
    expect(screen.getByText('75%')).toBeInTheDocument();
  });

  it('has correct ARIA attributes', () => {
    render(<ProgressRing progress={50} label="Test progress" />);
    const ring = screen.getByRole('progressbar');
    expect(ring).toHaveAttribute('aria-valuenow', '50');
    expect(ring).toHaveAttribute('aria-valuemin', '0');
    expect(ring).toHaveAttribute('aria-valuemax', '100');
  });

  it('renders 0% for empty progress', () => {
    render(<ProgressRing progress={0} />);
    expect(screen.getByText('0%')).toBeInTheDocument();
  });

  it('renders 100% for full progress', () => {
    render(<ProgressRing progress={100} />);
    expect(screen.getByText('100%')).toBeInTheDocument();
  });
});
