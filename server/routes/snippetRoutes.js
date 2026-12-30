import express from 'express';
import Snippet from '../models/Snippet.js';

const router = express.Router();

// GET all snippets with search, language, subject, and favorite filters
router.get('/', async (req, res) => {
  try {
    const { search, lang, subject, favorite, sort } = req.query;
    const filter = {};

    if (lang && lang !== 'All') filter.language = lang;
    if (subject && subject !== 'All') filter.subject = subject;
    if (favorite === 'true') filter.isFavorite = true;
    if (search) {
      const rx = new RegExp(search, 'i');
      filter.$or = [{ title: rx }, { description: rx }, { code: rx }, { tags: rx }];
    }

    let order = { isFavorite: -1, createdAt: -1 };
    if (sort === 'popular') order = { copies: -1, createdAt: -1 };
    if (sort === 'newest') order = { createdAt: -1 };

    const snippets = await Snippet.find(filter).sort(order);
    res.json(snippets);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

export default router;
