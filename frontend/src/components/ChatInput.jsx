import React, { useState, useRef, useEffect } from 'react';
import { Send, CornerDownLeft, Shield, Sparkles } from 'lucide-react';
import './ChatInput.css';

/**
 * Quick prompt suggestions to jumpstart conversation
 */
const QUICK_PROMPTS = [
  "In which situations would legitimate service tickets exhibit suspicious characteristics?",
  "How would you combine statistical anomaly detection with rule-based signatures to enhance visibility into Lead Hunter Role in Hypothesis Formulation, and where might conflicts arise?",
  "Describe an approach to harden Network Traffic Baselining and Outlier Analysis while maintaining strict regulatory compliance (e.g., GDPR, HIPAA) while minimizing false positives?",
  "Why would you validate countermeasures for credential guard and virtualization-based security (vbs) while maintaining strict regulatory compliance (e.g., GDPR, HIPAA) while minimizing false positives?"
];

/**
 * ChatInput component
 * Sticky input container supporting auto-height textarea, key shortcuts, disabled states,
 * and quick security prompts.
 */
export default function ChatInput({ onSendMessage, isLoading, showQuickPrompts }) {
  const [text, setText] = useState('');
  const textareaRef = useRef(null);

  // Auto-resize textarea based on text content height
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 180)}px`;
    }
  }, [text]);

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    if (!text.trim() || isLoading) return;
    
    onSendMessage(text);
    setText('');
    
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleQuickPromptClick = (promptText) => {
    if (isLoading) return;
    onSendMessage(promptText);
  };

  return (
    <div className="chat-input-wrapper">
      {/* Quick Prompts Bar shown when chat history is empty */}
      {showQuickPrompts && (
        <div className="quick-prompts-container">
          <div className="quick-prompts-header">
            <Sparkles size={14} className="prompt-sparkle" />
            <span>Suggested Cybersecurity Inquiries</span>
          </div>
          <div className="quick-prompts-grid">
            {QUICK_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                className="quick-prompt-chip"
                onClick={() => handleQuickPromptClick(prompt)}
                disabled={isLoading}
              >
                <Shield size={13} className="chip-icon" />
                <span>{prompt}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      <form className="chat-input-form" onSubmit={handleSubmit}>
        <div className={`textarea-container ${isLoading ? 'disabled' : ''}`}>
          <textarea
            ref={textareaRef}
            className="chat-textarea"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={isLoading ? "CyberSecGPT is analyzing your inquiry..." : "Ask CyberSecGPT about security standards, vulnerabilities, exploit analysis..."}
            rows={1}
            disabled={isLoading}
          />

          <button
            type="submit"
            className={`send-button ${text.trim() && !isLoading ? 'active' : ''}`}
            disabled={!text.trim() || isLoading}
            title={isLoading ? "Waiting for response..." : "Send message (Enter)"}
          >
            <Send size={18} />
          </button>
        </div>

        <div className="input-footer-hint">
          <span className="hint-item">
            <CornerDownLeft size={11} /> <strong>Enter</strong> to send
          </span>
          <span className="hint-divider">•</span>
          <span className="hint-item">
            <strong>Shift + Enter</strong> for new line
          </span>
        </div>
      </form>
    </div>
  );
}
