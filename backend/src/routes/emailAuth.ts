import { Router } from 'express';
import bcrypt from 'bcrypt';
import pool from '../config/database';

const router = Router();

// Register with email/password
router.post('/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;

    // Validation
    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Email, password et nom requis' });
    }

    if (password.length < 8) {
      return res.status(400).json({ error: 'Le mot de passe doit contenir au moins 8 caractères' });
    }

    // Check if user already exists
    const existingUser = await pool.query(
      'SELECT * FROM users WHERE email = $1',
      [email.toLowerCase()]
    );

    if (existingUser.rows.length > 0) {
      return res.status(400).json({ error: 'Cet email est déjà utilisé' });
    }

    // Hash password
    const passwordHash = await bcrypt.hash(password, 10);

    // Create user
    const result = await pool.query(
      `INSERT INTO users (email, name, password_hash, auth_type, email_verified)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, email, name, created_at`,
      [email.toLowerCase(), name, passwordHash, 'email', true] // email_verified = true pour simplifier (pas d'email de vérification pour l'instant)
    );

    const user = result.rows[0];

    // Create default preferences
    await pool.query(
      `INSERT INTO user_preferences (user_id, favorite_teams, favorite_players)
       VALUES ($1, $2, $3)`,
      [user.id, [], []]
    );

    // Log the user in
    req.login(user, (err) => {
      if (err) {
        console.error('Login error:', err);
        return res.status(500).json({ error: 'Erreur lors de la connexion' });
      }
      res.json({ user, message: 'Inscription réussie' });
    });
  } catch (error) {
    console.error('Registration error:', error);
    res.status(500).json({ error: 'Erreur lors de l\'inscription' });
  }
});

// Login with email/password
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validation
    if (!email || !password) {
      return res.status(400).json({ error: 'Email et mot de passe requis' });
    }

    // Find user
    const result = await pool.query(
      'SELECT * FROM users WHERE email = $1 AND auth_type = $2',
      [email.toLowerCase(), 'email']
    );

    if (result.rows.length === 0) {
      return res.status(401).json({ error: 'Email ou mot de passe incorrect' });
    }

    const user = result.rows[0];

    // Check password
    const isValidPassword = await bcrypt.compare(password, user.password_hash);

    if (!isValidPassword) {
      return res.status(401).json({ error: 'Email ou mot de passe incorrect' });
    }

    // Log the user in
    req.login(user, (err) => {
      if (err) {
        console.error('Login error:', err);
        return res.status(500).json({ error: 'Erreur lors de la connexion' });
      }

      // Don't send password hash to client
      const { password_hash, ...userWithoutPassword } = user;
      res.json({ user: userWithoutPassword, message: 'Connexion réussie' });
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ error: 'Erreur lors de la connexion' });
  }
});

export default router;
