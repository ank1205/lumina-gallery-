
import React from 'react';

const Search: React.FC = () => {
  const suggestions = [
    { label: 'People', icon: 'group', color: 'bg-primary', light: 'bg-primary/10' },
    { label: 'Places', icon: 'location_on', color: 'bg-emerald-500', light: 'bg-emerald-500/10' },
    { label: 'Favorites', icon: 'star', color: 'bg-amber-500', light: 'bg-amber-500/10' },
    { label: 'Videos', icon: 'videocam', color: 'bg-purple-500', light: 'bg-purple-500/10' },
  ];

  const recent = [
    'Summer 2023',
    'Golden Retriever puppies',
    'Malibu Beach Trip',
    'Family Dinner Oct 2024'
  ];

  return (
    <div className="flex flex-col min-h-screen pb-24">
      <header className="pt-8 px-6 pb-4 bg-slate-50/80 dark:bg-background-dark/80 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-3xl font-bold tracking-tight">Search</h1>
          <button className="p-2 rounded-full hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors">
            <span className="material-symbols-outlined">settings</span>
          </button>
        </div>
        <div className="relative group">
          <div className="flex items-center rounded-2xl bg-white dark:bg-slate-800 border-2 border-transparent focus-within:border-primary/30 shadow-sm transition-all overflow-hidden h-14">
            <div className="text-slate-400 flex items-center justify-center pl-4">
              <span className="material-symbols-outlined">search</span>
            </div>
            <input 
              className="flex-1 border-none bg-transparent focus:ring-0 text-base placeholder:text-slate-400 px-3" 
              placeholder="Search photos, people, or places..."
            />
            <div className="pr-4 text-slate-400">
              <span className="material-symbols-outlined cursor-pointer hover:text-slate-600">mic</span>
            </div>
          </div>
        </div>
      </header>

      <main className="px-6 py-4 space-y-10">
        {/* Suggestions */}
        <section>
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 px-1">Suggested Categories</h2>
          <div className="grid grid-cols-2 gap-4">
            {suggestions.map((s) => (
              <div key={s.label} className={`flex flex-col items-center justify-center p-6 rounded-3xl ${s.light} border border-transparent hover:border-white/20 transition-all cursor-pointer group shadow-sm`}>
                <div className={`w-14 h-14 rounded-full ${s.color} flex items-center justify-center text-white mb-3 shadow-lg shadow-black/10 group-hover:scale-110 transition-transform`}>
                  <span className="material-symbols-outlined fill text-2xl">{s.icon}</span>
                </div>
                <span className="text-sm font-bold tracking-tight">{s.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Recent */}
        <section>
          <div className="flex items-center justify-between mb-4 px-1">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">Recent Searches</h2>
            <button className="text-xs font-bold text-primary">Clear All</button>
          </div>
          <div className="space-y-2">
            {recent.map((item) => (
              <div key={item} className="flex items-center gap-4 py-4 px-3 hover:bg-white dark:hover:bg-slate-800/50 rounded-2xl transition-all cursor-pointer group shadow-sm border border-transparent hover:border-slate-100 dark:hover:border-slate-700">
                <div className="flex items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 w-10 h-10 group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  <span className="material-symbols-outlined text-[20px]">history</span>
                </div>
                <p className="text-base font-medium flex-1 truncate">{item}</p>
                <button className="text-slate-400 hover:text-slate-600">
                  <span className="material-symbols-outlined text-[20px]">close</span>
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Discovery Collections */}
        <section>
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4 px-1">Discover</h2>
          <div className="flex gap-4 overflow-x-auto pb-4 hide-scrollbar">
            {['Nature', 'Events', 'Tech', 'Portraits'].map((label, idx) => (
              <div key={label} className="flex-none w-36 h-48 rounded-3xl overflow-hidden relative group cursor-pointer shadow-lg">
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10" />
                <img 
                  src={`https://picsum.photos/seed/${idx + 50}/300/400`} 
                  alt={label} 
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                />
                <div className="absolute bottom-4 left-4 z-20">
                  <span className="text-white text-sm font-bold tracking-tight">{label}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

export default Search;
