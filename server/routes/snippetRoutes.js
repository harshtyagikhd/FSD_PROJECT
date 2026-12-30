import express from 'express';
import Snippet from '../models/Snippet.js';

const router = express.Router();

// GET all snippets
router.get('/', async (req, res) => {
  try {
    const snippets = await Snippet.find().sort({ createdAt: -1 });
    res.json(snippets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
