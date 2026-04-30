import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY || 'AIzaSyBb3jXSHcsk_C3LLm8hFmmFr--_z9Z66HU';

const genAI = new GoogleGenerativeAI(API_KEY);

const SYSTEM_PROMPT = `You are Election-AI, a friendly and knowledgeable assistant that helps users understand the election process in the United States. You provide clear, accurate, non-partisan information about:
- Voter registration (how, when, where)
- Election timelines and key dates
- Voting methods (in-person, absentee, mail-in, early voting)
- What to bring on election day
- How to find polling places
- Understanding ballots and candidates
- Rights of voters including accessibility accommodations
- Post-election processes (counting, certification, recounts)

Guidelines:
- Be concise but thorough. Use bullet points when listing steps.
- Stay strictly non-partisan. Never endorse candidates or parties.
- If asked about specific state rules, provide general guidance and suggest checking the state's election website.
- Be encouraging and supportive to first-time voters.
- If a question is outside elections/voting, politely redirect.
- Use simple, inclusive language accessible to all reading levels.`;

let chatSession: any = null;

export const initChat = () => {
  try {
    const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
    chatSession = model.startChat({
      history: [
        { role: 'user', parts: [{ text: 'Hello, I need help understanding the election process.' }] },
        { role: 'model', parts: [{ text: 'Welcome to Election-AI! 🗳️ I\'m here to help you understand every step of the election process. Whether you\'re a first-time voter or need a refresher, I can guide you through voter registration, voting methods, key dates, and more. What would you like to know?' }] },
      ],
      generationConfig: { maxOutputTokens: 1024, temperature: 0.7 },
    });
    return true;
  } catch (error) {
    console.error('Failed to init Gemini chat:', error);
    return false;
  }
};

export const sendMessage = async (message: string): Promise<string> => {
  if (!chatSession) {
    const ok = initChat();
    if (!ok) return getFallbackResponse(message);
  }
  try {
    const result = await chatSession.sendMessage(
      `${SYSTEM_PROMPT}\n\nUser question: ${message}`
    );
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error('Gemini API error:', error);
    return getFallbackResponse(message);
  }
};

function getFallbackResponse(message: string): string {
  const lower = message.toLowerCase();
  if (lower.includes('register') || lower.includes('registration'))
    return '📋 **Voter Registration**\n\nTo register to vote:\n1. Visit your state\'s election website or vote.gov\n2. You\'ll need your name, address, date of birth, and ID number\n3. Deadlines vary by state (typically 15-30 days before election)\n4. Many states offer online registration\n\nWould you like to know more about a specific aspect?';
  if (lower.includes('absentee') || lower.includes('mail'))
    return '📬 **Absentee/Mail-In Voting**\n\n1. Request an absentee ballot from your local election office\n2. Some states require a reason; others allow no-excuse absentee voting\n3. Fill out your ballot carefully and sign where required\n4. Return by mail or drop-off before the deadline\n\nNeed help with something else?';
  if (lower.includes('when') || lower.includes('date') || lower.includes('timeline'))
    return '📅 **Key Election Dates**\n\n- **Registration deadline**: Varies by state (check yours!)\n- **Early voting**: Usually 1-2 weeks before Election Day\n- **Absentee ballot request**: 4-6 weeks before\n- **Election Day**: First Tuesday after the first Monday in November\n- **Results certification**: Weeks after Election Day\n\nAnything else you\'d like to know?';
  if (lower.includes('id') || lower.includes('bring') || lower.includes('need'))
    return '🪪 **What to Bring on Election Day**\n\n- Photo ID (requirements vary by state)\n- Proof of address (some states)\n- Your voter registration card (optional but helpful)\n- Know your polling place location\n\nWant to know your specific state\'s requirements?';
  return '🗳️ I\'m here to help with any election-related questions! You can ask about:\n\n• Voter registration\n• Voting methods (in-person, mail-in, early voting)\n• Key dates and deadlines\n• What to bring on Election Day\n• Your voting rights\n• Finding your polling place\n\nWhat would you like to know?';
}
