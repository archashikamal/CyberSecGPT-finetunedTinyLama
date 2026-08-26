import React, { useEffect } from 'react';
import { X, HelpCircle, Info, ShieldCheck, Sparkles } from 'lucide-react';
import './HelpModal.css';

const TOPICS = [
  { name: 'ICS / OT & Industrial Control Systems Security', weight: 'high' },
  { name: 'Cloud & Container Security', weight: 'high' },
  { name: 'Network Security & Traffic Analysis', weight: 'high' },
  { name: 'Incident Response & Digital Forensics', weight: 'high' },
  { name: 'Malware & Ransomware Analysis', weight: 'medium' },
  { name: 'Compliance & Frameworks (NIST CSF, GDPR, HIPAA)', weight: 'medium' },
  { name: 'Cryptography & Key Management', weight: 'medium' },
  { name: 'Identity & Access (Active Directory, Kerberos, Credential Attacks)', weight: 'medium' },
  { name: 'Threat Hunting', weight: 'medium' },
  { name: 'Detection Engineering (SIEM, EDR, Detection Rules)', weight: 'standard' },
  { name: 'Red Team / Purple Team & Adversary Emulation', weight: 'standard' },
  { name: 'Social Engineering & Phishing', weight: 'standard' },
  { name: 'MITRE ATT&CK Technique Mapping', weight: 'standard' },
  { name: 'Zero Trust Architecture & Access Control', weight: 'standard' }
];

export default function HelpModal({ isOpen, onClose }) {
  // Close on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="help-modal-overlay" onClick={onClose}>
      <div className="help-modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="help-modal-header">
          <div className="modal-title-wrapper">
            <div className="modal-icon-badge">
              <HelpCircle size={20} className="badge-icon-cyan" />
            </div>
            <h2>What can CyberSecGPT help with?</h2>
          </div>
          <button className="close-modal-btn" onClick={onClose} title="Close (Esc)">
            <X size={18} />
          </button>
        </div>

        <div className="help-modal-body">
          <p className="help-intro">
            CyberSecGPT is fine-tuned on advanced, scenario-specific cybersecurity questions — the kind a SOC analyst, threat hunter, or security engineer would ask, not general introductory Q&A. It performs best on specific, technical questions rather than broad "explain X" requests.
          </p>

          <div className="topics-section">
            <div className="section-label">
              <Sparkles size={14} className="label-icon" />
              <span>Specialized Knowledge Domains</span>
            </div>
            <div className="topics-grid">
              {TOPICS.map((topic, idx) => (
                <div key={idx} className={`topic-tag weight-${topic.weight}`}>
                  <ShieldCheck size={13} className="topic-icon" />
                  <span>{topic.name}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="tip-callout">
            <div className="tip-icon-wrapper">
              <Info size={18} className="tip-icon" />
            </div>
            <div className="tip-text">
              <strong>Tip:</strong> For the most accurate answers, ask specific, scenario-based questions rather than general definitions — e.g. <em>"What defensive EDR policies block Golden Tickets?"</em> works better than <em>"What is a Golden Ticket attack?"</em>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
