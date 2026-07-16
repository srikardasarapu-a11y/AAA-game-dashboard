import React, { useState, useEffect } from 'react';
import { getGames, MOCK_GAMES } from './api-mock';
import LiveCountdown from './components/LiveCountdown';
import BudgetHypeChart from './components/BudgetHypeChart';
import TimelineView from './components/TimelineView';
import WatchlistKanban from './components/WatchlistKanban';
import GameDetailsModal from './components/GameDetailsModal';
import { Gamepad2, Layers, Flame, DollarSign, Database, Clock } from 'lucide-react';

export default function App() {
  const [allGames, setAllGames] = useState(MOCK_GAMES);
  const [filteredGames, setFilteredGames] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // Navigation active filters
  const [activeFilters, setActiveFilters] = useState({
    platform: null,
    genre: null,
    status: null,
    search: ''
  });

  // Selected game for preview detail drawer
  const [selectedGame, setSelectedGame] = useState(null);

  // Watchlist state initialized from localStorage
  const [watchlist, setWatchlist] = useState(() => {
    const saved = localStorage.getItem('aaa-watchlist');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Error parsing watchlist', e);
      }
    }
    // Default pre-populated setup
    return {
      'Interested': [MOCK_GAMES.find(g => g.id === 'monster-hunter-wilds')],
      'Day One Purchase': [MOCK_GAMES.find(g => g.id === 'gta-6')],
      'Wait for Sale': [MOCK_GAMES.find(g => g.id === 'fable')]
    };
  });

  // Clock state for dashboard HUD
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update clock every second
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Fetch/Filter games when filters change
  useEffect(() => {
    setLoading(true);
    getGames(activeFilters).then((res) => {
      setFilteredGames(res);
      setLoading(false);
    });
  }, [activeFilters]);

  // Persist watchlist to localStorage
  useEffect(() => {
    localStorage.setItem('aaa-watchlist', JSON.stringify(watchlist));
  }, [watchlist]);

  // Watchlist handlers
  const handleMoveGame = (gameId, targetCol) => {
    // Find game
    const game = MOCK_GAMES.find(g => g.id === gameId);
    if (!game) return;

    setWatchlist(prev => {
      const cleanWatchlist = {};
      
      // Remove game from all existing columns
      Object.keys(prev).forEach(colId => {
        cleanWatchlist[colId] = prev[colId].filter(g => g.id !== gameId);
      });

      // Add to target column
      if (targetCol && cleanWatchlist[targetCol]) {
        cleanWatchlist[targetCol] = [...cleanWatchlist[targetCol], game];
      }

      return cleanWatchlist;
    });
  };

  const handleRemoveFromWatchlist = (gameId) => {
    setWatchlist(prev => {
      const cleanWatchlist = {};
      Object.keys(prev).forEach(colId => {
        cleanWatchlist[colId] = prev[colId].filter(g => g.id !== gameId);
      });
      return cleanWatchlist;
    });
  };

  const handleAddToWatchlist = (game, category = 'Interested') => {
    setWatchlist(prev => {
      const isAlreadyIn = Object.values(prev).some(list => list.some(g => g.id === game.id));
      const cleanWatchlist = {};
      
      // Clean duplicate
      Object.keys(prev).forEach(colId => {
        cleanWatchlist[colId] = prev[colId].filter(g => g.id !== game.id);
      });

      if (!isAlreadyIn && category) {
        cleanWatchlist[category] = [...cleanWatchlist[category], game];
      }

      return cleanWatchlist;
    });
  };

  // Stats Calculations
  const stats = {
    total: allGames.length,
    confirmed: allGames.filter(g => g.status === 'Confirmed').length,
    totalBudget: allGames.reduce((acc, g) => acc + (g.budget || 0), 0),
    avgHype: Math.round(allGames.reduce((acc, g) => acc + (g.hypeScore || 0), 0) / allGames.length)
  };

  return (
    <div className="min-h-screen bg-grid-cyber animate-grid-move bg-[#06060c] text-slate-100 flex flex-col font-sans select-none pb-12">
      {/* Top Navigation HUD */}
      <header className="border-b border-purple-500/10 bg-slate-950/80 backdrop-blur-md sticky top-0 z-40 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo Brand */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-purple-600 to-cyan-400 p-[1px] shadow-[0_0_15px_rgba(147,51,234,0.4)]">
              <div className="w-full h-full bg-[#0c0c16] rounded-xl flex items-center justify-center">
                <Gamepad2 className="w-5 h-5 text-purple-400" />
              </div>
            </div>
            <div>
              <h1 className="text-sm font-black tracking-widest text-transparent bg-clip-text bg-gradient-to-r from-white to-purple-200">
                AAA LAUNCH MONITOR
              </h1>
              <span className="text-[9px] font-bold text-cyan-400 tracking-wider block leading-none">
                PREMIUM DECK v2.0
              </span>
            </div>
          </div>

          {/* Real-time Clock display */}
          <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-slate-400 bg-slate-900/60 border border-slate-800 px-3.5 py-1.5 rounded-xl">
            <Clock className="w-4 h-4 text-purple-400 animate-pulse" />
            <span>UTC {currentTime.toISOString().replace('T', ' ').substring(0, 19)}</span>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex-grow space-y-8">
        
        {/* Row 1: Live countdown */}
        <section className="animate-fade-in">
          <LiveCountdown games={allGames} />
        </section>

        {/* Row 1.5: HUD statistics widgets */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4 animate-fade-in">
          
          <div className="glass-card rounded-2xl p-4 border border-purple-500/5 relative overflow-hidden">
            <div className="absolute right-4 top-4 text-purple-500/20"><Gamepad2 className="w-10 h-10" /></div>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">MONITORED PROJECTS</span>
            <span className="text-2xl font-black text-white">{stats.total} Games</span>
          </div>

          <div className="glass-card rounded-2xl p-4 border border-purple-500/5 relative overflow-hidden">
            <div className="absolute right-4 top-4 text-cyan-500/20"><Layers className="w-10 h-10" /></div>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">CONFIRMED DATES</span>
            <span className="text-2xl font-black text-cyan-400">{stats.confirmed} Titles</span>
          </div>

          <div className="glass-card rounded-2xl p-4 border border-purple-500/5 relative overflow-hidden">
            <div className="absolute right-4 top-4 text-amber-500/20"><DollarSign className="w-10 h-10" /></div>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">TOTAL EST. BUDGET</span>
            <span className="text-2xl font-black text-amber-400">${(stats.totalBudget / 1000).toFixed(2)}B</span>
          </div>

          <div className="glass-card rounded-2xl p-4 border border-purple-500/5 relative overflow-hidden">
            <div className="absolute right-4 top-4 text-rose-500/20"><Flame className="w-10 h-10" /></div>
            <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">AVERAGE HYPE INDEX</span>
            <span className="text-2xl font-black text-rose-400">{stats.avgHype}/100</span>
          </div>

        </section>

        {/* Row 2: Scatter Chart (Budget/Hype) + Watchlist Kanban */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col">
            <BudgetHypeChart games={allGames} onGameSelect={setSelectedGame} />
          </div>
          <div className="lg:col-span-7 flex flex-col">
            <WatchlistKanban 
              watchlist={watchlist} 
              onMoveGame={handleMoveGame} 
              onRemoveFromWatchlist={handleRemoveFromWatchlist}
            />
          </div>
        </section>

        {/* Row 3: Release timeline grid */}
        <section className="space-y-4">
          <div>
            <h3 className="text-xl font-extrabold text-white tracking-tight flex items-center">
              <Database className="w-5 h-5 text-purple-400 mr-2" />
              Chronological Release Horizon
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Explore when major gaming engines release their target workloads. Filter by status or target ecosystem.
            </p>
          </div>

          {loading ? (
            <div className="py-20 text-center text-slate-500">
              <div className="w-8 h-8 rounded-full border-2 border-purple-500 border-t-transparent animate-spin mx-auto mb-3" />
              Loading database timeline...
            </div>
          ) : (
            <TimelineView 
              games={filteredGames}
              activeFilters={activeFilters}
              setActiveFilters={setActiveFilters}
              onGameSelect={setSelectedGame}
              onAddToWatchlist={handleAddToWatchlist}
              watchlist={watchlist}
            />
          )}
        </section>

      </main>

      {/* Game Details Overlay Modal */}
      {selectedGame && (
        <GameDetailsModal 
          game={selectedGame} 
          onClose={() => setSelectedGame(null)} 
        />
      )}

      {/* Footer */}
      <footer className="mt-auto border-t border-slate-900 pt-8 text-center text-xs text-slate-600">
        <p className="tracking-wide">
          AAA GAME RELEASE DASHBOARD &copy; {new Date().getFullYear()} • POWERED BY ANTIGRAVITY & TAILWIND v4
        </p>
        <p className="text-[10px] mt-1 text-slate-700">
          All financial data represented reflects market estimations. Engine logos and cover designs are generated mock assets.
        </p>
      </footer>
    </div>
  );
}
