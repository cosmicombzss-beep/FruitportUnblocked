
import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { GAMES } from '../constants.tsx';

const GameView: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const game = GAMES.find(g => g.id === id);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => setIsLoading(false), 500);
    return () => clearTimeout(timer);
  }, [id]);

  if (!game) {
    return (
      <div className="flex flex-col items-center justify-center py-20">
        <h2 className="text-3xl font-bold mb-4">Game Not Found</h2>
        <Link to="/" className="text-emerald-400 hover:underline">Return to Home</Link>
      </div>
    );
  }

  const toggleFullscreen = () => {
    const iframe = document.getElementById('game-frame');
    if (!iframe) return;

    if (!isFullscreen) {
      if (iframe.requestFullscreen) {
        iframe.requestFullscreen();
      }
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
    }
    setIsFullscreen(!isFullscreen);
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => navigate('/')}
            className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-slate-700 transition-colors"
          >
            <svg className="w-5 h-5 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <div>
            <h2 className="text-2xl font-bold">{game.title}</h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs text-emerald-400 font-bold uppercase tracking-wider">{game.category}</span>
              <span className="w-1 h-1 rounded-full bg-slate-700" />
              <span className="text-xs text-slate-500">Unblocked Port</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button 
            onClick={toggleFullscreen}
            className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
            </svg>
            Fullscreen
          </button>
        </div>
      </div>

      <div className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl ring-1 ring-slate-800">
        {isLoading && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950 z-10">
            <div className="w-12 h-12 border-4 border-emerald-500/20 border-t-emerald-500 rounded-full animate-spin mb-4" />
            <p className="text-slate-400 text-sm font-medium">Loading session...</p>
          </div>
        )}
        <iframe
          id="game-frame"
          src={game.iframeUrl}
          title={game.title}
          className="w-full h-full border-none"
          allow="autoplay; encrypted-media; fullscreen"
          onLoad={() => setIsLoading(false)}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-12">
        <div className="lg:col-span-2 space-y-6">
          <section className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
            <h3 className="text-lg font-bold mb-3">About {game.title}</h3>
            <p className="text-slate-400 leading-relaxed text-sm">
              {game.description} You're playing the unblocked version of {game.title}. Fruitport Games provides clean, fast access to the web's best HTML5 games without restrictions.
            </p>
          </section>

          <section className="bg-slate-900 rounded-2xl p-6 border border-slate-800">
            <h3 className="text-lg font-bold mb-3">Controls</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-xl">
                <span className="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center text-xs font-bold">🖱️</span>
                <span className="text-sm text-slate-300 font-medium">Standard Mouse</span>
              </div>
              <div className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-xl">
                <span className="w-8 h-8 rounded-lg bg-slate-700 flex items-center justify-center text-xs font-bold">⌨️</span>
                <span className="text-sm text-slate-300 font-medium">Keyboard Mapping</span>
              </div>
            </div>
          </section>
        </div>

        <aside className="space-y-6">
          <div className="bg-gradient-to-br from-emerald-900/20 to-slate-900 p-6 rounded-2xl border border-emerald-500/20">
            <h4 className="font-bold text-emerald-300 mb-2">Want to save?</h4>
            <p className="text-xs text-slate-400 mb-4">Most games auto-save your progress in the local browser cache.</p>
            <button 
              onClick={() => {
                navigator.clipboard.writeText(window.location.href);
                alert('URL Copied!');
              }}
              className="w-full py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-sm font-bold transition-all active:scale-95"
            >
              Copy Game Link
            </button>
          </div>
          
          <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
            <h4 className="font-bold text-slate-200 mb-4">Recently Added</h4>
            <div className="space-y-4">
              {GAMES.filter(g => g.id !== id).slice(0, 3).map(g => (
                <Link key={g.id} to={`/game/${g.id}`} className="flex gap-3 group">
                  <img src={g.thumbnailUrl} className="w-16 h-12 object-cover rounded-lg" alt="" />
                  <div className="overflow-hidden">
                    <h5 className="text-sm font-bold group-hover:text-emerald-400 transition-colors truncate">{g.title}</h5>
                    <p className="text-[10px] text-slate-500 uppercase font-bold">{g.category}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default GameView;
