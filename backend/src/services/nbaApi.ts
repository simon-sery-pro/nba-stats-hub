import axios, { AxiosInstance } from 'axios';

const NBA_API_BASE_URL = process.env.NBA_API_BASE_URL || 'https://api.server.nbaapi.com';

class NBAApiService {
  private api: AxiosInstance;

  constructor() {
    this.api = axios.create({
      baseURL: NBA_API_BASE_URL,
      timeout: 10000,
      headers: {
        'Content-Type': 'application/json',
      },
    });
  }

  /**
   * Get games with optional filters
   */
  async getGames(params?: {
    date?: string;
    team?: string;
    gameId?: string;
    isPlayoff?: boolean;
    page?: number;
    pageSize?: number;
    sortBy?: string;
    ascending?: boolean;
    include?: string;
  }) {
    try {
      const response = await this.api.get('/api/games', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching games:', error);
      throw error;
    }
  }

  /**
   * Get player advanced stats
   */
  async getPlayerAdvancedStats(params?: {
    season?: number;
    team?: string;
    playerId?: string;
    page?: number;
    pageSize?: number;
    sortBy?: string;
    ascending?: boolean;
    isPlayoff?: boolean;
  }) {
    try {
      const response = await this.api.get('/api/playeradvancedstats', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching player advanced stats:', error);
      throw error;
    }
  }

  /**
   * Get player shot chart data
   */
  async getPlayerShotChart(params?: {
    playerId?: string;
    season?: number;
    team?: string;
    gameId?: string;
    page?: number;
    pageSize?: number;
  }) {
    try {
      const response = await this.api.get('/api/playershotchart', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching player shot chart:', error);
      throw error;
    }
  }

  /**
   * Get player totals
   */
  async getPlayerTotals(params?: {
    season?: number;
    team?: string;
    playerId?: string;
    page?: number;
    pageSize?: number;
    sortBy?: string;
    ascending?: boolean;
    isPlayoff?: boolean;
  }) {
    try {
      const response = await this.api.get('/api/playertotals', { params });
      return response.data;
    } catch (error) {
      console.error('Error fetching player totals:', error);
      throw error;
    }
  }

  /**
   * Get today's games
   */
  async getTodayGames() {
    const today = new Date().toISOString().split('T')[0];
    return this.getGames({ date: today });
  }

  /**
   * Get team schedule
   */
  async getTeamSchedule(team: string, season?: number) {
    return this.getGames({ team, pageSize: 100 });
  }

  /**
   * Get player stats for current season
   */
  async getPlayerSeasonStats(playerId: string, season?: number) {
    return this.getPlayerTotals({ playerId, season });
  }
}

export default new NBAApiService();
