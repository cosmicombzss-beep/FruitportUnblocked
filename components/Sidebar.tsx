
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { GAMES } from '../constants.tsx';

const Sidebar: React.FC = () => {
  const location = useLocation();

  return (
    <aside className="w-64 hidden lg:flex flex-col bg-slate-900 border-r border-slate-800 h-[calc(100vh-64px)] overflow-hidden">
      <div className="p-4 border-b border-slate-800">
        <Link 
          to="/"
          className={`flex items-center gap-3 px-4 py-2 rounded-xl transition-all text-sm font-bold ${
            location.pathname === '/' 
              ? 'bg-emerald-600/10 text-emerald-400' 
              : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
          }`}
        >
          <span>🏠</span>
          Home Grid
        </Link>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-2">
        <h3 className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-3 px-3 mt-2">
          Game Directory
        </h3>
        <div className="space-y-0.5">
          {GAMES.map((game) => {
            const isActive = location.pathname === `/game/${game.id}`;
            return (
              <Link
                key={game.id}
                to={`/game/${game.id}`}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg transition-all text-sm font-medium group ${
                  isActive 
                    ? 'bg-emerald-600/10 text-emerald-400 border border-emerald-500/20' 
                    : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200 border border-transparent'
                }`}
              >
                <img 
                  src={game.thumbnailUrl} 
                  alt="" 
                  className={`w-6 h-6 rounded-md object-cover grayscale transition-all group-hover:grayscale-0 ${isActive ? 'grayscale-0 ring-1 ring-emerald-500/50' : ''}`}
                />
                <span className="truncate">{game.title}</span>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="p-4 bg-slate-900/50 border-t border-slate-800">
        <div className="p-3 bg-gradient-to-br from-emerald-900/20 to-slate-800 rounded-xl border border-emerald-500/10">
          <p className="text-[10px] font-bold text-emerald-400 mb-1 uppercase tracking-tighter">Fast Navigation</p>
          <p className="text-[10px] text-slate-500 leading-tight">
            Select any title on the left to swap games instantly.
          </p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
