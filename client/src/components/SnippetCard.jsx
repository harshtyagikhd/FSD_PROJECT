import { useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus, oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { Copy, Check, FileCode, Download, Share2 } from 'lucide-react';
import { downloadAsFile } from '../api.js';

export default function SnippetCard({ snippet, theme, onCopy, onToast }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async (asMarkdown = false) => {
    const text = asMarkdown ? `\`\`\`${snippet.language}\n${snippet.code}\n\`\`\`` : snippet.code;
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
    onCopy?.(snippet._id);
    onToast?.(asMarkdown ? 'Copied as Markdown!' : 'Code copied!');
  };

  const handleShare = async () => {
    await navigator.clipboard.writeText(`${window.location.origin}/s/${snippet._id}`);
    onToast?.('Share link copied!');
  };

  return (
    <article className="snippet-card">
      <div className="card-top">
        <div>
          <div className="badge-row">
            <span className="badge lang-badge">{snippet.language}</span>
            <span className="badge subject-badge">{snippet.subject}</span>
          </div>
          <h3>{snippet.title}</h3>
          {snippet.description && <p className="card-desc">{snippet.description}</p>}
        </div>
      </div>
      <SyntaxHighlighter
        language={snippet.language}
        style={theme === 'dark' ? vscDarkPlus : oneLight}
        customStyle={{ margin: 0, borderRadius: '8px', fontSize: '12.5px', maxHeight: '260px' }}
      >
        {snippet.code}
      </SyntaxHighlighter>
      <div className="card-footer">
        <span className="copy-stat">{snippet.copies || 0} copies</span>
        <div className="card-actions">
          <button className="btn btn-sm btn-primary" onClick={() => handleCopy(false)}>
            {copied ? <Check size={14} /> : <Copy size={14} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
          <button className="icon-btn" onClick={() => handleCopy(true)} title="Copy as Markdown">
            <FileCode size={15} />
          </button>
          <button className="icon-btn" onClick={() => downloadAsFile(snippet, snippet.code)} title="Download file">
            <Download size={15} />
          </button>
          <button className="icon-btn" onClick={handleShare} title="Copy share link">
            <Share2 size={15} />
          </button>
        </div>
      </div>
    </article>
  );
}
