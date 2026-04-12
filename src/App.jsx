import React, { useState } from 'react';
import './App.css';
import Chatbot from './components/Chatbot';
import Assistant from './components/Assistant';

function App() {
  const [apiKey, setApiKey] = useState('');
  const [inputKey, setInputKey] = useState('');
  const [activeTab, setActiveTab] = useState('chatbot');

  const handleSaveKey = (e) => {
    e.preventDefault();
    if (inputKey.trim()) {
      setApiKey(inputKey.trim());
    }
  };

  const handleClearKey = () => {
    setApiKey('');
    setInputKey('');
  };

  return (
    <div className="app">
      <header className="app-header">
        <div className="header-content">
          <div className="logo">
            <span className="logo-icon">⚡</span>
            <span className="logo-text">StackEval AI</span>
          </div>
          <p className="header-subtitle">AI Chatbot &amp; Assistant powered by OpenAI</p>
        </div>
      </header>

      <main className="app-main">
        {!apiKey ? (
          <div className="api-key-section">
            <div className="api-key-card">
              <h2>🔑 Enter Your OpenAI API Key</h2>
              <p className="api-key-description">
                To use the AI Chatbot and Assistant, you need an OpenAI API key.
                Your key is stored only in your browser session and never sent to any server
                other than OpenAI.
              </p>
              <form onSubmit={handleSaveKey} className="api-key-form">
                <input
                  type="password"
                  className="api-key-input"
                  placeholder="sk-..."
                  value={inputKey}
                  onChange={(e) => setInputKey(e.target.value)}
                  autoComplete="off"
                  spellCheck="false"
                />
                <button type="submit" className="btn btn-primary" disabled={!inputKey.trim()}>
                  Start Using AI
                </button>
              </form>
              <p className="api-key-hint">
                Don't have an API key?{' '}
                <a
                  href="https://platform.openai.com/api-keys"
                  target="_blank"
                  rel="noreferrer"
                >
                  Get one from OpenAI →
                </a>
              </p>
            </div>
          </div>
        ) : (
          <div className="dashboard">
            <div className="api-key-status">
              <span className="status-dot"></span>
              <span>API key active</span>
              <button onClick={handleClearKey} className="btn btn-ghost btn-sm">
                Change Key
              </button>
            </div>

            <div className="tabs">
              <button
                className={`tab ${activeTab === 'chatbot' ? 'tab-active' : ''}`}
                onClick={() => setActiveTab('chatbot')}
              >
                💬 AI Chatbot
              </button>
              <button
                className={`tab ${activeTab === 'assistant' ? 'tab-active' : ''}`}
                onClick={() => setActiveTab('assistant')}
              >
                🤖 AI Assistant
              </button>
            </div>

            <div className="tab-content">
              {activeTab === 'chatbot' && <Chatbot apiKey={apiKey} />}
              {activeTab === 'assistant' && <Assistant apiKey={apiKey} />}
            </div>
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>StackEval AI &mdash; Powered by OpenAI GPT-4o</p>
      </footer>
    </div>
  );
}

export default App;
