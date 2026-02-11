
import React from 'react';
import { Link } from 'react-router-dom';
import { Game } from '../types';

interface GameCardProps {
  game: Game;
  featured?: boolean;
}

const GameCard: React.FC<GameCardProps> = ({ game, featured = false }) => {
  return (
    <Link 
      to={`/game/${game.id}`}
      className={`group relative overflow-hidden rounded-2xl bg-slate-900 border border-slate-800 transition-all hover:border-emerald-500/50 hover:shadow-2xl hover:shadow-emerald-500/10 ${featured ? 'h-64' : 'h-full'}`}
    >
      <div className="relative h-full w-full overflow-hidden">
        <img 
          src={game.thumbnailUrl} 
          alt={game.title}
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-70 group-hover:opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />
        
        <div className="absolute bottom-0 left-0 right-0 p-4 space-y-1">
          <div className="flex items-center gap-2">
            <span className="inline-block px-2 py-0.5 rounded-md bg-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-wider">
              {game.category}
            </span>
          </div>
          <h3 className={`font-bold text-white group-hover:text-emerald-300 transition-colors ${featured ? 'text-2xl' : 'text-lg'}`}>
            {game.title}
          </h3>
          <p className="text-xs text-slate-400 line-clamp-2 opacity-0 group-hover:opacity-100 transition-opacity">
            {game.description}
          </p>
        </div>

        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
          <div className="w-14 h-14 bg-emerald-600 rounded-full flex items-center justify-center shadow-xl shadow-emerald-600/40">
            <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 20 20">
              <path d="M4.018 14L14.41 10 4.018 6z" />
            </svg>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default GameCard;
