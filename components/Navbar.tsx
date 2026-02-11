
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

interface NavbarProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ searchQuery, setSearchQuery }) => {
  const navigate = useNavigate();

  return (
    <nav className="sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-800 px-4 py-3 flex items-center justify-between">
      <Link 
        to="/" 
        className="flex items-center gap-2 group"
        onClick={() => setSearchQuery('')}
      >
        <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center shadow-lg shadow-emerald-500/20 group-hover:scale-110 transition-transform">
          <span className="text-xl font-black">F</span>
        </div>
        <div className="hidden sm:block">
          <h1 className="text-xl font-bold tracking-tight">FRUITPORT <span className="text-emerald-400">UNBLOCKED</span></h1>
          <p className="text-[10px] text-slate-500 font-medium uppercase tracking-widest">Premium Game Portal</p>
        </div>
      </Link>

      <div className="flex-1 max-w-md mx-4 relative">
        <input
          type="text"
          placeholder="Search games..."
          value={searchQuery}
          onChange={(e) => {
            setSearchQuery(e.target.value);
            navigate('/');
          }}
          className="w-full bg-slate-800 border border-slate-700 rounded-full py-2 px-10 focus:outline-none focus:ring-2 focus:ring-emerald-500/50 transition-all text-sm"
        />
        <svg 
          className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
      </div>

      <div className="hidden md:flex items-center gap-3 w-10">
        {/* Actions section placeholder - Discord button removed */}
      </div>
    </nav>
  );
};

export default Navbar;
