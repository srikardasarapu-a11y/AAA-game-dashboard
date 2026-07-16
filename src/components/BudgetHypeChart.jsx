import React, { useState } from 'react';
import { ResponsiveContainer, ScatterChart, Scatter, XAxis, YAxis, Tooltip, Cell, ReferenceLine } from 'recharts';
import { DollarSign, Flame, Info } from 'lucide-react';

export default function BudgetHypeChart({ games, onGameSelect }) {
  const [excludeGTA, setExcludeGTA] = useState(true);

  // Filter out games that don't have budgets or hype scores
  const chartData = games
    .filter(g => g.budget && g.hypeScore)
    .filter(g => !excludeGTA || g.id !== 'gta-6');

  // Format budget text
  const formatBudget = (val) => {
    if (val >= 1000) return `$${(val / 1000).toFixed(1)}B`;
    return `$${val}M`;
  };

  // Custom Tooltip component
  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      const data = payload[0].payload;
      return (
        <div className="glass-card rounded-xl p-4 border border-purple-500/30 shadow-2xl max-w-xs animate-fade-in text-left">
          <div className="flex items-center gap-2.5 mb-2">
            <div className={`w-3.5 h-3.5 rounded-full bg-gradient-to-r ${data.coverColor} shadow-[0_0_8px_rgba(168,85,247,0.6)]`} />
            <span className="font-bold text-white text-sm tracking-tight">{data.name}</span>
          </div>
          
          <div className="space-y-1.5 text-xs text-slate-300">
            <div className="flex justify-between gap-4">
              <span className="text-slate-400">Developer:</span>
              <span className="font-medium">{data.developer}</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-slate-400">Est. Budget:</span>
              <span className="font-medium text-amber-400">${data.budget}M</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-slate-400">Hype Score:</span>
              <span className="font-medium text-cyan-400">{data.hypeScore}/100</span>
            </div>
            <div className="flex justify-between gap-4">
              <span className="text-slate-400">Engine:</span>
              <span className="font-medium text-slate-400">{data.engine}</span>
            </div>
          </div>
          <div className="mt-3 pt-2 border-t border-slate-800 text-[10px] text-purple-400 font-bold text-center uppercase tracking-widest cursor-pointer">
            Click Point for Details
          </div>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="glass-card rounded-2xl p-6 border border-purple-500/10 shadow-lg relative flex flex-col h-full">
      {/* Chart Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3 mb-6">
        <div>
          <h3 className="text-lg font-bold text-white tracking-tight flex items-center">
            Budget vs. Hype Matrix
            <span className="ml-2 text-xs font-semibold text-cyan-400 bg-cyan-950/40 border border-cyan-800/30 px-2 py-0.5 rounded">
              Recharts Scatter
            </span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Compare production budgets (Y) against community search & hype index (X).
          </p>
        </div>

        {/* Exclude GTA Toggle */}
        <div className="flex items-center gap-2">
          <label className="text-xs text-slate-400 cursor-pointer select-none" htmlFor="exclude-toggle">
            Exclude GTA VI (Outlier)
          </label>
          <button
            id="exclude-toggle"
            onClick={() => setExcludeGTA(!excludeGTA)}
            className={`relative inline-flex h-5 w-10 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
              excludeGTA ? 'bg-purple-600' : 'bg-slate-800'
            }`}
          >
            <span
              className={`pointer-events-none inline-block h-4 w-4 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${
                excludeGTA ? 'translate-x-5' : 'translate-x-0'
              }`}
            />
          </button>
        </div>
      </div>

      {/* Main Scatter Chart */}
      <div className="flex-grow min-h-[300px] w-full relative">
        <ResponsiveContainer width="100%" height={320}>
          <ScatterChart margin={{ top: 10, right: 30, bottom: 20, left: 10 }}>
            {/* Grid references */}
            <XAxis 
              type="number" 
              dataKey="hypeScore" 
              name="Hype Score" 
              domain={[60, 105]} 
              stroke="#64748b" 
              fontSize={10}
              tickLine={false}
              axisLine={false}
              label={{ value: 'Hype Score / Search Index', position: 'bottom', offset: 0, fill: '#94a3b8', fontSize: 11, fontWeight: 'bold' }}
            />
            <YAxis 
              type="number" 
              dataKey="budget" 
              name="Budget" 
              domain={['auto', 'auto']} 
              stroke="#64748b" 
              fontSize={10}
              tickLine={false}
              axisLine={false}
              tickFormatter={formatBudget}
              label={{ value: 'Production Budget (USD)', angle: -90, position: 'insideLeft', offset: -5, fill: '#94a3b8', fontSize: 11, fontWeight: 'bold' }}
            />
            
            <Tooltip content={<CustomTooltip />} cursor={{ strokeDasharray: '3 3', stroke: 'rgba(168, 85, 247, 0.4)' }} />
            
            {/* Median Hype Indicator */}
            <ReferenceLine x={85} stroke="rgba(6, 182, 212, 0.2)" strokeDasharray="3 3" label={{ value: 'High Interest', fill: '#06b6d4', fontSize: 8, position: 'top' }} />

            <Scatter 
              name="AAA Games" 
              data={chartData} 
              onClick={(node) => onGameSelect(node.payload)}
              className="cursor-pointer"
            >
              {chartData.map((entry, index) => (
                <Cell 
                  key={`cell-${index}`} 
                  fill={`url(#grad-${entry.id})`}
                  stroke="rgba(255,255,255,0.15)"
                  strokeWidth={1}
                  className="hover:stroke-purple-400 hover:stroke-2 transition-all duration-300 transform"
                  style={{ filter: 'drop-shadow(0 0 8px rgba(147, 51, 234, 0.3))' }}
                  r={10}
                />
              ))}
            </Scatter>

            {/* Custom SVG Gradients definition for scatter dots */}
            <defs>
              {chartData.map((entry) => {
                // Parse standard tailwind gradient classes (from-... to-...) into SVG gradient values
                // E.g., 'from-purple-800 to-cyan-900'
                const colors = entry.coverColor.split(' ');
                let stop1 = '#a855f7'; // Purple fallback
                let stop2 = '#06b6d4'; // Cyan fallback

                if (colors.includes('from-fuchsia-600')) { stop1 = '#c084fc'; stop2 = '#f59e0b'; }
                else if (colors.includes('from-amber-600')) { stop1 = '#f59e0b'; stop2 = '#0ea5e9'; }
                else if (colors.includes('from-stone-900')) { stop1 = '#44403c'; stop2 = '#065f46'; }
                else if (colors.includes('from-red-800')) { stop1 = '#ef4444'; stop2 = '#000000'; }
                else if (colors.includes('from-yellow-600')) { stop1 = '#eab308'; stop2 = '#7f1d1d'; }
                else if (colors.includes('from-emerald-700')) { stop1 = '#10b981'; stop2 = '#18181b'; }
                else if (colors.includes('from-neutral-900')) { stop1 = '#404040'; stop2 = '#78350f'; }
                else if (colors.includes('from-cyan-900')) { stop1 = '#0891b2'; stop2 = '#000000'; }
                else if (colors.includes('from-teal-850')) { stop1 = '#0d9488'; stop2 = '#312e81'; }
                else if (colors.includes('from-orange-600')) { stop1 = '#ea580c'; stop2 = '#1c1917'; }
                else if (colors.includes('from-indigo-850')) { stop1 = '#4f46e5'; stop2 = '#881337'; }
                else if (colors.includes('from-blue-900')) { stop1 = '#2563eb'; stop2 = '#0f172a'; }

                return (
                  <radialGradient id={`grad-${entry.id}`} key={`grad-${entry.id}`} cx="30%" cy="30%" r="70%">
                    <stop offset="0%" stopColor={stop1} />
                    <stop offset="100%" stopColor={stop2} />
                  </radialGradient>
                );
              })}
            </defs>
          </ScatterChart>
        </ResponsiveContainer>
      </div>

      {/* Chart Footer Info */}
      <div className="mt-4 p-3 bg-slate-950/40 border border-slate-900 rounded-xl flex items-start gap-2 text-[10px] text-slate-400">
        <Info className="w-3.5 h-3.5 text-purple-400 shrink-0 mt-0.5" />
        <div>
          <span className="font-bold text-slate-300 block uppercase">Understanding the Grid</span>
          Games in the <strong className="text-cyan-400">bottom-right quadrant</strong> have high hype relative to their production cost (excellent organic interest). Games in the <strong className="text-purple-400">top-right</strong> are massive high-risk megaprojects like GTA VI.
        </div>
      </div>
    </div>
  );
}
