import React, { useState, useEffect, useRef } from 'react';
import { ShieldCheck } from 'lucide-react';
import Header from './components/Header';
import ChatMessage from './components/ChatMessage';
import ThinkingIndicator from './components/ThinkingIndicator';
import ErrorMessage from './components/ErrorMessage';
import ChatInput from './components/ChatInput';
import Footer from './components/Footer';
import HelpModal from './components/HelpModal';
import './App.css';

// Fixed System Prompt required by Backend API Contract
const SYSTEM_PROMPT = "You are CyberSecGPT, a specialized cybersecurity assistant. Give accurate, technically detailed answers, and point users to official standards/documentation when appropriate. Avoid unsupported claims.";

// Mock security response generator for standalone frontend testing when backend API is offline
const MOCK_RESPONSES = [
  "### Hardening SSH Server Configuration\n\nTo harden your OpenSSH server, apply the following controls in `/etc/ssh/sshd_config`:\n\n```bash\n# Disable root login and password authentication\nPermitRootLogin no\nPasswordAuthentication no\nPubkeyAuthentication yes\n\n# Enforce strict key algorithms & ciphers\nKexAlgorithms curve25519-sha256@libssh.org,diffie-hellman-group16-sha512\nCiphers chacha20-poly1305@openssh.com,aes256-gcm@openssh.com\n```\n\n> **Official Reference**: Refer to [NIST SP 800-123 (Guide to General Server Security)](https://csrc.nist.gov/) for complete enterprise baseline configurations.",
  "### Understanding Buffer Overflow Vulnerabilities\n\nA **Buffer Overflow** occurs when a program writes more data to a buffer than it was allocated to hold, corrupting adjacent memory space.\n\nKey mitigation strategies:\n- **ASLR** (Address Space Layout Randomization)\n- **DEP/NX** (Data Execution Prevention / No-Execute bit)\n- **Stack Canaries** (`-fstack-protector-strong` in GCC)\n- Using safe string functions (e.g. `strncpy` / `snprintf` instead of `strcpy` / `sprintf`).",
  "### Snort IDS Detection Rule for SQL Injection\n\nHere is a Snort 3 rule to detect basic SQL injection attempts in HTTP GET parameters:\n\n```snort\nalert http any any -> $HOME_NET any (\n    msg:\"EXPLOIT-KIT SQL Injection Attempt in URI\";\n    flow:to_server,established;\n    http_uri;\n    content:\"%27\", nocase;\n    content:\"OR\", distance 1, nocase;\n    pcre:\"/(\\x27|%27)\\s*(or|and)\\s*(\\x27|%27|\\d+=\\d+)/i\";\n    classtype:web-application-attack;\n    sid:1000001;\n    rev:1;\n)\n```"
];

