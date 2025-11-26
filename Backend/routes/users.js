import express from 'express';
import bcrypt from 'bcrypt';
import pool from '../db.js';

const router = express.Router();

// ==================== REGISTER ====================
router.post('/register', async (req, res, next) => {
  try {
    const { fullname, email, password, role = 'citizen' } = req.body;

    // Check required fields
    if (!fullname || !email || !password) {
      return res.status(400).json({ error: 'Fullname, email, and password are required' });
    }

    // Check if email already exists
    const [existing] = await pool.execute('SELECT * FROM users WHERE email=?', [email]);
    if (existing.length) return res.status(400).json({ error: 'Email already registered' });

    // Hash password
    const hashed = await bcrypt.hash(password, 10);

    // Insert user into DB
    const [result] = await pool.execute(
      'INSERT INTO users (fullname, email, password, role, created_at) VALUES (?,?,?,?,NOW())',
      [fullname, email, hashed, role]
    );

    res.status(201).json({
      message: 'Registration successful',
      user: { id: result.insertId, fullname, email, role }
    });
  } catch(err) {
    next(err);
  }
});

// ==================== LOGIN ====================
router.post('/login', async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // Check required fields
    if (!email || !password) return res.status(400).json({ error: 'Email and password are required' });

    // Find user by email
    const [users] = await pool.execute('SELECT * FROM users WHERE email=?', [email]);
    if (!users.length) return res.status(401).json({ error: 'Invalid email or password' });

    const user = users[0];

    // Compare password
    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ error: 'Invalid email or password' });

    // Successful login
    res.json({
      message: 'Login successful',
      user: {
        id: user.id,
        fullname: user.fullname,
        email: user.email,
        role: user.role
      }
    });
  } catch(err) {
    next(err);
  }
});

export default router;
  