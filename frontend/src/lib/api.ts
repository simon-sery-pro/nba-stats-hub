import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

export const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Auth API
export const authApi = {
  getCurrentUser: () => api.get('/auth/me'),
  logout: () => api.post('/auth/logout'),
};

// User API
export const userApi = {
  getProfile: () => api.get('/api/users/profile'),
  updatePreferences: (data: any) => api.put('/api/users/preferences', data),
  addFavoriteTeam: (teamAbbr: string) => api.post(`/api/users/favorites/teams/${teamAbbr}`),
  removeFavoriteTeam: (teamAbbr: string) => api.delete(`/api/users/favorites/teams/${teamAbbr}`),
  addFavoritePlayer: (playerId: string) => api.post(`/api/users/favorites/players/${playerId}`),
  removeFavoritePlayer: (playerId: string) => api.delete(`/api/users/favorites/players/${playerId}`),
};

// NBA API
export const nbaApi = {
  getGames: (params?: any) => api.get('/api/nba/games', { params }),
  getTodayGames: () => api.get('/api/nba/games/today'),
  getTeamSchedule: (team: string, season?: number) =>
    api.get(`/api/nba/teams/${team}/schedule`, { params: { season } }),
  getPlayerAdvancedStats: (params?: any) => api.get('/api/nba/players/advanced-stats', { params }),
  getPlayerTotals: (params?: any) => api.get('/api/nba/players/totals', { params }),
  getPlayerShotChart: (params?: any) => api.get('/api/nba/players/shot-chart', { params }),
  getPlayerSeasonStats: (playerId: string, season?: number) =>
    api.get(`/api/nba/players/${playerId}/stats`, { params: { season } }),
};
