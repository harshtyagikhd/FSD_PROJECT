import { useEffect, useState } from 'react';
import { Search, Star } from 'lucide-react';
import Navbar from './components/Navbar.jsx';
import StatsBar from './components/StatsBar.jsx';
import SnippetCard from './components/SnippetCard.jsx';
import { getSnippets } from './api.js';

const LANGUAGES = ['All', 'javascript', 'cpp', 'python', 'sql', 'css', 'html', 'bash'];
const SUBJECTS = ['All', 'FSD Lab', 'DSA', 'DBMS', 'Web UI', 'Git & CLI', 'Exam Prep'];

export default function App() {
  const [snippets, setSnippets] = useState([]);
  const [allSnippets, setAllSnippets] = useState([]);
  const [search, setSearch] = useState('');
  const [lang, setLang] = useState('All');
  const [subject, setSubject] = useState('All');
  const [favOnly, setFavOnly] = useState(false);
  const [sort, setSort] = useState('default');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadData = async () => {
    try {
      setError('');
      const [filtered, all] = await Promise.all([
        getSnippets({ search, lang, subject, favorite: favOnly ? 'true' : '', sort }),
        getSnippets(),
      ]);
      setSnippets(filtered);
      setAllSnippets(all);
    } catch {
      setError('Cannot reach API. Make sure backend server & MongoDB are running.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(loadData, 150);
    return () => clearTimeout(timer);
  }, [search, lang, subject, favOnly, sort]);

  return (
    <div className="app">
      <Navbar onNew={() => {}} />
      <main className="container">
        <StatsBar allSnippets={allSnippets} />
        <section className="toolbar">
          <div className="search-box">
            <Search size={16} />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search title, tag, or code..." />
          </div>
          <select value={subject} onChange={(e) => setSubject(e.target.value)}>
            {SUBJECTS.map((s) => <option key={s} value={s}>Folder: {s}</option>)}
          </select>
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="default">Sort: Favorites first</option>
            <option value="popular">Sort: Most Copied</option>
            <option value="newest">Sort: Newest</option>
          </select>
          <button className={`btn btn-ghost ${favOnly ? 'fav-pill-active' : ''}`} onClick={() => setFavOnly((f) => !f)}>
            <Star size={14} fill={favOnly ? 'currentColor' : 'none'} /> Favorites
          </button>
        </section>
        <div className="pill-bar">
          {LANGUAGES.map((l) => (
            <button key={l} className={`pill ${lang === l ? 'active' : ''}`} onClick={() => setLang(l)}>{l}</button>
          ))}
        </div>
        {error && <div className="error-box">{error}</div>}
        {loading ? <p className="empty-state">Loading snippets...</p> : (
          <section className="grid">
            {snippets.map((snippet) => <SnippetCard key={snippet._id} snippet={snippet} theme="dark" />)}
          </section>
        )}
      </main>
    </div>
  );
}
