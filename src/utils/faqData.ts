export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export const faqCategories = [
  'All', 'Registration', 'Voting Methods', 'Election Day', 'Rights & Access', 'After Voting'
] as const;

export type FAQCategory = typeof faqCategories[number];

export const faqData: FAQItem[] = [
  { id: 'faq-1', category: 'Registration', question: 'How do I register to vote?', answer: 'You can register online at vote.gov, by mail, or in person at your local election office. You\'ll need your legal name, address, date of birth, and a state ID or Social Security number.' },
  { id: 'faq-2', category: 'Registration', question: 'What is the voter registration deadline?', answer: 'Deadlines vary by state, typically 15-30 days before the election. Some states offer same-day registration. Check your state\'s secretary of state website for exact dates.' },
  { id: 'faq-3', category: 'Registration', question: 'Can I register to vote online?', answer: 'Most states offer online voter registration. Visit vote.gov and select your state to find the online registration portal. You\'ll need a state-issued ID number.' },
  { id: 'faq-4', category: 'Registration', question: 'How do I check if I\'m already registered?', answer: 'Visit your state\'s voter registration lookup tool or use canivote.org to verify your registration status, polling place, and registration details.' },
  { id: 'faq-5', category: 'Registration', question: 'I just moved. Do I need to re-register?', answer: 'Yes, you should update your voter registration with your new address. If you moved within the same state, you can usually update online. If you moved to a new state, you\'ll need to register in your new state.' },
  { id: 'faq-6', category: 'Voting Methods', question: 'What are the different ways to vote?', answer: 'Most states offer: 1) In-person voting on Election Day, 2) Early voting at designated locations, 3) Absentee/mail-in voting. Available methods vary by state.' },
  { id: 'faq-7', category: 'Voting Methods', question: 'How do I request an absentee ballot?', answer: 'Contact your local election office or visit your state\'s election website. Some states mail ballots automatically; others require a request. Apply at least 4 weeks before the election.' },
  { id: 'faq-8', category: 'Voting Methods', question: 'What is the difference between absentee and mail-in voting?', answer: 'They are essentially the same — both involve receiving and returning a ballot by mail. Some states use "absentee" while others say "mail-in." The process is identical.' },
  { id: 'faq-9', category: 'Voting Methods', question: 'Can I vote early?', answer: 'Many states offer early voting periods, typically 1-2 weeks before Election Day. Check your state\'s early voting dates, locations, and hours. Lines are often shorter during early voting.' },
  { id: 'faq-10', category: 'Election Day', question: 'What do I need to bring on Election Day?', answer: 'Requirements vary by state. Many require a photo ID (driver\'s license, passport, etc.). Some accept non-photo ID or signed affidavit. Check your state\'s specific ID requirements.' },
  { id: 'faq-11', category: 'Election Day', question: 'What if I\'m in line when polls close?', answer: 'If you are in line at the official closing time, you have the right to vote. Do NOT leave the line. Poll workers must allow everyone in line to cast their ballot.' },
  { id: 'faq-12', category: 'Election Day', question: 'Where is my polling place?', answer: 'Find your polling place at vote.org/polling-place-locator or your state\'s election website. Your polling place is assigned based on your registered address.' },
  { id: 'faq-13', category: 'Election Day', question: 'Can I bring notes into the voting booth?', answer: 'In most states, yes! You can bring notes, a sample ballot, or a list of your choices. You cannot bring campaign materials or wear partisan clothing in the polling area.' },
  { id: 'faq-14', category: 'Rights & Access', question: 'What if I\'m told I can\'t vote?', answer: 'Ask for a provisional ballot — it\'s your right. If there are issues, contact the Election Protection Hotline at 866-OUR-VOTE (866-687-8683) for immediate assistance.' },
  { id: 'faq-15', category: 'Rights & Access', question: 'Is my employer required to give me time off to vote?', answer: 'Many states require employers to provide time off to vote, some with pay. Check your state\'s laws. Federal employees get time off to vote.' },
  { id: 'faq-16', category: 'Rights & Access', question: 'What accessibility options are available at polling places?', answer: 'By law, all polling places must be accessible. Options may include: wheelchair access, accessible voting machines, audio ballots, magnifying devices, and curbside voting. You can also bring someone to assist you.' },
  { id: 'faq-17', category: 'Rights & Access', question: 'Can I get help voting if I have a disability?', answer: 'Yes! You can bring anyone to assist you (except your employer or union representative). Polling places must provide accessible voting machines with audio, large text, and tactile controls.' },
  { id: 'faq-18', category: 'Rights & Access', question: 'Can I vote if I have a felony conviction?', answer: 'Voting rights after a felony conviction vary by state. Many states restore rights after completing your sentence. Check your state\'s specific laws or contact the local election office.' },
  { id: 'faq-19', category: 'After Voting', question: 'How are votes counted?', answer: 'After polls close, election officials count ballots at secure counting centers. Votes are tabulated by machines and verified by bipartisan teams. Results are certified within 2-4 weeks.' },
  { id: 'faq-20', category: 'After Voting', question: 'What happens if there is a recount?', answer: 'Recounts can be triggered automatically (if results are very close) or requested by a candidate. Each state has its own recount laws, thresholds, and procedures.' },
  { id: 'faq-21', category: 'After Voting', question: 'How does the Electoral College work?', answer: 'In presidential elections, voters choose electors who pledge to vote for a candidate. Each state gets electors equal to its congressional delegation. A candidate needs 270 out of 538 electoral votes to win.' },
];
