import React from 'react';
import { ShieldAlert, Cpu } from 'lucide-react';
import './ThinkingIndicator.css';

/**
 * ThinkingIndicator component
 * Visual feedback displayed while CyberSecGPT is processing the prompt.
 */
export default function ThinkingIndicator() {
  return (
    <div className="message-row assistant-row thinking-row">
      <div className="avatar-wrapper">
        <div className="avatar assistant-avatar thinking-avatar">
          <ShieldAlert size={16} />
        </div>
      </div>

      <div className="bubble-container">
        <div className="sender-meta">
          <span className="sender-name">CyberSecGPT</span>
          <span className="thinking-status">
            <Cpu size={12} className="spin-icon" />
            Analyzing Security Context...
          </span>
        </div>

        <div className="chat-bubble assistant-bubble thinking-bubble">
          <div className="dots-container">
            <span className="dot dot-1"></span>
            <span className="dot dot-2"></span>
            <span className="dot dot-3"></span>
          </div>
          <span className="thinking-text">Generating response...</span>
          <div className="scan-bar"></div>
        </div>
      </div>
    </div>
  );
}
