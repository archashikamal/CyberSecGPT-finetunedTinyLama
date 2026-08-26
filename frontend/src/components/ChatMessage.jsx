import React, { useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { User, ShieldAlert, Copy, Check, Terminal } from 'lucide-react';
import './ChatMessage.css';

/**
 * Custom CodeBlock component with language label & Copy functionality
 */
const CodeBlock = ({ children, className }) => {
  const [copied, setCopied] = useState(false);
  const match = /language-(\w+)/.exec(className || '');
  const language = match ? match[1] : 'code';
  const codeText = String(children).replace(/\n$/, '');

  const handleCopy = () => {
    navigator.clipboard.writeText(codeText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="code-block-wrapper">
      <div className="code-block-header">
        <span className="code-lang">
          <Terminal size={12} />
          {language}
        </span>
        <button 
          className={`copy-code-btn ${copied ? 'copied' : ''}`}
          onClick={handleCopy}
          title="Copy code to clipboard"
        >
          {copied ? (
            <>
              <Check size={12} /> Copied
            </>
          ) : (
            <>
              <Copy size={12} /> Copy
            </>
          )}
        </button>
      </div>
      <pre className="code-content">
        <code>{children}</code>
      </pre>
    </div>
  );
};

/**
 * ChatMessage component
 * Displays user and assistant messages with markdown support & SOC visual styling.
 */
export default function ChatMessage({ message }) {
  const isUser = message.role === 'user';

  return (
    <div className={`message-row ${isUser ? 'user-row' : 'assistant-row'}`}>
      <div className="avatar-wrapper">
        {isUser ? (
          <div className="avatar user-avatar" title="User">
            <User size={16} />
          </div>
        ) : (
          <div className="avatar assistant-avatar" title="CyberSecGPT Assistant">
            <ShieldAlert size={16} />
          </div>
        )}
      </div>

      <div className="bubble-container">
        <div className="sender-meta">
          <span className="sender-name">
            {isUser ? 'You' : 'CyberSecGPT'}
          </span>
          <span className="timestamp">
            {message.timestamp || new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
        </div>

        <div className={`chat-bubble ${isUser ? 'user-bubble' : 'assistant-bubble'}`}>
          {isUser ? (
            <div className="user-text-content">{message.content}</div>
          ) : (
            <div className="markdown-body">
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  code({ node, className, children, ...props }) {
                    // In react-markdown v10+, code blocks have a className like 'language-*'
                    // Inline code has no className and is not inside a <pre> tag
                    const hasLangClass = /language-(\w+)/.test(className || '');
                    if (!hasLangClass) {
                      return <code className="inline-code" {...props}>{children}</code>;
                    }
                    return (
                      <CodeBlock className={className}>
                        {children}
                      </CodeBlock>
                    );
                  }
                }}
              >
                {message.content}
              </ReactMarkdown>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
