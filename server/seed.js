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
