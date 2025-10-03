import { Router } from 'express';
import nbaApi from '../services/nbaApi';

const router = Router();

// Get games
router.get('/games', async (req, res) => {
  try {
    const data = await nbaApi.getGames(req.query as any);
    res.json(data);
  } catch (error) {
    console.error('Error fetching games:', error);
    res.status(500).json({ error: 'Failed to fetch games' });
  }
});

// Get today's games
router.get('/games/today', async (req, res) => {
  try {
    const data = await nbaApi.getTodayGames();
    res.json(data);
  } catch (error) {
    console.error('Error fetching today games:', error);
    res.status(500).json({ error: 'Failed to fetch today games' });
  }
});

// Get team schedule
router.get('/teams/:team/schedule', async (req, res) => {
  try {
    const { team } = req.params;
    const { season } = req.query;
    const data = await nbaApi.getTeamSchedule(team, season ? parseInt(season as string) : undefined);
    res.json(data);
  } catch (error) {
    console.error('Error fetching team schedule:', error);
    res.status(500).json({ error: 'Failed to fetch team schedule' });
  }
});

// Get player advanced stats
router.get('/players/advanced-stats', async (req, res) => {
  try {
    const data = await nbaApi.getPlayerAdvancedStats(req.query as any);
    res.json(data);
  } catch (error) {
    console.error('Error fetching player advanced stats:', error);
    res.status(500).json({ error: 'Failed to fetch player advanced stats' });
  }
});

// Get player totals
router.get('/players/totals', async (req, res) => {
  try {
    const data = await nbaApi.getPlayerTotals(req.query as any);
    res.json(data);
  } catch (error) {
    console.error('Error fetching player totals:', error);
    res.status(500).json({ error: 'Failed to fetch player totals' });
  }
});

// Get player shot chart
router.get('/players/shot-chart', async (req, res) => {
  try {
    const data = await nbaApi.getPlayerShotChart(req.query as any);
    res.json(data);
  } catch (error) {
    console.error('Error fetching player shot chart:', error);
    res.status(500).json({ error: 'Failed to fetch player shot chart' });
  }
});

// Get player season stats
router.get('/players/:playerId/stats', async (req, res) => {
  try {
    const { playerId } = req.params;
    const { season } = req.query;
    const data = await nbaApi.getPlayerSeasonStats(playerId, season ? parseInt(season as string) : undefined);
    res.json(data);
  } catch (error) {
    console.error('Error fetching player season stats:', error);
    res.status(500).json({ error: 'Failed to fetch player season stats' });
  }
});

export default router;
