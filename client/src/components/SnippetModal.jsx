import { useState, useEffect } from 'react';
import { X } from 'lucide-react';

export default function SnippetModal({ initial, onClose, onSave }) {
  const [form, setForm] = useState({ title: '', language: 'javascript', description: '', code: '' });

  useEffect(() => {
    if (initial) {
      setForm({
        title: initial.title || '',
        language: initial.language || 'javascript',
        description: initial.description || '',
        code: initial.code || '',
      });
    }
  }, [initial]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>{initial ? 'Edit Snippet' : 'Add New Snippet'}</h2>
          <button className="icon-btn" onClick={onClose}><X size={18} /></button>
        </div>
        <form onSubmit={handleSubmit} className="modal-form">
          <label>Title *</label>
          <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <label>Code *</label>
          <textarea required rows={8} value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} />
          <div className="modal-actions">
            <button type="button" className="btn btn-ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">{initial ? 'Update Snippet' : 'Save Snippet'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}
