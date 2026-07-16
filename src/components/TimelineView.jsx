import React, { useRef, useState } from 'react';
import { Calendar, Monitor, Cpu, Sparkles, Plus, Eye, Check } from 'lucide-react';

// Custom 3D Parallax Game Card
function GameCard({ game, onSelect, onAddToWatchlist, watchlist }) {
  const cardRef = useRef(null);
  const [tiltStyle, setTiltStyle] = useState({ transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)' });
  
  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    
    // Calculate cursor position inside the card (0 to 1)
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    
    // Calculate rotation degree (max 12 deg)
    const rotateX = ((y - 0.5) * -12).toFixed(2);
    const rotateY = ((x - 0.5) * 12).toFixed(2);
    
    setTiltStyle({
      transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`,
      boxShadow: `0 20px 30px rgba(147, 51, 234, 0.25), 0 0 15px rgba(6, 182, 212, 0.15)`
    });
  };

  const handleMouseLeave = () => {
    setTiltStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)',
      boxShadow: 'none'
    });
  };

  // Determine current watchlist column if any
  const currentCategory = Object.keys(watchlist || {}).find(key => 
    watchlist[key].some(item => item.id === game.id)
  );

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={tiltStyle}
      className="parallax-card glass-card rounded-2xl overflow-hidden cursor-pointer group flex flex-col h-[380px] select-none border border-slate-800 transition-all duration-300 relative"
    >
      {/* Cover Gradient/Theme Header */}
      <div className="h-40 relative p-4 flex flex-col justify-between shrink-0 overflow-hidden">
        {/* Background Image or Gradient fallback */}
        {game.coverImage ? (
          <img 
            src={game.coverImage} 
            alt={game.name}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <div className={`absolute inset-0 bg-gradient-to-br ${game.coverColor}`} />
        )}
        
        {/* Subtle grid pattern inside background */}
        <div className="absolute inset-0 bg-grid-cyber opacity-30 mix-blend-overlay z-10" />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/95 via-slate-950/40 to-transparent z-10" />
        
        {/* Status badges */}
        <div className="flex justify-between items-start z-20 w-full">
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border uppercase tracking-wider ${
            game.status === 'Confirmed' 
              ? 'bg-green-950/80 text-green-400 border-green-800/40' 
              : 'bg-amber-950/80 text-amber-400 border-amber-800/40 animate-pulse'
          }`}>
            {game.status}
          </span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-black/80 text-slate-300 border border-slate-800 uppercase tracking-wider">
            {game.engine}
          </span>
        </div>

        {/* Quick action floating buttons (appear on hover) */}
        <div className="absolute inset-0 bg-slate-950/85 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 z-30">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelect(game);
            }}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-purple-600 hover:bg-purple-500 text-white shadow-lg transition-transform duration-200 hover:scale-105"
          >
            <Eye className="w-3.5 h-3.5" />
            Quick Inspect
          </button>
          
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToWatchlist(game, currentCategory ? null : 'Interested');
            }}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold transition-all duration-200 hover:scale-105 ${
              currentCategory 
                ? 'bg-cyan-600/90 text-white border border-cyan-500/30' 
                : 'bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700'
            }`}
          >
            {currentCategory ? (
              <>
                <Check className="w-3.5 h-3.5 text-white" />
                Tracked
              </>
            ) : (
              <>
                <Plus className="w-3.5 h-3.5 text-cyan-400" />
                Watchlist
              </>
            )}
          </button>
        </div>

        {/* Title overlay */}
        <div className="z-20 mt-auto">
          <h4 className="text-white text-lg font-black tracking-tight leading-tight group-hover:text-cyan-300 transition-colors drop-shadow-md">
            {game.name}
          </h4>
          <p className="text-slate-200 text-xs font-medium opacity-90 drop-shadow">
            {game.developer}
          </p>
        </div>
      </div>

      {/* Details Area */}
      <div className="p-5 flex-grow flex flex-col justify-between bg-slate-950/40 relative">
        <div className="space-y-3">
          {/* Release Date info */}
          <div className="flex items-center text-xs text-slate-300">
            <Calendar className="w-4 h-4 text-purple-400 mr-2 shrink-0" />
            <span className="font-semibold text-slate-400 mr-1.5">Release:</span>
            <span className="text-white font-bold">
              {game.releaseQuarter && game.status === 'Rumored' 
                ? `${game.releaseQuarter} (Target)` 
                : new Date(game.releaseDate).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  })}
            </span>
          </div>

          {/* Platform indicators */}
          <div className="flex items-center text-xs text-slate-300">
            <Monitor className="w-4 h-4 text-cyan-400 mr-2 shrink-0" />
            <span className="font-semibold text-slate-400 mr-1.5">Platforms:</span>
            <div className="flex gap-1 flex-wrap">
              {game.platforms.map(plat => (
                <span key={plat} className="text-[9px] font-bold px-1.5 py-0.5 bg-slate-900 border border-slate-800 text-slate-300 rounded">
                  {plat}
                </span>
              ))}
            </div>
          </div>

          {/* Hype level indicator */}
          <div className="flex items-center text-xs text-slate-300">
            <Sparkles className="w-4 h-4 text-amber-400 mr-2 shrink-0" />
            <span className="font-semibold text-slate-400 mr-1.5">Hype Factor:</span>
            <div className="flex items-center gap-1.5 flex-grow">
              <div className="h-1.5 bg-slate-900 border border-slate-800 rounded-full flex-grow overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-amber-500 to-amber-300"
                  style={{ width: `${game.hypeScore}%` }}
                />
              </div>
              <span className="font-extrabold text-amber-400 shrink-0 text-[10px]">{game.hypeScore}</span>
            </div>
          </div>
        </div>

        {/* Small footer badges */}
        <div className="pt-3 border-t border-slate-900 flex justify-between items-center text-[10px] text-slate-500">
          <span className="font-bold uppercase tracking-wider text-cyan-500/80">
            {game.genres[0]}
          </span>
          <span className="font-semibold">
            Est. Cost: <strong className="text-slate-300 font-bold">${game.budget}M</strong>
          </span>
        </div>
      </div>
    </div>
  );
}

export default function TimelineView({ games, activeFilters, setActiveFilters, onGameSelect, onAddToWatchlist, watchlist }) {
  const [sortBy, setSortBy] = useState('date'); // 'date' | 'hype' | 'budget'

  // Sort logic
  const sortedGames = [...games].sort((a, b) => {
    if (sortBy === 'hype') return b.hypeScore - a.hypeScore;
    if (sortBy === 'budget') return b.budget - a.budget;
    
    // Sort by release date: handle potential quarterly formats
    const dateA = a.releaseDate ? new Date(a.releaseDate) : new Date("2030-12-31");
    const dateB = b.releaseDate ? new Date(b.releaseDate) : new Date("2030-12-31");
    return dateA - dateB;
  });

  return (
    <div className="space-y-6">
      {/* Filters Toolbar */}
      <div className="glass-card rounded-2xl p-4 flex flex-col md:flex-row justify-between items-stretch md:items-center gap-4 border border-purple-500/10">
        
        {/* Active filters display and search */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative flex-grow md:flex-grow-0">
            <input
              type="text"
              placeholder="Search Games/Studios..."
              value={activeFilters.search || ''}
              onChange={(e) => setActiveFilters({ ...activeFilters, search: e.target.value })}
              className="glass-input rounded-xl text-xs font-semibold px-4 py-2.5 w-full md:w-56"
            />
            {activeFilters.search && (
              <button 
                onClick={() => setActiveFilters({ ...activeFilters, search: '' })}
                className="absolute right-3 top-2.5 text-xs text-slate-500 hover:text-slate-300"
              >
                ✕
              </button>
            )}
          </div>

          <div className="flex gap-2">
            {/* Platform Select */}
            <select
              value={activeFilters.platform || ''}
              onChange={(e) => setActiveFilters({ ...activeFilters, platform: e.target.value || null })}
              className="glass-input rounded-xl text-xs px-3 py-2 cursor-pointer"
            >
              <option value="">All Platforms</option>
              <option value="PS5">PlayStation 5</option>
              <option value="Xbox Series X/S">Xbox Series X/S</option>
              <option value="PC">PC</option>
            </select>

            {/* Genre Select */}
            <select
              value={activeFilters.genre || ''}
              onChange={(e) => setActiveFilters({ ...activeFilters, genre: e.target.value || null })}
              className="glass-input rounded-xl text-xs px-3 py-2 cursor-pointer"
            >
              <option value="">All Genres</option>
              <option value="Action-Adventure">Action-Adventure</option>
              <option value="RPG">RPG</option>
              <option value="Sandbox">Sandbox</option>
              <option value="Shooter">Shooter</option>
              <option value="Sci-Fi">Sci-Fi</option>
            </select>

            {/* Status Select */}
            <select
              value={activeFilters.status || ''}
              onChange={(e) => setActiveFilters({ ...activeFilters, status: e.target.value || null })}
              className="glass-input rounded-xl text-xs px-3 py-2 cursor-pointer"
            >
              <option value="">All Statuses</option>
              <option value="Confirmed">Confirmed</option>
              <option value="Rumored">Rumored</option>
            </select>
          </div>
        </div>

        {/* Sorting Toggles */}
        <div className="flex items-center gap-2 self-end md:self-auto border-t md:border-t-0 border-slate-800 pt-3 md:pt-0">
          <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">Sort By:</span>
          <div className="bg-slate-950 border border-slate-900 p-0.5 rounded-xl flex gap-1">
            <button
              onClick={() => setSortBy('date')}
              className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${
                sortBy === 'date' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Timeline
            </button>
            <button
              onClick={() => setSortBy('hype')}
              className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${
                sortBy === 'hype' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Hype
            </button>
            <button
              onClick={() => setSortBy('budget')}
              className={`text-xs font-bold px-3 py-1.5 rounded-lg transition-colors ${
                sortBy === 'budget' ? 'bg-purple-600 text-white' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Budget
            </button>
          </div>
        </div>

      </div>

      {/* Chronological Grid Timeline */}
      {sortedGames.length === 0 ? (
        <div className="glass-card rounded-2xl p-12 text-center border border-purple-500/10">
          <Calendar className="w-10 h-10 text-purple-400 mx-auto mb-3 animate-pulse" />
          <h4 className="text-white font-bold text-lg">No Matching Games Found</h4>
          <p className="text-slate-400 text-xs mt-1.5 max-w-sm mx-auto">
            Adjust your platform, genre, or search filters to monitor upcoming releases.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 transition-all duration-500">
          {sortedGames.map(game => (
            <div 
              key={game.id}
              className="transition-all duration-500 transform animate-fade-in"
            >
              <GameCard 
                game={game} 
                onSelect={onGameSelect} 
                onAddToWatchlist={onAddToWatchlist}
                watchlist={watchlist}
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
