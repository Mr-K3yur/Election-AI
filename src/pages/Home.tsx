import React, { useCallback, useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { signInWithGoogle, signInAnon, logEvent, auth, onAuthChange } from '../services/firebase';
import { voterProfiles } from '../utils/voterProfiles';
import type { User } from 'firebase/auth';
import './Home.css';

const features = [
  { icon: '🗺️', title: 'Step-by-Step Guide', desc: 'Walk through the entire election process with interactive timelines and detailed explanations.' },
  { icon: '🤖', title: 'AI-Powered Assistant', desc: 'Get instant answers to your election questions powered by Google Gemini AI.' },
  { icon: '✅', title: 'Personal Checklist', desc: 'Track your voting preparation progress with a printable checklist.' },
  { icon: '👤', title: 'Personalized Path', desc: 'Get guidance tailored to your specific voter type and situation.' },
  { icon: '♿', title: 'Fully Accessible', desc: 'Designed for everyone with keyboard navigation, screen reader support, and more.' },
  { icon: '🔒', title: 'Secure & Private', desc: 'Your data stays safe with Firebase authentication and secure access patterns.' },
];

const stats = [
  { value: '8', label: 'Election Steps' },
  { value: '21+', label: 'FAQ Answers' },
  { value: '5', label: 'Voter Profiles' },
  { value: '24/7', label: 'AI Support' },
];

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(auth.currentUser);

  useEffect(() => {
    const unsub = onAuthChange((u) => setUser(u));
    return () => { if (unsub) unsub(); };
  }, []);

  const handleGoogleLogin = useCallback(async () => {
    const u = await signInWithGoogle();
    if (u) {
      logEvent('login', { method: 'google' });
      navigate('/wizard');
    }
  }, [navigate]);

  const handleGuestLogin = useCallback(async () => {
    const u = await signInAnon();
    if (u) {
      logEvent('login', { method: 'anonymous' });
      navigate('/wizard');
    }
  }, [navigate]);

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero" aria-labelledby="hero-heading">
        <div className="hero-bg">
          <div className="hero-orb orb-1"></div>
          <div className="hero-orb orb-2"></div>
          <div className="hero-orb orb-3"></div>
        </div>
        <div className="container hero-content">
          <div className="hero-badge badge badge-blue animate-fade-in">🗳️ Your Intelligent Election Guide</div>
          <h1 id="hero-heading" className="hero-title animate-fade-in-up">
            Navigate Elections<br />
            <span className="gradient-text">with Confidence</span>
          </h1>
          <p className="hero-desc animate-fade-in-up">
            Election-AI simplifies the voting process with interactive guides, personalized 
            timelines, and an AI-powered assistant — making civic participation clear and 
            accessible for everyone.
          </p>
          <div className="hero-actions animate-fade-in-up">
            {user ? (
              <Link to="/wizard" className="btn btn-primary btn-lg">
                Continue to Guide →
              </Link>
            ) : (
              <>
                <button onClick={handleGoogleLogin} className="btn btn-primary btn-lg" id="google-signin-btn">
                  🔐 Sign In with Google
                </button>
                <button onClick={handleGuestLogin} className="btn btn-secondary btn-lg" id="guest-btn">
                  Continue as Guest
                </button>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section" aria-label="Quick stats">
        <div className="container stats-grid stagger-children">
          {stats.map((s, i) => (
            <div key={i} className="stat-item">
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="features-section section" aria-labelledby="features-heading">
        <div className="container">
          <h2 id="features-heading" className="section-title">Everything You Need to Vote</h2>
          <p className="section-subtitle">From registration to results — we've got you covered</p>
          <div className="features-grid stagger-children">
            {features.map((f, i) => (
              <article key={i} className="feature-card glass-card">
                <span className="feature-icon">{f.icon}</span>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Voter Profiles Preview */}
      <section className="profiles-section section" aria-labelledby="profiles-heading">
        <div className="container">
          <h2 id="profiles-heading" className="section-title">Tailored for Your Needs</h2>
          <p className="section-subtitle">Select your voter type for personalized guidance</p>
          <div className="profiles-grid stagger-children">
            {voterProfiles.map(p => (
              <div key={p.id} className="profile-preview glass-card" style={{ '--card-accent': p.color } as React.CSSProperties}>
                <span className="profile-icon">{p.icon}</span>
                <h4>{p.title}</h4>
                <p>{p.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section section" aria-labelledby="cta-heading">
        <div className="container">
          <div className="cta-card glass-card">
            <h2 id="cta-heading">Ready to Get Started?</h2>
            <p>Every vote matters. Let Election-AI guide you through the process step by step.</p>
            <div className="cta-actions">
              {user ? (
                <Link to="/wizard" className="btn btn-primary btn-lg">Open Election Guide →</Link>
              ) : (
                <>
                  <button onClick={handleGoogleLogin} className="btn btn-primary btn-lg">🔐 Sign In with Google</button>
                  <button onClick={handleGuestLogin} className="btn btn-secondary btn-lg">Continue as Guest</button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
