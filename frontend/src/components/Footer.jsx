import React from 'react';
import { ShieldAlert } from 'lucide-react';
import './Footer.css';

/**
 * Footer component
 * Displays persistent security disclaimer text as mandated by system requirements.
 */
export default function Footer() {
  return (
    <footer className="cyber-footer">
      <div className="footer-content">
        <ShieldAlert size={13} className="footer-disclaimer-icon" />
        <span>
          CyberSecGPT is an educational tool. Verify critical guidance against official security standards and documentation.
        </span>
      </div>
    </footer>
  );
}
