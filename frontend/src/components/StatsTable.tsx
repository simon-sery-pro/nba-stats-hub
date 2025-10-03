'use client';

import { cn } from '@/lib/utils';

interface StatsTableProps {
  data: any[];
  columns: {
    key: string;
    label: string;
    render?: (value: any, row: any) => React.ReactNode;
  }[];
  className?: string;
}

export default function StatsTable({ data, columns, className }: StatsTableProps) {
  return (
    <div className={cn('bg-slate-800 rounded-xl shadow-xl overflow-hidden border border-slate-700', className)}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gradient-to-r from-blue-900 to-purple-900">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-6 py-4 text-left text-xs font-semibold text-white uppercase tracking-wider"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-700">
            {data.map((row, index) => (
              <tr
                key={index}
                className="hover:bg-slate-700/50 transition-colors duration-150"
              >
                {columns.map((column) => (
                  <td key={column.key} className="px-6 py-4 text-sm text-slate-300">
                    {column.render ? column.render(row[column.key], row) : row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {data.length === 0 && (
        <div className="text-center py-12 text-slate-400">
          <p>Aucune donnée disponible</p>
        </div>
      )}
    </div>
  );
}
