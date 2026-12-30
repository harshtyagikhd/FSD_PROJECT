import { useEffect, useState } from 'react';
import Navbar from './components/Navbar.jsx';
import SnippetCard from './components/SnippetCard.jsx';
import { getSnippets } from './api.js';

export default function App() {
  const [snippets, setSnippets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    getSnippets()
      .then(setSnippets)
      .catch(() => setError('Cannot reach API. Make sure backend server & MongoDB are running.'))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="app">
      <Navbar onNew={() => {}} />
      <main className="container">
        {error && <div className="error-box">{error}</div>}
        {loading ? (
          <p className="empty-state">Loading snippets...</p>
        ) : (
          <section className="grid">
            {snippets.map((snippet) => (
              <SnippetCard key={snippet._id} snippet={snippet} theme="dark" />
            ))}
          </section>
        )}
      </main>
    </div>
  );
}
