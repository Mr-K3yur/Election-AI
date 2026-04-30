# 🗳️ Election-AI

**An intelligent, accessible web application that guides U.S. voters through the entire election process — from registration to results.**

Election-AI simplifies complex civic information with interactive timelines, personalized guidance, an AI-powered FAQ assistant, and a printable voting checklist.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-6.0-3178C6?logo=typescript)
![Firebase](https://img.shields.io/badge/Firebase-12-FFCA28?logo=firebase)
![Gemini](https://img.shields.io/badge/Gemini%20AI-2.0-4285F4?logo=google)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite)
![License](https://img.shields.io/badge/license-MIT-green)

---

## ✨ Features

| Feature | Description |
|---|---|
| 🗺️ **Interactive Timeline** | Step-by-step election process with 8 guided stages |
| 🤖 **AI Chat Assistant** | Gemini 2.0 Flash-powered chatbot for instant election Q&A |
| ✅ **Voting Checklist** | Track your preparation progress with a printable checklist |
| 👤 **Voter Profiles** | Personalized guidance for 5 voter types (first-time, absentee, overseas, etc.) |
| ♿ **Full Accessibility** | WCAG-aligned with ARIA roles, keyboard navigation, high contrast & reduced motion |
| 🔐 **Firebase Auth** | Google Sign-In and anonymous authentication |
| 📊 **Progress Tracking** | Firestore-backed progress persistence across sessions |
| 📱 **Responsive Design** | Premium dark-mode UI with glassmorphism on all screen sizes |

---

## 🏗️ Tech Stack

- **Frontend**: React 19, TypeScript 6, Vite 8
- **Styling**: Vanilla CSS with custom design system (dark mode, glassmorphism, micro-animations)
- **Authentication**: Firebase Auth (Google + Anonymous)
- **Database**: Cloud Firestore (user progress persistence)
- **Analytics**: Firebase Analytics
- **AI**: Google Gemini API (`gemini-2.0-flash`)
- **Testing**: Vitest + React Testing Library (46+ tests)
- **Hosting**: Google Cloud Run

---

## 🚀 Quick Start

### Prerequisites

- Node.js ≥ 18
- npm ≥ 9

### Install & Run

```bash
# Clone the repository
git clone https://github.com/your-username/Election-AI.git
cd Election-AI

# Install dependencies
npm install

# Start the development server
npm run dev
```

The app runs at `http://localhost:5173` with mock Firebase and Gemini services for local development.

### Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | TypeScript check + production build |
| `npm run preview` | Preview production build locally |
| `npm test` | Run test suite |
| `npm run test:watch` | Run tests in watch mode |
| `npm run test:coverage` | Run tests with coverage report |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code with Prettier |

---

## 🔧 Environment Variables

Create a `.env` file for production Firebase and Gemini credentials:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your-api-key
VITE_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your-project-id
VITE_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your-sender-id
VITE_FIREBASE_APP_ID=your-app-id
VITE_FIREBASE_MEASUREMENT_ID=G-XXXXXXXXXX

# Gemini API
VITE_GEMINI_API_KEY=your-gemini-api-key
```

> **Note:** The app works without these variables — it falls back to mock services with realistic sample data for local development.

---

## 📁 Project Structure

```
Election-AI/
├── public/                   # Static assets
├── src/
│   ├── __tests__/            # Test suites
│   │   ├── setup.ts          # Test environment setup
│   │   ├── components.test.tsx
│   │   ├── integration.test.tsx
│   │   └── accessibility.test.tsx
│   ├── components/           # Reusable UI components
│   │   ├── Navbar.tsx        # Responsive navigation
│   │   ├── InteractiveTimeline.tsx  # Step-by-step wizard
│   │   ├── ChatAssistant.tsx # AI-powered chat widget
│   │   ├── ChecklistTracker.tsx     # Voting checklist
│   │   ├── VoterTypeSelector.tsx    # Profile filter
│   │   ├── ProgressRing.tsx  # SVG progress indicator
│   │   ├── AccessibilityPanel.tsx   # A11y preferences
│   │   └── ProtectedRoute.tsx       # Auth guard
│   ├── pages/                # Route pages
│   │   ├── Home.tsx          # Landing page with hero
│   │   ├── ElectionWizard.tsx # Timeline + profile selector
│   │   ├── FAQ.tsx           # Searchable FAQ accordion
│   │   └── Checklist.tsx     # Progress tracker
│   ├── services/             # External integrations
│   │   ├── firebase.ts       # Auth, Firestore, Analytics
│   │   └── gemini.ts         # Gemini AI chat service
│   ├── utils/                # Data & utilities
│   │   ├── electionData.ts   # 8-step election process data
│   │   ├── faqData.ts        # 21 FAQ entries (5 categories)
│   │   └── voterProfiles.ts  # 5 voter type profiles
│   ├── App.tsx               # Root with routing
│   ├── main.tsx              # Entry point
│   └── index.css             # Design system
├── index.html                # HTML shell with SEO meta
├── Dockerfile                # Cloud Run container
├── vite.config.ts            # Vite configuration
├── vitest.config.ts          # Test configuration
├── tsconfig.json             # TypeScript configuration
└── package.json
```

---

## 🧪 Testing

The project includes **46+ tests** across 3 test suites:

- **Component Tests** — InteractiveTimeline, ChecklistTracker, VoterTypeSelector, ProgressRing
- **Integration Tests** — Page rendering, routing, Firebase mock integration
- **Accessibility Tests** — ARIA attributes, keyboard navigation, a11y preferences

```bash
npm test              # Run all tests
npm run test:watch    # Watch mode
npm run test:coverage # Coverage report
```

---

## ♿ Accessibility

Election-AI is designed for **inclusive access**:

- ✅ Semantic HTML5 elements and landmarks
- ✅ ARIA roles (`tablist`, `tabpanel`, `progressbar`, `radiogroup`, `dialog`)
- ✅ `aria-selected`, `aria-pressed`, `aria-expanded` states
- ✅ Full keyboard navigation (Arrow keys, Tab, Enter)
- ✅ Skip-to-content link
- ✅ Configurable accessibility panel:
  - High Contrast mode
  - Large Text mode
  - Reduced Motion mode
- ✅ Focus-visible outlines
- ✅ Screen reader-friendly labels and live regions

---

## 🔒 Security

- Firebase Authentication for user identity
- Anonymous auth fallback for guest access
- Firestore security rules for data protection
- No sensitive data stored client-side
- Environment variables for all API keys
- Mock service fallback prevents credential exposure in dev

---

## 🌐 Deployment

### Cloud Run (Recommended)

```bash
# Build and deploy
npm run build
docker build -t election-ai .
docker tag election-ai gcr.io/YOUR_PROJECT/election-ai
docker push gcr.io/YOUR_PROJECT/election-ai
gcloud run deploy election-ai --image gcr.io/YOUR_PROJECT/election-ai --platform managed
```

### Firebase Hosting

```bash
firebase init hosting
firebase deploy
```

---

## 📄 License

This project is licensed under the MIT License.

---

<p align="center">
  <strong>Every vote matters. Let Election-AI guide your way. 🗳️</strong>
</p>
