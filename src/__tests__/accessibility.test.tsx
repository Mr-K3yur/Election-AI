import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import AccessibilityPanel from '../components/AccessibilityPanel';
import InteractiveTimeline from '../components/InteractiveTimeline';
import { electionSteps } from '../utils/electionData';

describe('Accessibility', () => {
  describe('AccessibilityPanel', () => {
    it('renders toggle button with correct label', () => {
      render(<AccessibilityPanel />);
      expect(screen.getByLabelText('Accessibility settings')).toBeInTheDocument();
    });

    it('opens panel on click', () => {
      render(<AccessibilityPanel />);
      fireEvent.click(screen.getByLabelText('Accessibility settings'));
      expect(screen.getByText('High Contrast')).toBeInTheDocument();
      expect(screen.getByText('Large Text')).toBeInTheDocument();
      expect(screen.getByText('Reduced Motion')).toBeInTheDocument();
    });

    it('toggles high contrast preference', () => {
      render(<AccessibilityPanel />);
      fireEvent.click(screen.getByLabelText('Accessibility settings'));
      const checkbox = screen.getAllByRole('checkbox')[0];
      fireEvent.click(checkbox);
      expect(document.documentElement.getAttribute('data-high-contrast')).toBe('true');
    });

    it('toggles large text preference', () => {
      render(<AccessibilityPanel />);
      fireEvent.click(screen.getByLabelText('Accessibility settings'));
      const checkbox = screen.getAllByRole('checkbox')[1];
      fireEvent.click(checkbox);
      expect(document.documentElement.getAttribute('data-large-text')).toBe('true');
    });

    it('has dialog role when open', () => {
      render(<AccessibilityPanel />);
      fireEvent.click(screen.getByLabelText('Accessibility settings'));
      expect(screen.getByRole('dialog')).toBeInTheDocument();
    });
  });

  describe('Timeline ARIA attributes', () => {
    it('uses tablist role for step navigation', () => {
      render(
        <InteractiveTimeline completedSteps={{}} onToggleComplete={vi.fn()} />
      );
      expect(screen.getByRole('tablist')).toBeInTheDocument();
    });

    it('marks active step with aria-selected', () => {
      render(
        <InteractiveTimeline completedSteps={{}} onToggleComplete={vi.fn()} />
      );
      const tabs = screen.getAllByRole('tab');
      expect(tabs[0]).toHaveAttribute('aria-selected', 'true');
      expect(tabs[1]).toHaveAttribute('aria-selected', 'false');
    });

    it('has tabpanel for step detail', () => {
      render(
        <InteractiveTimeline completedSteps={{}} onToggleComplete={vi.fn()} />
      );
      expect(screen.getByRole('tabpanel')).toBeInTheDocument();
    });

    it('uses aria-pressed on complete button', () => {
      render(
        <InteractiveTimeline
          completedSteps={{ [electionSteps[0].id]: true }}
          onToggleComplete={vi.fn()}
        />
      );
      const btn = screen.getByText('↩ Mark Incomplete');
      expect(btn).toHaveAttribute('aria-pressed', 'true');
    });
  });

  describe('Focus management', () => {
    it('has skip-to-content landmark target', () => {
      const { container } = render(
        <InteractiveTimeline completedSteps={{}} onToggleComplete={vi.fn()} />
      );
      const section = container.querySelector('[aria-label="Election process timeline"]');
      expect(section).toBeInTheDocument();
    });
  });
});
