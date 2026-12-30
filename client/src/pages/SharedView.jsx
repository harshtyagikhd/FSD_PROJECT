import { useEffect, useState } from 'react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { ArrowLeft } from 'lucide-react';
import { getSnippetById } from '../api.js';

export default function SharedView({ id }) {
  const [snippet, setSnippet] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getSnippetById(id)
      .then(setSnippet)
      .catch(() => setError('Snippet not found or deleted.'));
  }, [id]);

  if (error) {
    return (
      <main className="shared-page">
        <p>{error}</p>
        <a href="/" className="btn btn-primary"><ArrowLeft size={15} /> Back to CodeSnip</a>
      </main>
    );
  }
  if (!snippet) return <main className="shared-page"><p>Loading snippet...</p></main>;

  return (
    <main className="shared-page">
      <a href="/" className="back-link"><ArrowLeft size={15} /> Back to Vault</a>
      <div className="snippet-card">
        <div className="badge-row">
          <span className="badge lang-badge">{snippet.language}</span>
          <span className="badge subject-badge">{snippet.subject}</span>
        </div>
        <h2>{snippet.title}</h2>
        <SyntaxHighlighter language={snippet.language} style={vscDarkPlus} customStyle={{ borderRadius: '8px' }}>
          {snippet.code}
        </SyntaxHighlighter>
      </div>
    </main>
  );
}
