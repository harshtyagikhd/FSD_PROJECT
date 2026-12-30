import 'dotenv/config';
import mongoose from 'mongoose';
import Snippet from './models/Snippet.js';

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/codesnipDB';

const starterSnippets = [
{
    title: 'Express Server Starter',
    language: 'javascript',
    subject: 'FSD Lab',
    tags: ['express', 'node', 'backend', 'starter'],
    description: 'Minimal Node + Express API server with CORS and JSON parsing.',
    isFavorite: true,
    copies: 14,
    code: `import express from 'express';
import cors from 'cors';

const app = express();
const PORT = process.env.PORT || {{PORT}};

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ message: '{{APP_NAME}} is running!' }));

app.listen(PORT, () => console.log(\`Server on http://localhost:\${PORT}\`));`,
  },
  {
    title: 'Mongoose Connect & Model',
    language: 'javascript',
    subject: 'FSD Lab',
    tags: ['mongodb', 'mongoose', 'schema', 'database'],
    description: 'Connect to MongoDB and define a simple Mongoose schema/model.',
    isFavorite: true,
    copies: 11,
    code: `import mongoose from 'mongoose';

await mongoose.connect('mongodb://127.0.0.1:27017/{{DB_NAME}}');
console.log('MongoDB Connected');

const {{MODEL_VAR}}Schema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model('{{MODEL}}', {{MODEL_VAR}}Schema);`,
  },
  {
    title: 'Express REST CRUD Routes',
    language: 'javascript',
    subject: 'FSD Lab',
    tags: ['rest', 'crud', 'express', 'api'],
    description: 'Standard GET, POST, PUT, DELETE routes for any Mongoose model.',
    isFavorite: true,
    copies: 18,
    code: `app.get('/{{ROUTE}}', async (req, res) => {
  res.json(await {{MODEL}}.find());
});

app.post('/{{ROUTE}}', async (req, res) => {
  const item = await {{MODEL}}.create(req.body);
  res.status(201).json(item);
});

app.put('/{{ROUTE}}/:id', async (req, res) => {
  const item = await {{MODEL}}.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!item) return res.status(404).json({ message: 'Not found' });
  res.json(item);
});

app.delete('/{{ROUTE}}/:id', async (req, res) => {
  await {{MODEL}}.findByIdAndDelete(req.params.id);
  res.json({ message: 'Deleted successfully' });
});`,
  },
  {
    title: 'React Fetch Data (useEffect)',
    language: 'javascript',
    subject: 'Web UI',
    tags: ['react', 'hooks', 'fetch', 'api'],
    description: 'Fetch JSON data on mount with loading and error handling.',
    isFavorite: false,
    copies: 9,
    code: `import { useEffect, useState } from 'react';

export function useFetchData() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('{{API_URL}}')
      .then((res) => res.json())
      .then((json) => setData(json))
      .finally(() => setLoading(false));
  }, []);

  return { data, loading };
}`,
  },
  {
    title: 'React Live Search Filter',
    language: 'javascript',
    subject: 'Web UI',
    tags: ['react', 'search', 'filter', 'state'],
    description: 'Case-insensitive real-time search filter over any list.',
    isFavorite: false,
    copies: 7,
    code: `const [query, setQuery] = useState('');

const filtered = items.filter((item) =>
  item.{{FIELD}}.toLowerCase().includes(query.toLowerCase())
);

return (
  <>
    <input
      value={query}
      onChange={(e) => setQuery(e.target.value)}
      placeholder="Search..."
    />
    {filtered.map((item) => <div key={item.id}>{item.{{FIELD}}}</div>)}
  </>
);`,
  },
];

async function seed() {
  try {
    await mongoose.connect(MONGODB_URI);
    await Snippet.deleteMany({});
    await Snippet.insertMany(starterSnippets);
    console.log(`Seeded ${starterSnippets.length} commonly used snippets!`);
  } catch (err) {
    console.error('Seed failed:', err.message);
  } finally {
    await mongoose.disconnect();
  }
}

seed();
