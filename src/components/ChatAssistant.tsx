import React, { useState, useRef, useEffect, useCallback } from 'react';
import { sendMessage, initChat } from '../services/gemini';
import { logEvent } from '../services/firebase';
import './ChatAssistant.css';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'assistant';
  timestamp: Date;
}

const quickActions = [
  'How do I register to vote?',
  'What ID do I need?',
  'How does mail-in voting work?',
  'When is Election Day?',
  'What are my voting rights?',
];

const ChatAssistant: React.FC = React.memo(() => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      text: 'Welcome to Election-AI! 🗳️ I\'m powered by Google Gemini and can answer any question about the election process. Try asking about voter registration, voting methods, or your rights!',
      sender: 'assistant',
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    initChat();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSend = useCallback(async (text?: string) => {
    const messageText = text || input.trim();
    if (!messageText) return;

    const userMsg: Message = {
      id: `user-${Date.now()}`,
      text: messageText,
      sender: 'user',
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    logEvent('chat_message_sent', { query: messageText.substring(0, 50) });

    try {
      const response = await sendMessage(messageText);
      const assistantMsg: Message = {
        id: `asst-${Date.now()}`,
        text: response,
        sender: 'assistant',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, assistantMsg]);
    } catch {
      setMessages(prev => [...prev, {
        id: `err-${Date.now()}`,
        text: 'Sorry, I encountered an error. Please try again!',
        sender: 'assistant',
        timestamp: new Date(),
      }]);
    } finally {
      setIsTyping(false);
    }
  }, [input]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  }, [handleSend]);

  const toggleChat = useCallback(() => {
    setIsOpen(prev => !prev);
    logEvent('chat_toggled');
  }, []);

  return (
    <div className="chat-widget" role="complementary" aria-label="Election AI Chat Assistant">
      {/* Chat Window */}
      {isOpen && (
        <div className="chat-window animate-scale-in" role="dialog" aria-label="Chat with Election-AI" aria-modal="false">
          <div className="chat-header">
            <div className="chat-header-info">
              <span className="chat-avatar">🤖</span>
              <div>
                <h3>Election-AI Assistant</h3>
                <span className="chat-status">
                  <span className="status-dot"></span>
                  Powered by Gemini
                </span>
              </div>
            </div>
            <button
              className="btn btn-icon btn-ghost chat-close"
              onClick={toggleChat}
              aria-label="Close chat"
            >
              ✕
            </button>
          </div>

          <div className="chat-messages" role="log" aria-live="polite" aria-label="Chat messages">
            {messages.map((msg) => (
              <div key={msg.id} className={`chat-bubble ${msg.sender}`}>
                {msg.sender === 'assistant' && <span className="bubble-avatar">🤖</span>}
                <div className="bubble-content">
                  <p>{msg.text}</p>
                  <span className="bubble-time">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="chat-bubble assistant">
                <span className="bubble-avatar">🤖</span>
                <div className="bubble-content typing">
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                  <span className="typing-dot"></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Actions */}
          {messages.length <= 1 && (
            <div className="quick-actions" role="group" aria-label="Suggested questions">
              {quickActions.map((q) => (
                <button
                  key={q}
                  className="quick-action-chip"
                  onClick={() => handleSend(q)}
                >
                  {q}
                </button>
              ))}
            </div>
          )}

          <div className="chat-input-area">
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about elections..."
              aria-label="Type your election question"
              disabled={isTyping}
              id="chat-input"
            />
            <button
              className="btn btn-primary btn-send"
              onClick={() => handleSend()}
              disabled={!input.trim() || isTyping}
              aria-label="Send message"
            >
              ➤
            </button>
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        className={`chat-fab ${isOpen ? 'open' : ''}`}
        onClick={toggleChat}
        aria-label={isOpen ? 'Close chat assistant' : 'Open chat assistant'}
        aria-expanded={isOpen}
      >
        <span className="fab-icon">{isOpen ? '✕' : '💬'}</span>
        {!isOpen && <span className="fab-pulse"></span>}
      </button>
    </div>
  );
});

ChatAssistant.displayName = 'ChatAssistant';
export default ChatAssistant;
