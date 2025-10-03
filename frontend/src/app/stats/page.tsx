'use client';

import { useEffect, useState } from 'react';
import { TrendingUp, Filter } from 'lucide-react';
import StatsTable from '@/components/StatsTable';
import ProtectedRoute from '@/components/ProtectedRoute';
import { nbaApi } from '@/lib/api';

export default function StatsPage() {
  return (
    <ProtectedRoute>
      <StatsPageContent />
    </ProtectedRoute>
  );
}

function StatsPageContent() {
  const [stats, setStats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTeam, setSelectedTeam] = useState('');
  const [season, setSeason] = useState(new Date().getFullYear());
  const [sortBy, setSortBy] = useState('points');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const params: any = { page, pageSize: 20, season, sortBy, ascending: false };
        if (selectedTeam) params.team = selectedTeam;

        const response = await nbaApi.getPlayerTotals(params);
        setStats(response.data?.data || []);
      } catch (error) {
        console.error('Error fetching stats:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchStats();
  }, [selectedTeam, season, sortBy, page]);

  const columns = [
    {
      key: 'playerName',
      label: 'Joueur',
      render: (value: any) => <span className="font-semibold text-white">{value}</span>,
    },
    { key: 'team', label: 'Équipe' },
    { key: 'gamesPlayed', label: 'MJ' },
    { key: 'points', label: 'PTS' },
    { key: 'rebounds', label: 'REB' },
    { key: 'assists', label: 'AST' },
    { key: 'steals', label: 'INT' },
    { key: 'blocks', label: 'BLK' },
    {
      key: 'fieldGoalPct',
      label: 'FG%',
      render: (value: any) => value ? `${(value * 100).toFixed(1)}%` : 'N/A',
    },
    {
      key: 'threePointPct',
      label: '3P%',
      render: (value: any) => value ? `${(value * 100).toFixed(1)}%` : 'N/A',
    },
    {
      key: 'freeThrowPct',
      label: 'FT%',
      render: (value: any) => value ? `${(value * 100).toFixed(1)}%` : 'N/A',
    },
  ];

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <TrendingUp className="h-10 w-10 text-green-400" />
            Statistiques des joueurs
          </h1>
          <p className="text-slate-400">Analysez les performances des joueurs en détail</p>
        </div>

        {/* Filters */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 shadow-xl border border-slate-700 mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <Filter className="h-5 w-5 text-green-400" />
            <h2 className="text-xl font-bold text-white">Filtres et tri</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Team Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Équipe</label>
              <select
                value={selectedTeam}
                onChange={(e) => {
                  setSelectedTeam(e.target.value);
                  setPage(1);
                }}
                className="w-full bg-slate-700 text-white rounded-lg px-4 py-2 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="">Toutes les équipes</option>
                <option value="LAL">Los Angeles Lakers</option>
                <option value="GSW">Golden State Warriors</option>
                <option value="BOS">Boston Celtics</option>
                <option value="MIA">Miami Heat</option>
                <option value="MIL">Milwaukee Bucks</option>
                {/* Add more teams */}
              </select>
            </div>

            {/* Season Filter */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Saison</label>
              <select
                value={season}
                onChange={(e) => {
                  setSeason(parseInt(e.target.value));
                  setPage(1);
                }}
                className="w-full bg-slate-700 text-white rounded-lg px-4 py-2 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value={2025}>2024-2025</option>
                <option value={2024}>2023-2024</option>
                <option value={2023}>2022-2023</option>
                <option value={2022}>2021-2022</option>
              </select>
            </div>

            {/* Sort By */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Trier par</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full bg-slate-700 text-white rounded-lg px-4 py-2 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="points">Points</option>
                <option value="rebounds">Rebonds</option>
                <option value="assists">Passes décisives</option>
                <option value="steals">Interceptions</option>
                <option value="blocks">Contres</option>
                <option value="fieldGoalPct">% tirs réussis</option>
                <option value="threePointPct">% 3 points</option>
              </select>
            </div>
          </div>
        </div>

        {/* Stats Table */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-green-500"></div>
          </div>
        ) : (
          <>
            <StatsTable data={stats} columns={columns} />

            {/* Pagination */}
            <div className="flex items-center justify-center space-x-4 mt-8">
              <button
                onClick={() => setPage(p => Math.max(1, p - 1))}
                disabled={page === 1}
                className="bg-slate-700 text-white px-6 py-3 rounded-lg hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Précédent
              </button>
              <span className="text-white font-medium">Page {page}</span>
              <button
                onClick={() => setPage(p => p + 1)}
                disabled={stats.length < 20}
                className="bg-slate-700 text-white px-6 py-3 rounded-lg hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Suivant
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
