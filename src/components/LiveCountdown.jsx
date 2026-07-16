import React, { useState, useEffect } from 'react';
import { Play, Calendar, AlertCircle } from 'lucide-react';

export default function LiveCountdown({ games }) {
  // Filter games with actual dates for countdown (e.g. contains numbers in releaseDate)
  const countdownGames = games.filter(g => {
    return g.releaseDate && !g.releaseDate.includes('Q') && new Date(g.releaseDate) > new Date();
  });

  const [selectedGame, setSelectedGame] = useState(
    countdownGames.find(g => g.id === 'gta-6') || countdownGames[0] || null
  );

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isReleased: false
  });

  useEffect(() => {
    if (!selectedGame) return;

    const calculateTimeLeft = () => {
      const difference = +new Date(selectedGame.releaseDate) - +new Date();
      
      let newTimeLeft = {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
        isReleased: true
      };

      if (difference > 0) {
        newTimeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
          isReleased: false
        };
      }
      
      setTimeLeft(newTimeLeft);
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [selectedGame]);

  if (!selectedGame) {
    return (
      <div className="glass-card rounded-2xl p-6 glow-purple border border-purple-500/20 text-center">
        <AlertCircle className="w-8 h-8 text-purple-400 mx-auto mb-2 animate-bounce" />
        <p className="text-gray-400 font-medium">No upcoming confirmed releases with exact dates available.</p>
      </div>
    );
  }

  // Calculate generic progress (assume baseline starting point of Jan 1, 2024 to release date)
  const totalDuration = +new Date(selectedGame.releaseDate) - +new Date("2024-01-01");
  const elapsed = +new Date() - +new Date("2024-01-01");
  const progressPercent = Math.min(100, Math.max(0, Math.round((elapsed / totalDuration) * 100)));

  return (
    <div className="glass-card rounded-2xl p-6 relative overflow-hidden transition-all duration-300 border border-purple-500/20 shadow-xl bg-gradient-to-r from-purple-950/20 via-slate-900/60 to-cyan-950/20">
      {/* Background neon flares */}
      <div className="absolute top-0 right-1/4 w-32 h-32 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-32 h-32 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col lg:flex-row items-center justify-between gap-6 relative z-10">
        
        {/* Game selector & Meta details */}
        <div className="w-full lg:w-2/5 flex flex-col items-center lg:items-start text-center lg:text-left">
          <span className="text-xs font-bold tracking-widest text-cyan-400 uppercase bg-cyan-950/50 border border-cyan-800/40 px-3 py-1 rounded-full mb-3 shadow-inner">
            LIVE LAUNCH MONITOR
          </span>
          <h2 className="text-2xl lg:text-3xl font-extrabold tracking-tight text-white mb-2 leading-tight">
            {selectedGame.name}
          </h2>
          <p className="text-gray-400 text-sm mb-4 max-w-md line-clamp-2">
            {selectedGame.tagline}
          </p>

          <div className="flex flex-wrap gap-3 items-center justify-center lg:justify-start w-full">
            {/* Game Selector Dropdown */}
            <div className="relative">
              <select
                value={selectedGame.id}
                onChange={(e) => {
                  const targetGame = countdownGames.find(g => g.id === e.target.value);
                  if (targetGame) setSelectedGame(targetGame);
                }}
                className="glass-input rounded-lg text-xs font-semibold px-4 py-2 pr-8 cursor-pointer focus:outline-none appearance-none transition-colors border border-purple-500/30 text-purple-200"
              >
                {countdownGames.map(g => (
                  <option key={g.id} value={g.id} className="bg-slate-900 text-white">
                    {g.name}
                  </option>
                ))}
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-purple-400">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>

            {/* Quick Details Badge */}
            <div className="flex items-center text-xs text-slate-400 bg-slate-950/40 border border-slate-800 px-3 py-2 rounded-lg">
              <Calendar className="w-3.5 h-3.5 mr-1.5 text-cyan-400" />
              {new Date(selectedGame.releaseDate).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </div>
          </div>
        </div>

        {/* Ticker Display */}
        <div className="w-full lg:w-3/5 flex flex-col items-center justify-center">
          {timeLeft.isReleased ? (
            <div className="text-center py-6">
              <span className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-500 animate-pulse tracking-wide">
                NOW RELEASED!
              </span>
            </div>
          ) : (
            <div className="grid grid-cols-4 gap-2 sm:gap-4 w-full max-w-lg">
              {/* Days */}
              <div className="glass-card rounded-xl p-3 flex flex-col items-center justify-center border border-purple-500/10 shadow-lg min-w-[70px]">
                <span className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white to-purple-200 tracking-tight glow-text-purple">
                  {String(timeLeft.days).padStart(2, '0')}
                </span>
                <span className="text-[10px] sm:text-xs font-semibold text-purple-400 uppercase tracking-widest mt-1">
                  Days
                </span>
              </div>

              {/* Hours */}
              <div className="glass-card rounded-xl p-3 flex flex-col items-center justify-center border border-purple-500/10 shadow-lg min-w-[70px]">
                <span className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white to-purple-200 tracking-tight glow-text-purple">
                  {String(timeLeft.hours).padStart(2, '0')}
                </span>
                <span className="text-[10px] sm:text-xs font-semibold text-purple-400 uppercase tracking-widest mt-1">
                  Hours
                </span>
              </div>

              {/* Minutes */}
              <div className="glass-card rounded-xl p-3 flex flex-col items-center justify-center border border-purple-500/10 shadow-lg min-w-[70px]">
                <span className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white to-purple-200 tracking-tight glow-text-purple">
                  {String(timeLeft.minutes).padStart(2, '0')}
                </span>
                <span className="text-[10px] sm:text-xs font-semibold text-purple-400 uppercase tracking-widest mt-1">
                  Mins
                </span>
              </div>

              {/* Seconds */}
              <div className="glass-card rounded-xl p-3 flex flex-col items-center justify-center border border-purple-500/10 shadow-lg min-w-[70px]">
                <span className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white to-cyan-400 tracking-tight glow-text-cyan">
                  {String(timeLeft.seconds).padStart(2, '0')}
                </span>
                <span className="text-[10px] sm:text-xs font-semibold text-cyan-400 uppercase tracking-widest mt-1">
                  Secs
                </span>
              </div>
            </div>
          )}

          {/* Progress Bar HUD */}
          <div className="w-full max-w-lg mt-5">
            <div className="flex justify-between items-center text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-1.5 px-1">
              <span>HYPE PRODUCTION TIMELINE</span>
              <span className="text-cyan-400">{progressPercent}% COMPLETED</span>
            </div>
            <div className="w-full bg-slate-950 border border-slate-800 h-2.5 rounded-full overflow-hidden p-[2px]">
              <div 
                className="h-full bg-gradient-to-r from-purple-600 via-purple-500 to-cyan-400 rounded-full transition-all duration-1000 shadow-[0_0_10px_rgba(6,182,212,0.5)]" 
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
