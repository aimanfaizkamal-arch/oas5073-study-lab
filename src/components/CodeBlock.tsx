import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CodeBlockProps {
  label: string;
  code: string;
  consoleOutput?: string;
}

export function CodeBlock({ label, code, consoleOutput }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="section-stack">
      <div className="code-block">
        <div className="code-block__bar">
          <span className="code-block__label">{label}</span>
          <button type="button" className="code-copy-btn" onClick={handleCopy}>
            {copied ? <Check size={14} aria-hidden="true" /> : <Copy size={14} aria-hidden="true" />}
            <span>{copied ? 'Copied' : 'Copy Python'}</span>
          </button>
        </div>
        <pre className="code-block__pre">
          <code>{code}</code>
        </pre>
      </div>
      {consoleOutput ? (
        <div className="console-block">
          <div className="console-block__bar">Verified Python 3.11 output</div>
          <pre className="console-block__pre">
            <code>{consoleOutput}</code>
          </pre>
        </div>
      ) : null}
    </div>
  );
}
