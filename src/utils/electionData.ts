export interface ElectionStep {
  id: string;
  title: string;
  icon: string;
  dateRange: string;
  description: string;
  details: string[];
  tips: string[];
  forProfiles: string[];
}

export const electionSteps: ElectionStep[] = [
  {
    id: 'registration',
    title: 'Voter Registration',
    icon: '📋',
    dateRange: '90 – 15 days before Election Day',
    description: 'The first step to making your voice heard is registering to vote. Most states require registration well before Election Day.',
    details: [
      'Check if you are already registered at vote.gov',
      'Register online, by mail, or in person at your local election office',
      'Provide your full legal name, address, date of birth, and ID number',
      'Some states offer same-day registration on Election Day',
      'College students can register at either their home or school address',
      'Update your registration if you have moved or changed your name',
    ],
    tips: [
      'Set a reminder 30 days before the election to check your registration',
      'Keep a copy of your registration confirmation',
      'If you have a disability, request accessibility accommodations early',
    ],
    forProfiles: ['first-time', 'returning', 'overseas', 'disability'],
  },
  {
    id: 'research',
    title: 'Research Candidates & Issues',
    icon: '🔍',
    dateRange: '60 – 14 days before Election Day',
    description: 'An informed voter is an empowered voter. Research candidates, ballot measures, and local issues before heading to the polls.',
    details: [
      'Visit non-partisan resources like Ballotpedia or Vote411.org',
      'Review candidate platforms and policy positions',
      'Understand ballot measures and propositions in your area',
      'Attend local candidate forums or watch debates',
      'Check endorsements from organizations you trust',
      'Look into down-ballot races (city council, school board, judges)',
    ],
    tips: [
      'Use a sample ballot to prepare before Election Day',
      'Take notes on your choices to bring to the polling place',
      'Discuss issues with family and friends to gain perspective',
    ],
    forProfiles: ['first-time', 'returning', 'overseas', 'disability'],
  },
  {
    id: 'primary',
    title: 'Primary Elections',
    icon: '🗳️',
    dateRange: 'Varies by state (typically spring/summer)',
    description: 'Primary elections narrow the field of candidates. Some states have open primaries; others require party registration.',
    details: [
      'Check your state\'s primary type: open, closed, or semi-closed',
      'Register with a party if required for closed primaries',
      'Primary dates vary significantly by state',
      'Participate to influence which candidates appear on the general ballot',
      'Some states use caucuses instead of primaries',
    ],
    tips: [
      'Check your state\'s primary date early — they can be easy to miss',
      'You may need to declare party affiliation ahead of time',
    ],
    forProfiles: ['first-time', 'returning'],
  },
  {
    id: 'verification',
    title: 'Verify Your Registration',
    icon: '✅',
    dateRange: '30 – 7 days before Election Day',
    description: 'Double-check that your voter registration is active and your information is correct before the deadline passes.',
    details: [
      'Verify your registration status online at your state\'s election website',
      'Confirm your name, address, and party affiliation are correct',
      'Check your assigned polling place location',
      'Request a new voter registration card if needed',
      'Contact your local election office if there are any issues',
    ],
    tips: [
      'Do this at least 2 weeks before the election',
      'Take a screenshot of your registration confirmation',
    ],
    forProfiles: ['first-time', 'returning', 'overseas', 'disability'],
  },
  {
    id: 'early-voting',
    title: 'Early Voting Period',
    icon: '⏰',
    dateRange: '14 – 3 days before Election Day',
    description: 'Many states offer early voting to reduce crowds and provide flexibility. Vote at your convenience before the big day.',
    details: [
      'Check if your state offers early voting',
      'Find early voting locations — they may differ from Election Day sites',
      'Bring required identification',
      'Hours may be different from regular Election Day hours',
      'Lines are often shorter during early voting',
    ],
    tips: [
      'Midweek mornings tend to have the shortest wait times',
      'Bring your sample ballot or voting choices notes',
    ],
    forProfiles: ['first-time', 'returning', 'disability'],
  },
  {
    id: 'absentee',
    title: 'Absentee & Mail-In Voting',
    icon: '📬',
    dateRange: '45 – 7 days before Election Day',
    description: 'If you can\'t vote in person, request an absentee or mail-in ballot. This is essential for overseas and military voters.',
    details: [
      'Request your absentee ballot well in advance',
      'Some states require a valid excuse; others allow no-excuse absentee voting',
      'Fill in your ballot completely — follow all instructions carefully',
      'Sign and date the outer envelope as required',
      'Return by mail (allow enough mailing time) or at a drop-off location',
      'Track your ballot status online if your state offers it',
    ],
    tips: [
      'Request your ballot at least 4 weeks before the election',
      'Use a ballot tracking tool to confirm it was received',
      'Overseas voters: use the Federal Post Card Application (FPCA)',
    ],
    forProfiles: ['overseas', 'absentee', 'disability', 'first-time'],
  },
  {
    id: 'election-day',
    title: 'Election Day',
    icon: '🇺🇸',
    dateRange: 'First Tuesday after the first Monday in November',
    description: 'This is it! Head to your designated polling place, cast your ballot, and make your voice heard.',
    details: [
      'Polls are typically open from 6/7 AM to 7/8 PM (varies by state)',
      'Go to your assigned polling place — check before you go',
      'Bring valid photo ID (requirements vary by state)',
      'Check in with poll workers and sign the voter roll',
      'Cast your ballot using the voting machine or paper ballot',
      'If you\'re in line when polls close, you have the right to vote',
    ],
    tips: [
      'If you have issues, ask for a provisional ballot',
      'Electioneering is prohibited near polling places',
      'Many employers are required to give time off to vote',
      'Bring water and a snack in case of long lines',
    ],
    forProfiles: ['first-time', 'returning', 'disability'],
  },
  {
    id: 'results',
    title: 'Results & Certification',
    icon: '📊',
    dateRange: 'Election Night – Several Weeks After',
    description: 'After polls close, votes are counted and results are certified. Understand how this process works.',
    details: [
      'Unofficial results are reported on election night',
      'Mail-in and provisional ballots may take days to count',
      'States certify results within 2-4 weeks after the election',
      'Recounts may be triggered automatically or by request',
      'The Electoral College meets in December for presidential elections',
      'Congress certifies the final result in January',
    ],
    tips: [
      'Be patient — accurate counts take time',
      'Follow official state sources for reliable updates',
    ],
    forProfiles: ['first-time', 'returning', 'overseas'],
  },
];
