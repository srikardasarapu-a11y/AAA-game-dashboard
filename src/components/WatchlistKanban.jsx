import React, { useState } from 'react';
import { Calendar, Trash2, ShieldAlert } from 'lucide-react';

export default function WatchlistKanban({ watchlist, onMoveGame, onRemoveFromWatchlist }) {
  const [dragOverCol, setDragOverCol] = useState(null);

  const columns = [
    { id: 'Interested', title: 'Interested', accent: 'border-purple-500/30 text-purple-400 bg-purple-500/5' },
    { id: 'Day One Purchase', title: 'Day One Purchase', accent: 'border-cyan-500/30 text-cyan-400 bg-cyan-500/5' },
    { id: 'Wait for Sale', title: 'Wait for Sale', accent: 'border-amber-500/30 text-amber-400 bg-amber-500/5' }
  ];

  const handleDragStart = (e, gameId) => {
    e.dataTransfer.setData('text/plain', gameId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e, colId) => {
    e.preventDefault();
    if (dragOverCol !== colId) {
      setDragOverCol(colId);
    }
  };

  const handleDragLeave = () => {
    setDragOverCol(null);
  };

  const handleDrop = (e, targetColId) => {
    e.preventDefault();
    setDragOverCol(null);
    const gameId = e.dataTransfer.getData('text/plain');
    if (gameId) {
      onMoveGame(gameId, targetColId);
    }
  };

  return (
    <div className="glass-card rounded-2xl p-6 border border-purple-500/10 shadow-lg space-y-6">
      
      {/* Title */}
      <div>
        <h3 className="text-lg font-bold text-white tracking-tight flex items-center">
          Watchlist Planner
          <span className="ml-2 text-xs font-semibold text-purple-400 bg-purple-950/40 border border-purple-800/30 px-2 py-0.5 rounded">
            Drag & Drop Kanban
          </span>
        </h3>
        <p className="text-xs text-slate-400 mt-0.5">
          Organize your upcoming releases. Drag game panels between categories to schedule your budget.
        </p>
      </div>

      {/* Kanban Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {columns.map(col => {
          const gamesInCol = watchlist[col.id] || [];
          const isOver = dragOverCol === col.id;

          return (
            <div
              key={col.id}
              onDragOver={(e) => handleDragOver(e, col.id)}
              onDragLeave={handleDragLeave}
              onDrop={(e) => handleDrop(e, col.id)}
              className={`rounded-2xl border p-4 min-h-[300px] flex flex-col gap-3 transition-all duration-300 ${
                isOver 
                  ? 'border-purple-400 bg-purple-950/30 shadow-[0_0_15px_rgba(168,85,247,0.15)]' 
                  : 'border-slate-800 bg-slate-950/20'
              }`}
            >
              {/* Column Header */}
              <div className={`flex justify-between items-center px-2 py-1 rounded-xl border ${col.accent}`}>
                <span className="text-xs font-bold uppercase tracking-wider">{col.title}</span>
                <span className="text-xs font-extrabold bg-slate-900 border border-inherit px-2 py-0.5 rounded-md">
                  {gamesInCol.length}
                </span>
              </div>

              {/* Items List */}
              <div className="flex-grow flex flex-col gap-2.5 overflow-y-auto max-h-[400px] pr-1">
                {gamesInCol.length === 0 ? (
                  <div className="flex-grow flex flex-col items-center justify-center border border-dashed border-slate-900 rounded-xl p-6 text-center text-slate-600">
                    <ShieldAlert className="w-6 h-6 mb-1 text-slate-700" />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Empty Column</span>
                    <span className="text-[9px] mt-0.5">Drag games here</span>
                  </div>
                ) : (
                  gamesInCol.map(game => (
                    <div
                      key={game.id}
                      draggable
                      onDragStart={(e) => handleDragStart(e, game.id)}
                      className={`glass-card rounded-xl p-3 border border-slate-800 hover:border-purple-500/30 cursor-grab active:cursor-grabbing hover:bg-slate-900/60 transition-all duration-200 group flex items-start justify-between gap-3`}
                    >
                      <div className="flex-grow min-w-0">
                        {/* Mini visual indicator */}
                        <div className="flex items-center gap-1.5 mb-1">
                          <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${game.coverColor}`} />
                          <h4 className="text-xs font-bold text-white truncate leading-tight tracking-tight">
                            {game.name}
                          </h4>
                        </div>
                        <p className="text-[10px] text-slate-400 truncate">{game.developer}</p>
                        
                        <div className="flex items-center mt-2 text-[9px] text-slate-500">
                          <Calendar className="w-3 h-3 text-cyan-500 mr-1" />
                          <span>{game.releaseQuarter || game.releaseDate}</span>
                        </div>
                      </div>

                      {/* Remove Button */}
                      <button
                        onClick={() => onRemoveFromWatchlist(game.id)}
                        className="opacity-0 group-hover:opacity-100 hover:text-red-400 text-slate-500 p-1 rounded hover:bg-slate-800 transition-all self-center"
                        title="Remove from watchlist"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
