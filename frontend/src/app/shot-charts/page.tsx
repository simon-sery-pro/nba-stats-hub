'use client';

import { useEffect, useState } from 'react';
import { Target, Filter, Search } from 'lucide-react';
import ProtectedRoute from '@/components/ProtectedRoute';
import { nbaApi } from '@/lib/api';

export default function ShotChartsPage() {
  return (
    <ProtectedRoute>
      <ShotChartsPageContent />
    </ProtectedRoute>
  );
}

function ShotChartsPageContent() {
  const [shotData, setShotData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [playerId, setPlayerId] = useState('');
  const [season, setSeason] = useState(new Date().getFullYear());
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchShotData = async () => {
      setLoading(true);
      try {
        const params: any = { page, pageSize: 100, season };
        if (playerId) params.playerId = playerId;

        const response = await nbaApi.getPlayerShotChart(params);
        setShotData(response.data?.data || []);
      } catch (error) {
        console.error('Error fetching shot chart data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchShotData();
  }, [playerId, season, page]);

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2 flex items-center gap-3">
            <Target className="h-10 w-10 text-orange-400" />
            Shot Charts
          </h1>
          <p className="text-slate-400">Visualisez les tentatives de tirs des joueurs</p>
        </div>

        {/* Filters */}
        <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 shadow-xl border border-slate-700 mb-8">
          <div className="flex items-center space-x-3 mb-4">
            <Filter className="h-5 w-5 text-orange-400" />
            <h2 className="text-xl font-bold text-white">Filtres</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Player Search */}
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">
                ID du joueur
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-400" />
                <input
                  type="text"
                  placeholder="Ex: jamesle01, curryst01..."
                  value={playerId}
                  onChange={(e) => {
                    setPlayerId(e.target.value);
                    setPage(1);
                  }}
                  className="w-full bg-slate-700 text-white rounded-lg pl-10 pr-4 py-2 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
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
                className="w-full bg-slate-700 text-white rounded-lg px-4 py-2 border border-slate-600 focus:outline-none focus:ring-2 focus:ring-orange-500"
              >
                <option value={2025}>2024-2025</option>
                <option value={2024}>2023-2024</option>
                <option value={2023}>2022-2023</option>
                <option value={2022}>2021-2022</option>
              </select>
            </div>
          </div>
        </div>

        {/* Shot Data */}
        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
          </div>
        ) : shotData.length > 0 ? (
          <>
            {/* Shot Chart Visualization Placeholder */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-8 shadow-xl border border-slate-700 mb-8">
              <div className="text-center">
                <div className="w-full h-[600px] bg-slate-900 rounded-lg border-2 border-slate-700 flex items-center justify-center mb-6">
                  <div className="text-center">
                    <Target className="h-24 w-24 text-orange-400 mx-auto mb-4" />
                    <p className="text-2xl text-slate-400 mb-2">Visualisation du terrain</p>
                    <p className="text-slate-500">
                      {shotData.length} tirs enregistrés pour cette sélection
                    </p>
                  </div>
                </div>

                {/* Stats Summary */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
                    <p className="text-sm text-slate-400 mb-1">Total tirs</p>
                    <p className="text-3xl font-bold text-white">{shotData.length}</p>
                  </div>
                  <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
                    <p className="text-sm text-slate-400 mb-1">Tirs réussis</p>
                    <p className="text-3xl font-bold text-green-400">
                      {shotData.filter(s => s.shotMade).length}
                    </p>
                  </div>
                  <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
                    <p className="text-sm text-slate-400 mb-1">Tirs ratés</p>
                    <p className="text-3xl font-bold text-red-400">
                      {shotData.filter(s => !s.shotMade).length}
                    </p>
                  </div>
                  <div className="bg-slate-800 rounded-lg p-4 border border-slate-700">
                    <p className="text-sm text-slate-400 mb-1">Pourcentage</p>
                    <p className="text-3xl font-bold text-blue-400">
                      {((shotData.filter(s => s.shotMade).length / shotData.length) * 100).toFixed(1)}%
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Shot List */}
            <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl p-6 shadow-xl border border-slate-700">
              <h3 className="text-xl font-bold text-white mb-4">Liste des tirs</h3>
              <div className="space-y-2 max-h-[400px] overflow-y-auto">
                {shotData.slice(0, 50).map((shot, index) => (
                  <div
                    key={index}
                    className="bg-slate-700/50 rounded-lg p-3 flex items-center justify-between hover:bg-slate-700 transition-colors"
                  >
                    <div className="flex items-center space-x-3">
                      <div
                        className={`w-3 h-3 rounded-full ${
                          shot.shotMade ? 'bg-green-400' : 'bg-red-400'
                        }`}
                      />
                      <span className="text-white">{shot.shotType || 'Tir'}</span>
                    </div>
                    <div className="text-slate-400 text-sm">
                      Distance: {shot.shotDistance || 'N/A'} ft
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="bg-slate-800 rounded-xl p-12 text-center border border-slate-700">
            <Target className="h-16 w-16 text-slate-600 mx-auto mb-4" />
            <p className="text-xl text-slate-400 mb-2">Aucune donnée de tir disponible</p>
            <p className="text-slate-500">Entrez un ID de joueur pour voir ses tentatives de tir</p>
          </div>
        )}

        {/* Pagination */}
        {shotData.length > 0 && (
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
              disabled={shotData.length < 100}
              className="bg-slate-700 text-white px-6 py-3 rounded-lg hover:bg-slate-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Suivant
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
