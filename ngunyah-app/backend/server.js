import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import db from './db/database.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static images from frontend public folder
app.use('/images', express.static(path.join(__dirname, '..', 'frontend', 'public', 'images')));

// ============ API ROUTES ============

// GET /api/categories — list of food categories
app.get('/api/categories', (req, res) => {
  try {
    const categories = db.prepare(`
      SELECT DISTINCT category, COUNT(*) as count 
      FROM restaurants 
      GROUP BY category 
      ORDER BY category
    `).all();
    
    const categoryImages = {
      'Warteg': '/images/warteg.png',
      'Soto': '/images/soto.png',
      'Bakso': '/images/bakso.png',
      'Mie Ayam': '/images/mie_ayam.png',
      'Nasi Padang': '/images/nasi_padang.png',
      'Seafood': '/images/seafood.png'
    };

    const result = categories.map(c => ({
      ...c,
      image_url: categoryImages[c.category] || '/images/warteg.png'
    }));

    res.json(result);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/restaurants — list all with filter by category
app.get('/api/restaurants', (req, res) => {
  try {
    const { category, search, sort } = req.query;
    let query = 'SELECT * FROM restaurants';
    const params = [];
    const conditions = [];

    if (category) {
      conditions.push('category = ?');
      params.push(category);
    }

    if (search) {
      conditions.push('(name LIKE ? OR category LIKE ? OR area LIKE ?)');
      const searchTerm = `%${search}%`;
      params.push(searchTerm, searchTerm, searchTerm);
    }

    if (conditions.length > 0) {
      query += ' WHERE ' + conditions.join(' AND ');
    }

    if (sort === 'rating') {
      query += ' ORDER BY rating DESC';
    } else if (sort === 'distance') {
      query += ' ORDER BY distance_km ASC';
    } else if (sort === 'price') {
      query += ' ORDER BY price_min ASC';
    } else {
      query += ' ORDER BY rating DESC';
    }

    const restaurants = db.prepare(query).all(...params);
    res.json(restaurants);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/restaurants/:id — single restaurant with menu items
app.get('/api/restaurants/:id', (req, res) => {
  try {
    const { id } = req.params;
    const restaurant = db.prepare('SELECT * FROM restaurants WHERE id = ?').get(id);
    
    if (!restaurant) {
      return res.status(404).json({ error: 'Restaurant not found' });
    }

    const menuItems = db.prepare('SELECT * FROM menu_items WHERE restaurant_id = ?').all(id);
    
    res.json({ ...restaurant, menu_items: menuItems });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/quiz — fetch 10 random quiz questions
app.get('/api/quiz', (req, res) => {
  try {
    const questions = db.prepare('SELECT * FROM quiz_questions ORDER BY RANDOM() LIMIT 10').all();
    // Don't send correct_answer to frontend for integrity
    const safeQuestions = questions.map(({ correct_answer, explanation, ...q }) => q);
    res.json(safeQuestions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/quiz/submit — submit answers, return score
app.post('/api/quiz/submit', (req, res) => {
  try {
    const { answers } = req.body; // Array of { question_id, selected_answer }
    
    if (!answers || !Array.isArray(answers)) {
      return res.status(400).json({ error: 'Invalid answers format' });
    }

    let correct = 0;
    const results = [];

    for (const answer of answers) {
      const question = db.prepare('SELECT * FROM quiz_questions WHERE id = ?').get(answer.question_id);
      if (question) {
        const isCorrect = question.correct_answer === answer.selected_answer;
        if (isCorrect) correct++;
        results.push({
          question_id: answer.question_id,
          selected_answer: answer.selected_answer,
          correct_answer: question.correct_answer,
          is_correct: isCorrect,
          explanation: question.explanation
        });
      }
    }

    res.json({
      total: answers.length,
      correct,
      score: Math.round((correct / answers.length) * 100),
      results
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ============ AUTH ROUTES ============

// POST /api/register — daftar akun baru
app.post('/api/register', (req, res) => {
  try {
    const { nama, email, password } = req.body;
    if (!nama || !email || !password) {
      return res.status(400).json({ error: 'Nama, email, dan password wajib diisi.' });
    }
    const existing = db.prepare('SELECT id FROM users WHERE email = ?').get(email);
    if (existing) {
      return res.status(409).json({ error: 'Email sudah terdaftar.' });
    }
    const result = db.prepare('INSERT INTO users (nama, email, password) VALUES (?, ?, ?)').run(nama, email, password);
    res.json({ success: true, user: { id: result.lastInsertRowid, nama, email } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/login — masuk akun
app.post('/api/login', (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Email dan password wajib diisi.' });
    }
    const user = db.prepare('SELECT * FROM users WHERE email = ? AND password = ?').get(email, password);
    if (!user) {
      return res.status(401).json({ error: 'Email atau password salah.' });
    }
    res.json({ success: true, user: { id: user.id, nama: user.nama, email: user.email } });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Start server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`🍜 Ngunyah di Depok API running on http://127.0.0.1:${PORT}`);
});