export default function App() {
  // Visible messages array: [{ id, role: 'user' | 'assistant', content, timestamp }]
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  // Auto-scroll target ref
  const messagesEndRef = useRef(null);

  // Auto-scroll to latest message when history or loading state updates
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, error]);

  // Reset conversation to initial state
  const handleNewChat = () => {
    setMessages([]);
    setError(null);
    setIsLoading(false);
  };

  // Toggle between REST API mode and Demo Mode
  const handleToggleDemoMode = () => {
    setIsDemoMode((prev) => !prev);
    setError(null);
  };

  /**
   * Sends user prompt to API endpoint (or Demo Mode generator)
   */
  const handleSendMessage = async (userContent) => {
    if (!userContent.trim() || isLoading) return;

    const userTimestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg = {
      id: Date.now(),
      role: 'user',
      content: userContent,
      timestamp: userTimestamp
    };

    // Append user message immediately
    const updatedMessages = [...messages, userMsg];
    setMessages(updatedMessages);
    setError(null);
    setIsLoading(true);

    // Build payload per REST API Contract:
    // payload.messages[0] must always be the fixed SYSTEM_PROMPT
    const apiPayloadMessages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...updatedMessages.map((msg) => ({
        role: msg.role,
        content: msg.content
      }))
    ];

    if (isDemoMode) {
      // Simulated response in Demo Mode
      setTimeout(() => {
        const mockReply = MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)];
        const assistantMsg = {
          id: Date.now() + 1,
          role: 'assistant',
          content: mockReply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages((prev) => [...prev, assistantMsg]);
        setIsLoading(false);
      }, 1400);
      return;
    }

    // REST API call
    const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const endpoint = `${baseUrl.replace(/\/$/, '')}/api/chat`;

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ messages: apiPayloadMessages })
      });

      if (!response.ok) {
        throw new Error(`Server returned HTTP ${response.status} (${response.statusText})`);
      }

      const data = await response.json();
      
      if (!data || typeof data.response !== 'string') {
        throw new Error("Invalid API response format. Expected JSON object with 'response' string.");
      }

      const assistantMsg = {
        id: Date.now() + 1,
        role: 'assistant',
        content: data.response,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error("CyberSecGPT API Error:", err);
      setError(err.message || "Failed to reach CyberSecGPT backend REST API.");
    } finally {
      setIsLoading(false);
    }
  };

  // Handler to retry the last user query if an API error occurred
  const handleRetry = () => {
    const lastUserMessage = [...messages].reverse().find((m) => m.role === 'user');
    if (!lastUserMessage || isLoading) return;

    setError(null);
    setIsLoading(true);

    // Build payload from existing messages (don't re-add the user message)
    const apiPayloadMessages = [
      { role: 'system', content: SYSTEM_PROMPT },
      ...messages.map((msg) => ({
        role: msg.role,
        content: msg.content
      }))
    ];

    if (isDemoMode) {
      setTimeout(() => {
        const mockReply = MOCK_RESPONSES[Math.floor(Math.random() * MOCK_RESPONSES.length)];
        const assistantMsg = {
          id: Date.now() + 1,
          role: 'assistant',
          content: mockReply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages((prev) => [...prev, assistantMsg]);
        setIsLoading(false);
      }, 1400);
      return;
    }

    const baseUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';
    const endpoint = `${baseUrl.replace(/\/$/, '')}/api/chat`;

    (async () => {
      try {
        const response = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ messages: apiPayloadMessages })
        });

        if (!response.ok) {
          throw new Error(`Server returned HTTP ${response.status} (${response.statusText})`);
        }

        const data = await response.json();
        if (!data || typeof data.response !== 'string') {
          throw new Error("Invalid API response format. Expected JSON object with 'response' string.");
        }

        const assistantMsg = {
          id: Date.now() + 1,
          role: 'assistant',
          content: data.response,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };
        setMessages((prev) => [...prev, assistantMsg]);
      } catch (err) {
        console.error("CyberSecGPT API Error:", err);
        setError(err.message || "Failed to reach CyberSecGPT backend REST API.");
      } finally {
        setIsLoading(false);
      }
    })();
  };

  return (
    <div className="app-layout">
      <Header 
        onNewChat={handleNewChat} 
        isDemoMode={isDemoMode}
        onToggleDemoMode={handleToggleDemoMode}
        messageCount={messages.length}
        onOpenHelp={() => setIsHelpOpen(true)}
      />

      <main className="chat-viewport">
        {messages.length === 0 && (
          <div className="welcome-banner">
            <div className="welcome-shield">
              <span className="welcome-glow"></span>
              <ShieldCheck size={36} className="welcome-shield-icon" />
            </div>
            <h2>CyberSecGPT Terminal</h2>
            <p>
              Fine-tuned <strong>TinyLlama-1.1B</strong> cybersecurity model ready. Select a suggested inquiry below or enter your prompt to begin threat analysis, code auditing, or security hardening guidance.
            </p>
          </div>
        )}

        <div className="messages-history">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} message={msg} />
          ))}

          {isLoading && <ThinkingIndicator />}

          {error && (
            <ErrorMessage 
              error={error} 
              onRetry={handleRetry} 
              onEnableDemoMode={() => {
                setIsDemoMode(true);
                handleRetry();
              }}
            />
          )}

          <div ref={messagesEndRef} />
        </div>
      </main>

      <ChatInput 
        onSendMessage={handleSendMessage} 
        isLoading={isLoading}
        showQuickPrompts={messages.length === 0}
      />

      <Footer />

      <HelpModal 
        isOpen={isHelpOpen} 
        onClose={() => setIsHelpOpen(false)} 
      />
    </div>
  );
}
