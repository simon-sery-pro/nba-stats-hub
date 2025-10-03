import { Router } from 'express';
import pool from '../config/database';
import { requireAuth } from '../middleware/auth';

const router = Router();

// Get user profile
router.get('/profile', requireAuth, async (req, res) => {
  try {
    const userId = (req.user as any).id;

    const userResult = await pool.query(
      'SELECT id, email, name, avatar_url, created_at FROM users WHERE id = $1',
      [userId]
    );

    const prefsResult = await pool.query(
      'SELECT favorite_teams, favorite_players, theme, notifications_enabled FROM user_preferences WHERE user_id = $1',
      [userId]
    );

    res.json({
      user: userResult.rows[0],
      preferences: prefsResult.rows[0] || {},
    });
  } catch (error) {
    console.error('Error fetching user profile:', error);
    res.status(500).json({ error: 'Failed to fetch profile' });
  }
});

// Update user preferences
router.put('/preferences', requireAuth, async (req, res) => {
  try {
    const userId = (req.user as any).id;
    const { favorite_teams, favorite_players, theme, notifications_enabled } = req.body;

    const result = await pool.query(
      `INSERT INTO user_preferences (user_id, favorite_teams, favorite_players, theme, notifications_enabled)
       VALUES ($1, $2, $3, $4, $5)
       ON CONFLICT (user_id)
       DO UPDATE SET
         favorite_teams = COALESCE($2, user_preferences.favorite_teams),
         favorite_players = COALESCE($3, user_preferences.favorite_players),
         theme = COALESCE($4, user_preferences.theme),
         notifications_enabled = COALESCE($5, user_preferences.notifications_enabled),
         updated_at = CURRENT_TIMESTAMP
       RETURNING *`,
      [userId, favorite_teams, favorite_players, theme, notifications_enabled]
    );

    res.json({ preferences: result.rows[0] });
  } catch (error) {
    console.error('Error updating preferences:', error);
    res.status(500).json({ error: 'Failed to update preferences' });
  }
});

// Add favorite team
router.post('/favorites/teams/:teamAbbr', requireAuth, async (req, res) => {
  try {
    const userId = (req.user as any).id;
    const { teamAbbr } = req.params;

    await pool.query(
      `INSERT INTO user_preferences (user_id, favorite_teams)
       VALUES ($1, ARRAY[$2]::TEXT[])
       ON CONFLICT (user_id)
       DO UPDATE SET favorite_teams = array_append(user_preferences.favorite_teams, $2)
       WHERE NOT ($2 = ANY(user_preferences.favorite_teams))`,
      [userId, teamAbbr]
    );

    res.json({ message: 'Team added to favorites' });
  } catch (error) {
    console.error('Error adding favorite team:', error);
    res.status(500).json({ error: 'Failed to add favorite team' });
  }
});

// Remove favorite team
router.delete('/favorites/teams/:teamAbbr', requireAuth, async (req, res) => {
  try {
    const userId = (req.user as any).id;
    const { teamAbbr } = req.params;

    await pool.query(
      `UPDATE user_preferences
       SET favorite_teams = array_remove(favorite_teams, $2)
       WHERE user_id = $1`,
      [userId, teamAbbr]
    );

    res.json({ message: 'Team removed from favorites' });
  } catch (error) {
    console.error('Error removing favorite team:', error);
    res.status(500).json({ error: 'Failed to remove favorite team' });
  }
});

// Add favorite player
router.post('/favorites/players/:playerId', requireAuth, async (req, res) => {
  try {
    const userId = (req.user as any).id;
    const { playerId } = req.params;

    await pool.query(
      `INSERT INTO user_preferences (user_id, favorite_players)
       VALUES ($1, ARRAY[$2]::TEXT[])
       ON CONFLICT (user_id)
       DO UPDATE SET favorite_players = array_append(user_preferences.favorite_players, $2)
       WHERE NOT ($2 = ANY(user_preferences.favorite_players))`,
      [userId, playerId]
    );

    res.json({ message: 'Player added to favorites' });
  } catch (error) {
    console.error('Error adding favorite player:', error);
    res.status(500).json({ error: 'Failed to add favorite player' });
  }
});

// Remove favorite player
router.delete('/favorites/players/:playerId', requireAuth, async (req, res) => {
  try {
    const userId = (req.user as any).id;
    const { playerId } = req.params;

    await pool.query(
      `UPDATE user_preferences
       SET favorite_players = array_remove(favorite_players, $2)
       WHERE user_id = $1`,
      [userId, playerId]
    );

    res.json({ message: 'Player removed from favorites' });
  } catch (error) {
    console.error('Error removing favorite player:', error);
    res.status(500).json({ error: 'Failed to remove favorite player' });
  }
});

export default router;
