import React, { useState, useMemo, useCallback } from 'react';
import { faqData, faqCategories } from '../utils/faqData';
import type { FAQCategory } from '../utils/faqData';
import { logEvent } from '../services/firebase';
import './FAQ.css';

const FAQ: React.FC = () => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<FAQCategory>('All');
  const [openId, setOpenId] = useState<string | null>(null);

  const filteredFAQs = useMemo(() => {
    let items = faqData;
    if (activeCategory !== 'All') {
      items = items.filter(f => f.category === activeCategory);
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(f =>
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q)
      );
    }
    return items;
  }, [search, activeCategory]);

  const handleToggle = useCallback((id: string) => {
    setOpenId(prev => {
      const newId = prev === id ? null : id;
      if (newId) logEvent('faq_opened', { faqId: id });
      return newId;
    });
  }, []);

  return (
    <div className="faq-page container">
      <div className="faq-intro animate-fade-in-up">
        <h1>Frequently Asked Questions</h1>
        <p>Find answers to common questions about the election process, voter registration, and your rights.</p>
      </div>

      <div className="faq-search-bar">
        <label htmlFor="faq-search" className="sr-only">Search FAQs</label>
        <input
          id="faq-search"
          type="search"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 Search questions..."
          className="faq-search-input"
          aria-label="Search frequently asked questions"
        />
      </div>

      <div className="faq-categories" role="tablist" aria-label="FAQ categories">
        {faqCategories.map(cat => (
          <button
            key={cat}
            role="tab"
            aria-selected={activeCategory === cat}
            className={`btn btn-ghost category-tab ${activeCategory === cat ? 'active' : ''}`}
            onClick={() => setActiveCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="faq-list" role="list">
        {filteredFAQs.length === 0 && (
          <div className="faq-empty">
            <p>No questions found matching your search. Try the AI chat assistant for more help! 💬</p>
          </div>
        )}
        {filteredFAQs.map(faq => (
          <div key={faq.id} className={`faq-item glass-card ${openId === faq.id ? 'open' : ''}`} role="listitem">
            <button
              className="faq-question"
              onClick={() => handleToggle(faq.id)}
              aria-expanded={openId === faq.id}
              aria-controls={`faq-answer-${faq.id}`}
              id={`faq-btn-${faq.id}`}
            >
              <span className="faq-q-text">{faq.question}</span>
              <span className="faq-chevron">{openId === faq.id ? '−' : '+'}</span>
            </button>
            {openId === faq.id && (
              <div
                className="faq-answer animate-fade-in"
                id={`faq-answer-${faq.id}`}
                role="region"
                aria-labelledby={`faq-btn-${faq.id}`}
              >
                <p>{faq.answer}</p>
                <span className="badge badge-blue">{faq.category}</span>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FAQ;
