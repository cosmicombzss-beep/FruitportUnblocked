
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="mt-20 border-t border-slate-800 pt-8 pb-12 flex flex-col md:flex-row items-center justify-between gap-6 px-4">
      <div>
        <div className="flex items-center gap-2 mb-2">
          <div className="w-6 h-6 bg-emerald-600 rounded flex items-center justify-center text-[10px] font-bold">F</div>
          <span className="font-bold text-slate-300 tracking-tight text-sm">FRUITPORT UNBLOCKED GAMES</span>
        </div>
        <p className="text-xs text-slate-500">© {new Date().getFullYear()} Fruitport Unblocked. All games are properties of their respective owners.</p>
      </div>

      <div className="flex gap-8">
        <div className="flex flex-col gap-2">
          <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Platform</span>
          <a href="#" className="text-xs text-slate-400 hover:text-emerald-400 transition-colors">Games</a>
          <a href="#" className="text-xs text-slate-400 hover:text-emerald-400 transition-colors">Community</a>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Support</span>
          <a href="#" className="text-xs text-slate-400 hover:text-emerald-400 transition-colors">Privacy Policy</a>
          <a href="#" className="text-xs text-slate-400 hover:text-emerald-400 transition-colors">Terms of Service</a>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Contact</span>
          <a href="#" className="text-xs text-slate-400 hover:text-emerald-400 transition-colors">DMCA</a>
          <a href="#" className="text-xs text-slate-400 hover:text-emerald-400 transition-colors">Feedback</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
