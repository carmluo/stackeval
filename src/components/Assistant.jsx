import React, { useState } from 'react';
import './Assistant.css';

const ASSISTANT_MODES = [
  {
    id: 'code',
    label: '💻 Code Helper',
    icon: '💻',
    system:
      'You are an expert software engineer and code assistant. Help the user with code — writing, debugging, explaining, reviewing, and optimizing. Always include code in markdown code blocks. Be thorough and precise.',
    placeholder: 'Describe what you want to code, paste a bug, or ask for a code review...',
  },
  {
    id: 'write',
    label: '✍️ Writing Assistant',
    icon: '✍️',
    system:
      'You are a professional writing assistant. Help the user write, edit, improve, or summarize text. Match the tone and style they need. Be clear, concise, and creative.',
    placeholder: 'Paste your text to improve, or describe what you want to write...',
  },
  {
    id: 'explain',
    label: '📖 Explainer',
    icon: '📖',
    system:
      'You are an expert teacher. Explain concepts clearly and thoroughly, using analogies, examples, and step-by-step breakdowns. Adjust the depth based on what the user seems to need.',
    placeholder: 'Ask me to explain any concept, technology, or idea...',
  },
  {
    id: 'analyze',
    label: '🔍 Analyzer',
    icon: '🔍',
    system:
      'You are a sharp analytical assistant. Analyze data, text, arguments, or situations. Identify patterns, strengths, weaknesses, and insights. Provide structured, actionable analysis.',
    placeholder: 'Paste content to analyze, ask for pros/cons, or request a breakdown...',
  },
];

function Assistant({ apiKey }) {
  const [mode, setMode] = useState(ASSISTANT_MODES[0]);
  const [input, setInput] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [copied, setCopied] = useState(false);

  const handleRun = async () => {
    const trimmed = input.trim();
    if (!trimmed || loading) return;

    setLoading(true);
    setOutput('');
    setError('');

    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o',
          messages: [
            { role: 'system', content: mode.system },
            { role: 'user', content: trimmed },
          ],
          temperature: 0.6,
          max_tokens: 2048,
        }),
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error?.message || `API error: ${response.status}`);
      }

      const data = await response.json();
      if (!data.choices || data.choices.length === 0 || !data.choices[0].message) {
        throw new Error('Unexpected response format from API');
      }
      setOutput(data.choices[0].message.content);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      e.preventDefault();
      handleRun();
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(output).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {
      setError('Failed to copy to clipboard');
    });
  };

  const handleModeChange = (newMode) => {
    setMode(newMode);
    setOutput('');
    setError('');
  };

  return (
    <div className="assistant">
      <div className="assistant-header">
        <div className="assistant-title">
          <span className="assistant-icon">🤖</span>
          <div>
            <h3>AI Assistant</h3>
            <p>Specialized AI modes powered by GPT-4o</p>
          </div>
        </div>
      </div>

      <div className="mode-selector">
        {ASSISTANT_MODES.map((m) => (
          <button
            key={m.id}
            className={`mode-btn ${mode.id === m.id ? 'mode-active' : ''}`}
            onClick={() => handleModeChange(m)}
          >
            {m.label}
          </button>
        ))}
      </div>

      <div className="assistant-body">
        <div className="assistant-input-section">
          <label className="section-label">Your Request</label>
          <textarea
            className="assistant-input"
            placeholder={mode.placeholder}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={6}
            disabled={loading}
          />
          <div className="input-actions">
            <span className="hint">Ctrl+Enter to run</span>
            <button
              onClick={handleRun}
              className="btn btn-primary btn-run"
              disabled={!input.trim() || loading}
            >
              {loading ? (
                <span className="loading-text">
                  <span className="spinner"></span> Processing...
                </span>
              ) : (
                `Run ${mode.icon}`
              )}
            </button>
          </div>
        </div>

        {(output || error) && (
          <div className="assistant-output-section">
            <div className="output-header">
              <label className="section-label">AI Response</label>
              {output && (
                <button onClick={handleCopy} className="btn btn-ghost btn-sm">
                  {copied ? '✅ Copied!' : '📋 Copy'}
                </button>
              )}
            </div>
            {error ? (
              <div className="error-message">
                <span>⚠️</span> {error}
              </div>
            ) : (
              <div className="output-content">
                <pre className="output-text">{output}</pre>
              </div>
            )}
          </div>
        )}

        {!output && !error && !loading && (
          <div className="assistant-empty">
            <div className="empty-icon">{mode.icon}</div>
            <p>Enter your request above and click <strong>Run</strong> to get started.</p>
          </div>
        )}

        {loading && (
          <div className="assistant-loading">
            <div className="loading-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
            <p>AI is thinking...</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default Assistant;
