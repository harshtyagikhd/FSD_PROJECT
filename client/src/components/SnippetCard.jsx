import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus, oneLight } from 'react-syntax-highlighter/dist/esm/styles/prism';

export default function SnippetCard({ snippet, theme }) {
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
    </article>
  );
}
