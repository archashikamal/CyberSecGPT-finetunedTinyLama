import React from 'react';
import { ShieldCheck, RotateCcw, Cpu, Radio, HelpCircle } from 'lucide-react';
import './Header.css';

/**
 * Header component for CyberSecGPT
 * Displays application title, cybersecurity tagline, model details, status indicator,
 * help button, and new chat action.
 */
export default function Header({ onNewChat, isDemoMode, onToggleDemoMode, messageCount, onOpenHelp }) {
  return (
    <header className="cyber-header">
      <div className="header-brand">
        <div className="brand-icon-wrapper">
          <ShieldCheck className="brand-icon" size={26} />
          <span className="icon-glow"></span>
        </div>
        <div className="brand-text">
          <div className="title-row">
            <h1 className="brand-title">CyberSecGPT</h1>
            <span className="version-tag">v1.1B</span>
          </div>
          <p className="brand-tagline">
            Enterprise Cybersecurity Assistant — Fine-tuned TinyLlama
          </p>
        </div>
      </div>

      <div className="header-meta">
        <button 
          className="help-btn"
          onClick={onOpenHelp}
          title="What can CyberSecGPT help with?"
        >
          <HelpCircle size={15} className="help-icon" />
          <span>What can I ask?</span>
        </button>

        <div className="model-badge">
          <Cpu size={14} className="badge-icon" />
          <span>TinyLlama-1.1B</span>
        </div>

        <button 
          className={`status-pill ${isDemoMode ? 'demo' : 'live'}`}
          onClick={onToggleDemoMode}
          title="Click to toggle between REST API Endpoint and Simulated Demo Mode"
        >
          <Radio size={12} className="pulse-icon" />
          <span>{isDemoMode ? 'Demo Mode' : 'REST API Live'}</span>
        </button>

        <button 
          className="new-chat-btn"
          onClick={onNewChat}
          title="Reset conversation state back to system prompt"
        >
          <RotateCcw size={15} />
          <span>New Chat</span>
          {messageCount > 0 && <span className="chat-counter">{messageCount}</span>}
        </button>
      </div>
    </header>
  );
}
