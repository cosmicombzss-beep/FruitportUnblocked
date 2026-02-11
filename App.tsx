
import React, { useState, useMemo } from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import { GAMES } from './constants.tsx';
import Navbar from './components/Navbar.tsx';
import HomeView from './components/HomeView.tsx';
import GameView from './components/GameView.tsx';
import Sidebar from './components/Sidebar.tsx';
import Footer from './components/Footer.tsx';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredGames = useMemo(() => {
    return GAMES.filter(game => {
      const matchesSearch = game.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            game.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesSearch;
    });
  }, [searchQuery]);

  return (
    <HashRouter>
      <div className="min-h-screen flex flex-col bg-slate-950 text-slate-100 selection:bg-emerald-500 selection:text-white">
        <Navbar 
          searchQuery={searchQuery} 
          setSearchQuery={setSearchQuery} 
        />
        
        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar now lists all games instead of categories */}
          <Sidebar />
          
          <main className="flex-1 overflow-y-auto p-4 md:p-8">
            <Routes>
              <Route 
                path="/" 
                element={
                  <HomeView 
                    games={filteredGames} 
                    searchQuery={searchQuery}
                  />
                } 
              />
              <Route path="/game/:id" element={<GameView />} />
            </Routes>
            <Footer />
          </main>
        </div>
      </div>
    </HashRouter>
  );
};

export default App;
