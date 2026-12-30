const API = import.meta.env.VITE_API_URL || (window.location.hostname === 'localhost' ? 'http://localhost:5000/api/snippets' : '/api/snippets');

async function request(url, options) {
  const res = await fetch(url, options);
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).message || 'Request failed');
  return res.json();
}

export const getSnippets = (params = {}) => {
  const qs = new URLSearchParams(params).toString();
  return request(`${API}${qs ? `?${qs}` : ''}`);
};

export const getSnippetById = (id) => request(`${API}/${id}`);

export const createSnippet = (data) =>
  request(API, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });

export const updateSnippet = (id, data) =>
  request(`${API}/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) });

export const deleteSnippet = (id) => request(`${API}/${id}`, { method: 'DELETE' });

export const toggleFavorite = (id) => request(`${API}/${id}/favorite`, { method: 'PATCH' });
export const toggleMemorized = (id) => request(`${API}/${id}/memorized`, { method: 'PATCH' });
export const recordCopy = (id) => request(`${API}/${id}/copy`, { method: 'PATCH' });
export const importSnippets = (items) =>
  request(`${API}/import`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(items) });

// Helper: detect unique {{PLACEHOLDER}} tokens in code
export const getPlaceholders = (code = '') => [...new Set([...code.matchAll(/\{\{([A-Z0-9_]+)\}\}/g)].map((m) => m[1]))];

// Helper: replace {{PLACEHOLDER}} with user input values
export const fillPlaceholders = (code = '', values = {}) =>
  code.replace(/\{\{([A-Z0-9_]+)\}\}/g, (match, key) => (values[key] ? values[key] : match));
