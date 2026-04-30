export interface VoterProfile {
  id: string;
  title: string;
  icon: string;
  description: string;
  color: string;
}

export const voterProfiles: VoterProfile[] = [
  {
    id: 'first-time',
    title: 'First-Time Voter',
    icon: '🌟',
    description: 'New to voting? Get a complete walkthrough of the entire process from start to finish.',
    color: 'var(--accent-blue)',
  },
  {
    id: 'returning',
    title: 'Returning Voter',
    icon: '🔄',
    description: 'Already registered? Review key dates, verify your info, and prepare for election day.',
    color: 'var(--accent-emerald)',
  },
  {
    id: 'absentee',
    title: 'Absentee Voter',
    icon: '📬',
    description: 'Need to vote by mail? Learn how to request, fill out, and submit your absentee ballot.',
    color: 'var(--accent-amber)',
  },
  {
    id: 'overseas',
    title: 'Overseas / Military',
    icon: '🌍',
    description: 'Voting from abroad? Understand the FPCA process and overseas voting deadlines.',
    color: 'var(--accent-cyan)',
  },
  {
    id: 'disability',
    title: 'Voter with Disabilities',
    icon: '♿',
    description: 'Learn about accessibility accommodations, assistive voting tools, and your rights.',
    color: 'var(--accent-violet)',
  },
];
