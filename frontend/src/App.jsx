import React from 'react';
import TransactionFeed from './components/TransactionFeed';
import { ShieldCheck } from 'lucide-react';

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 font-mono selection:bg-violet-500 selection:text-white overflow-hidden flex items-center justify-center">
      {/* Subtle Radial Gradient */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_top_left,_var(--tw-gradient-stops))] from-violet-900/10 via-transparent to-transparent pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 w-full h-full bg-[radial-gradient(circle_at_bottom_right,_var(--tw-gradient-stops))] from-indigo-900/10 via-transparent to-transparent pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-6xl p-4">
        <TransactionFeed />
      </div>
    </div>
  );
}

export default App;
