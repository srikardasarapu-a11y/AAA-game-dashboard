import React from 'react';
import { Calendar, Monitor, Cpu, Sparkles, X, Play, Quote, AlertCircle, ArrowUpRight, TrendingUp } from 'lucide-react';

export default function GameDetailsModal({ game, onClose }) {
  if (!game) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md transition-opacity duration-300">
      
      {/* Modal Container */}
      <div 
        className="glass-card w-full max-w-4xl max-h-[90vh] rounded-3xl overflow-hidden border border-purple-500/30 shadow-2xl flex flex-col animate-fade-in relative"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-40 bg-black/60 border border-slate-800 text-slate-400 hover:text-white p-2 rounded-full backdrop-blur-sm transition-colors hover:border-purple-500/50"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Banner Cover with Gradients / Images */}
        <div className="h-56 relative p-6 md:p-8 flex flex-col justify-end shrink-0 overflow-hidden">
          {/* Background Image or Gradient fallback */}
          {game.coverImage ? (
            <img 
              src={game.coverImage} 
              alt={game.name}
              className="absolute inset-0 w-full h-full object-cover"
            />
          ) : (
            <div className={`absolute inset-0 bg-gradient-to-br ${game.coverColor}`} />
          )}
          
          <div className="absolute inset-0 bg-grid-cyber opacity-20 mix-blend-overlay z-10" />
          {/* Black fade overlay on banner */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent z-10" />
          
          <div className="z-20 relative">
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-600/90 text-white uppercase tracking-wider mb-2 inline-block">
              {game.status} Release Status
            </span>
            <h2 className="text-2xl md:text-4xl font-black text-white tracking-tight drop-shadow-lg leading-tight">
              {game.name}
            </h2>
            <p className="text-slate-300 text-xs md:text-sm max-w-xl font-medium mt-1 leading-snug drop-shadow">
              {game.tagline}
            </p>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="flex-grow overflow-y-auto p-6 md:p-8 bg-slate-950/95 space-y-8">
          
          {/* Key specs Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-900/60 border border-slate-850 p-4 rounded-2xl">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-1">Developer</span>
              <span className="text-sm font-extrabold text-white">{game.developer}</span>
            </div>
            
            <div className="bg-slate-900/60 border border-slate-850 p-4 rounded-2xl">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-1">Engine Technology</span>
              <span className="text-sm font-extrabold text-white flex items-center gap-1.5">
                <Cpu className="w-4 h-4 text-cyan-400" />
                {game.engine}
              </span>
            </div>

            <div className="bg-slate-900/60 border border-slate-850 p-4 rounded-2xl">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-1">Est. Budget</span>
              <span className="text-sm font-extrabold text-amber-400">${game.budget}M USD</span>
            </div>

            <div className="bg-slate-900/60 border border-slate-850 p-4 rounded-2xl">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-1">Target Release</span>
              <span className="text-sm font-extrabold text-purple-300">
                {game.releaseQuarter && game.status === 'Rumored' 
                  ? `${game.releaseQuarter}` 
                  : new Date(game.releaseDate).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric'
                    })}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            
            {/* Left Column: Tech & Creator Sentiment Aggregator (7 Cols) */}
            <div className="md:col-span-7 space-y-6">
              <div>
                <h3 className="text-base font-bold text-white tracking-tight flex items-center mb-1">
                  <TrendingUp className="w-4 h-4 text-cyan-400 mr-2" />
                  Creator & Tech Sentiment Aggregator
                </h3>
                <p className="text-xs text-slate-400">
                  Trailer breakdowns & early analysis scores from Digital Foundry, SkillUp, and other gaming channels.
                </p>
              </div>

              {/* Sentiment metrics */}
              {game.sentiment ? (
                <div className="space-y-4">
                  {/* Overall Verdict Badge */}
                  <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-cyan-950/20 border border-cyan-800/20">
                    <AlertCircle className="w-5 h-5 text-cyan-400" />
                    <div>
                      <span className="text-[9px] uppercase font-bold text-slate-500 tracking-wider block">Consensus Verdict</span>
                      <span className="text-xs font-black text-cyan-300 uppercase tracking-widest">{game.sentiment.overall}</span>
                    </div>
                  </div>

                  {/* Sentiment Sliders */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-slate-900/40 p-4 rounded-2xl border border-slate-900">
                    {Object.entries(game.sentiment.metrics).map(([metric, val]) => (
                      <div key={metric} className="space-y-1">
                        <div className="flex justify-between text-xs font-semibold capitalize text-slate-300">
                          <span>{metric} Target</span>
                          <span className="text-purple-400 font-bold">{val}%</span>
                        </div>
                        <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden p-[1px]">
                          <div 
                            className="h-full bg-gradient-to-r from-purple-600 to-cyan-400 rounded-full" 
                            style={{ width: `${val}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Creator Quotes */}
                  <div className="space-y-3">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Featured Breakdown Quotes</span>
                    <div className="space-y-3">
                      {game.sentiment.opinions.map((op, i) => (
                        <div key={i} className="bg-slate-900/30 border border-slate-900 p-4 rounded-2xl relative">
                          <Quote className="absolute top-3 right-4 w-12 h-12 text-slate-900 pointer-events-none" />
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-xs font-black text-purple-300">{op.creator}</span>
                            <span className={`text-[8px] font-bold uppercase tracking-widest px-2 py-0.5 rounded border ${
                              op.rating === 'Bullish' 
                                ? 'bg-green-950/60 text-green-400 border-green-800/40' 
                                : op.rating === 'Bearish'
                                ? 'bg-rose-950/60 text-rose-400 border-rose-800/40'
                                : 'bg-slate-900 text-slate-400 border-slate-800'
                            }`}>
                              {op.rating}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 leading-relaxed italic">
                            "{op.quote}"
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              ) : (
                <div className="text-center p-6 border border-dashed border-slate-900 rounded-2xl text-slate-500 text-xs">
                  Sentiment analytics currently gathering parameters.
                </div>
              )}
            </div>

            {/* Right Column: Platform info & Trailer list (5 Cols) */}
            <div className="md:col-span-5 space-y-6">
              
              {/* Media trailer list */}
              <div>
                <h3 className="text-base font-bold text-white tracking-tight flex items-center mb-1">
                  <Play className="w-4 h-4 text-purple-400 mr-2" />
                  Official Trailers & Media
                </h3>
                <p className="text-xs text-slate-400">
                  Select and preview the latest developer updates.
                </p>
              </div>

              <div className="space-y-2.5">
                {game.trailers && game.trailers.length > 0 ? (
                  game.trailers.map((tr, index) => (
                    <a
                      key={index}
                      href={tr.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="glass-card rounded-2xl p-4 border border-slate-850 hover:border-purple-500/40 hover:bg-slate-900/40 transition-all flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-purple-950/50 border border-purple-800/40 flex items-center justify-center text-purple-400 group-hover:bg-purple-600 group-hover:text-white transition-all shrink-0">
                          <Play className="w-3.5 h-3.5 fill-current" />
                        </div>
                        <div>
                          <span className="font-bold text-white text-xs block group-hover:text-purple-300 transition-colors">
                            {tr.title}
                          </span>
                          <span className="text-[10px] text-slate-500 font-semibold">{tr.duration} Duration</span>
                        </div>
                      </div>
                      
                      <ArrowUpRight className="w-4 h-4 text-slate-600 group-hover:text-purple-400 transition-colors" />
                    </a>
                  ))
                ) : (
                  <div className="bg-slate-900/40 border border-slate-850 p-6 rounded-2xl text-center text-slate-500 text-xs">
                    No public trailers have been released yet for this title.
                  </div>
                )}
              </div>

              {/* Platform lists */}
              <div className="space-y-2">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Target Ecosystem Platforms</span>
                <div className="flex flex-wrap gap-2">
                  {game.platforms.map(plat => (
                    <span 
                      key={plat} 
                      className="text-xs font-extrabold px-3 py-2 bg-slate-900 border border-slate-800 text-slate-200 rounded-xl"
                    >
                      {plat === 'PS5' ? 'PlayStation 5' : plat === 'Xbox Series X/S' ? 'Xbox Series X/S' : 'Steam / PC'}
                    </span>
                  ))}
                </div>
              </div>

              {/* Genre and metadata */}
              <div className="space-y-2">
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Primary Categories</span>
                <div className="flex flex-wrap gap-2">
                  {game.genres.map(genre => (
                    <span 
                      key={genre} 
                      className="text-xs font-bold px-3 py-1.5 bg-purple-950/30 border border-purple-900/30 text-purple-300 rounded-xl"
                    >
                      {genre}
                    </span>
                  ))}
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
