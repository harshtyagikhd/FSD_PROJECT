import { Code2, Plus } from 'lucide-react';

export default function Navbar({ onNew }) {
  return (
    <header className="navbar">
      <a href="/" className="brand">
        <span className="brand-icon"><Code2 size={20} /></span>
        <div>
          <h1>CodeSnip</h1>
          <p>Smart Reusable Code Vault &bull; CSE-21</p>
        </div>
      </a>
      <div className="nav-actions">
        <button className="btn btn-primary" onClick={onNew}>
          <Plus size={16} /> <span>New Snippet</span>
        </button>
      </div>
    </header>
  );
}
