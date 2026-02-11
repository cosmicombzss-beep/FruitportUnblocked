
import React from 'react';
import { Game } from '../types.ts';
import GameCard from './GameCard.tsx';

interface HomeViewProps {
  games: Game[];
  searchQuery: string;
}

const HomeView: React.FC<HomeViewProps> = ({ games, searchQuery }) => {
  const featuredGames = games.filter(g => g.featured);

  return (
    <div className="max-w-7xl mx-auto space-y-12 pb-12">
      {/* Hero Section */}
      {!searchQuery && featuredGames.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold flex items-center gap-2">
              <span className="text-emerald-500">✨</span> Editor's Choice
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {featuredGames.slice(0, 2).map(game => (
              <GameCard key={game.id} game={game} featured />
            ))}
          </div>
        </section>
      )}

      {/* Main Grid */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <span className="text-emerald-500">🎮</span> 
            {searchQuery ? `Search results for "${searchQuery}"` : `Library`}
          </h2>
          <span className="text-sm text-slate-500 font-mono">{games.length} titles</span>
        </div>
        
        {games.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {games.map(game => (
              <GameCard key={game.id} game={game} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-24 text-center">
            <div className="w-20 h-20 bg-slate-800 rounded-full flex items-center justify-center mb-4">
              <span className="text-4xl">🔍</span>
            </div>
            <h3 className="text-xl font-bold text-slate-300">No matches found</h3>
            <p className="text-slate-500 max-w-xs mt-2 text-sm">We couldn't find any games matching your current search criteria.</p>
          </div>
        )}
      </section>
    </div>
  );
};

export default HomeView;
