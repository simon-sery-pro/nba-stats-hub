'use client';

import { useEffect, useState } from 'react';
import { BarChart3, Filter } from 'lucide-react';
import StatsTable from '@/components/StatsTable';
import ProtectedRoute from '@/components/ProtectedRoute';
import { nbaApi } from '@/lib/api';

export default function AdvancedStatsPage() {
  return (
    <ProtectedRoute>
      <AdvancedStatsPageContent />
    </ProtectedRoute>
  );
}

function AdvancedStatsPageContent() {
  const [stats, setStats] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTeam, setSelectedTeam] = useState('');
  const [season, setSeason] = useState(new Date().getFullYear());
  const [sortBy, setSortBy] = useState('winShares');
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchStats = async () => {
      setLoading(true);
      try {
        const params: any = { page, pageSize: 20, season, sortBy, ascending: false };
        if (selectedTeam) params.team = selectedTeam;

        const response = await nbaApi.getPlayerAdvancedStats(params);
        setStats(response.data?.data || []);
      } catch (error) {
        console.error('Error fetching advanced stats:', error);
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
    {
      key: 'per',
      label: 'PER',
      render: (value: any) => value ? value.toFixed(1) : 'N/A',
    },
    {
      key: 'trueShootingPct',
      label: 'TS%',
      render: (value: any) => value ? `${(value * 100).toFixed(1)}%` : 'N/A',
    },
    {
      key: 'usageRate',
      label: 'USG%',
      render: (value: any) => value ? `${(value * 100).toFixed(1)}%` : 'N/A',
    },
    {
      key: 'offensiveRating',
      label: 'ORtg',
      render: (value: any) => value ? value.toFixed(1) : 'N/A',
    },
    {
      key: 'defensiveRating',
      label: 'DRtg',
      render: (value: any) => value ? value.toFixed(1) : 'N/A',
    },
    {
      key: 'winShares',
      label: 'WS',
      render: (value: any) => value ? value.toFixed(1) : 'N/A',
    },
    {
      key: 'boxPlusMinus',
      label: 'BPM',
      render: (value: any) => value ? value.toFixed(1) : 'N/A',
    },
    {
      key: 'valueOverReplacement',
      label: 'VORP',
      render: (value: any) => value ? value.toFixed(1) : 'N/A',
    },
  ];

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <BarChart3 className="h-10 w-10 text-blue-400" />
            Statistiques avancées
          </h1>
          <p className="text-slate-400">Analysez les métriques avancées des joueurs NBA</p>
        </div>

        {/* Info Box */}
        <div className="bg-gradient-to-br from-blue-800/50 to-purple-800/50 rounded-xl p-6 shadow-xl border border-blue-700/50 mb-8">
          <h3 className="text-lg font-bold text-white mb-2">📊 À propos des statistiques avancées</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-blue-100">
            <div><strong>PER:</strong> Player Efficiency Rating</div>
            <div><strong>TS%:</strong> True Shooting Percentage</div>
            <div><strong>USG%:</strong> Usage Rate</div>
            <div><strong>ORtg:</strong> Offensive Rating</div>
            <div><strong>DRtg:</strong> Defensive Rating</div>
            <div><strong>WS:</strong> Win Shares</div>
            <div><strong>BPM:</strong> Box Plus/Minus</div>
            <div><strong>VORP:</strong> Value Over Replacement Player</div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 shadow-xl border border-slate-700 mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <Filter className="h-5 w-5 text-blue-400" />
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
                className="w-full bg-slate-700 text-white rounded-lg px-4 py-2 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                className="w-full bg-slate-700 text-white rounded-lg px-4 py-2 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                className="w-full bg-slate-700 text-white rounded-lg px-4 py-2 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="winShares">Win Shares</option>
                <option value="per">PER</option>
                <option value="trueShootingPct">TS%</option>
                <option value="usageRate">Usage Rate</option>
                <option value="boxPlusMinus">BPM</option>
                <option value="valueOverReplacement">VORP</option>
              </select>
            </div>
          </div>
        </div>

        {/* Stats Table */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500"></div>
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
