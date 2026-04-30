import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';

// Mock firebase
vi.mock('../services/firebase', () => ({
  auth: { currentUser: null, onAuthStateChanged: (cb: any) => { cb(null); return () => {}; } },
  signInWithGoogle: vi.fn().mockResolvedValue({ uid: 'test', displayName: 'Test' }),
  signInAnon: vi.fn().mockResolvedValue({ uid: 'anon', displayName: 'Guest' }),
  signOutUser: vi.fn(),
  onAuthChange: (cb: any) => { cb(null); return () => {}; },
  logEvent: vi.fn(),
  saveUserProgress: vi.fn(),
  loadUserProgress: vi.fn().mockResolvedValue({}),
  isMockMode: true,
}));

// Mock gemini
vi.mock('../services/gemini', () => ({
  initChat: vi.fn(),
  sendMessage: vi.fn().mockResolvedValue('Test response'),
}));

import Home from '../pages/Home';
import FAQ from '../pages/FAQ';

// ─── App Integration Tests ───
describe('App Routing', () => {
  it('renders home page at /', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Home />
      </MemoryRouter>
    );
    expect(screen.getByText(/Navigate Elections/i)).toBeInTheDocument();
  });

  it('renders FAQ page at /faq', () => {
    render(
      <MemoryRouter initialEntries={['/faq']}>
        <FAQ />
      </MemoryRouter>
    );
    expect(screen.getByText(/Frequently Asked Questions/i)).toBeInTheDocument();
  });

  it('renders home page with sign-in buttons when not authenticated', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <Home />
      </MemoryRouter>
    );
    expect(screen.getAllByText(/Sign In with Google/i)[0]).toBeInTheDocument();
    expect(screen.getAllByText(/Continue as Guest/i)[0]).toBeInTheDocument();
  });
});

// ─── Home Page Tests ───
describe('Home Page', () => {
  it('renders hero section with title', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );
    expect(screen.getByText(/Navigate Elections/i)).toBeInTheDocument();
    expect(screen.getByText(/with Confidence/i)).toBeInTheDocument();
  });

  it('renders feature cards', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );
    expect(screen.getByText('Step-by-Step Guide')).toBeInTheDocument();
    expect(screen.getByText('AI-Powered Assistant')).toBeInTheDocument();
    expect(screen.getByText('Personal Checklist')).toBeInTheDocument();
  });

  it('renders voter profile previews', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );
    expect(screen.getByText('First-Time Voter')).toBeInTheDocument();
    expect(screen.getByText('Absentee Voter')).toBeInTheDocument();
  });

  it('renders stats section', () => {
    render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>
    );
    expect(screen.getByText('8')).toBeInTheDocument();
    expect(screen.getByText('Election Steps')).toBeInTheDocument();
  });
});

// ─── FAQ Page Tests ───
describe('FAQ Page', () => {
  it('renders the search bar', () => {
    render(
      <MemoryRouter>
        <FAQ />
      </MemoryRouter>
    );
    expect(screen.getByLabelText(/Search frequently asked questions/i)).toBeInTheDocument();
  });

  it('renders category filter tabs', () => {
    render(
      <MemoryRouter>
        <FAQ />
      </MemoryRouter>
    );
    expect(screen.getByText('Registration')).toBeInTheDocument();
    expect(screen.getByText('Voting Methods')).toBeInTheDocument();
    expect(screen.getByText('Election Day')).toBeInTheDocument();
  });

  it('filters FAQs by search term', () => {
    render(
      <MemoryRouter>
        <FAQ />
      </MemoryRouter>
    );
    const searchInput = screen.getByLabelText(/Search frequently asked questions/i);
    fireEvent.change(searchInput, { target: { value: 'register' } });
    expect(screen.getByText(/How do I register to vote?/i)).toBeInTheDocument();
  });

  it('filters FAQs by category', () => {
    render(
      <MemoryRouter>
        <FAQ />
      </MemoryRouter>
    );
    fireEvent.click(screen.getByText('Election Day'));
    expect(screen.getByText(/What do I need to bring on Election Day?/i)).toBeInTheDocument();
  });

  it('expands FAQ answer on click', () => {
    render(
      <MemoryRouter>
        <FAQ />
      </MemoryRouter>
    );
    const question = screen.getByText(/How do I register to vote?/i);
    fireEvent.click(question);
    expect(screen.getByText(/vote.gov/i)).toBeInTheDocument();
  });
});
