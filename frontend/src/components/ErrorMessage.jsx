import React from 'react';
import { AlertTriangle, RefreshCw, Radio } from 'lucide-react';
import './ErrorMessage.css';

/**
 * ErrorMessage component
 * Prominently displays API / network connection issues with recovery actions.
 */
export default function ErrorMessage({ error, onRetry, onEnableDemoMode }) {
  return (
    <div className="error-card">
      <div className="error-header">
        <AlertTriangle className="error-icon" size={20} />
        <span className="error-title">API Connection Failure</span>
      </div>

      <p className="error-detail">{error}</p>

      <div className="error-hint">
        <span>Make sure your REST server is running at </span>
        <code>{import.meta.env.VITE_API_URL || 'http://localhost:5000'}</code>
        <span> and accepting <code>POST /api/chat</code> requests.</span>
      </div>

      <div className="error-actions">
        {onRetry && (
          <button className="error-btn retry-btn" onClick={onRetry}>
            <RefreshCw size={14} />
            <span>Retry Message</span>
          </button>
        )}
        
        {onEnableDemoMode && (
          <button className="error-btn demo-btn" onClick={onEnableDemoMode}>
            <Radio size={14} />
            <span>Switch to Demo Mode</span>
          </button>
        )}
      </div>
    </div>
  );
}
