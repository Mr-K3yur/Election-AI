import React, { Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ChatAssistant from './components/ChatAssistant';
import AccessibilityPanel from './components/AccessibilityPanel';
import ProtectedRoute from './components/ProtectedRoute';

// Lazy load pages for performance
const Home = lazy(() => import('./pages/Home'));
const ElectionWizard = lazy(() => import('./pages/ElectionWizard'));
const FAQ = lazy(() => import('./pages/FAQ'));
const Checklist = lazy(() => import('./pages/Checklist'));

const LoadingFallback = () => (
  <div className="loading-screen" role="status" aria-label="Loading page">
    <div className="spinner"></div>
    <p>Loading...</p>
  </div>
);

const App: React.FC = () => {
  return (
    <Router>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Suspense fallback={<LoadingFallback />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route
              path="/wizard"
              element={
                <ProtectedRoute>
                  <ElectionWizard />
                </ProtectedRoute>
              }
            />
            <Route path="/faq" element={<FAQ />} />
            <Route
              path="/checklist"
              element={
                <ProtectedRoute>
                  <Checklist />
                </ProtectedRoute>
              }
            />
          </Routes>
        </Suspense>
      </main>
      <ChatAssistant />
      <AccessibilityPanel />
    </Router>
  );
};

export default App;
