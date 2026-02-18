
import React from 'react';

const Settings: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen pb-32">
      <header className="sticky top-0 z-20 bg-slate-50/80 dark:bg-background-dark/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="flex items-center p-4 justify-between max-w-2xl mx-auto">
          <div className="flex items-center gap-3">
            <span className="material-symbols-outlined cursor-pointer hover:bg-slate-200 dark:hover:bg-slate-800 p-2 rounded-full transition-colors">arrow_back</span>
            <h1 className="text-xl font-bold">Settings</h1>
          </div>
          <button className="text-primary font-bold text-sm">Done</button>
        </div>
      </header>

      <main className="max-w-2xl mx-auto px-4 py-8 space-y-10">
        {/* Account Section */}
        <section>
          <h2 className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400 px-2 mb-4">Account</h2>
          <div className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden shadow-sm border border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-4 p-5 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer border-b border-slate-100 dark:border-slate-800">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center overflow-hidden border-2 border-primary/20">
                <img 
                  src="https://picsum.photos/seed/alex/150" 
                  alt="Alex Johnson" 
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-1">
                <p className="font-bold text-xl">Alex Johnson</p>
                <p className="text-sm text-slate-500 dark:text-slate-400">alex.johnson@icloud.com</p>
              </div>
              <span className="material-symbols-outlined text-slate-400">chevron_right</span>
            </div>
            <div className="flex items-center gap-4 p-5 hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer">
              <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-900/30 text-primary flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-2xl">person</span>
              </div>
              <p className="flex-1 font-semibold">Personal Information</p>
              <span className="material-symbols-outlined text-slate-400">chevron_right</span>
            </div>
          </div>
        </section>

        {/* Storage Section */}
        <section>
          <h2 className="text-[11px] font-bold uppercase tracking-[0.1em] text-slate-400 px-2 mb-4">Storage</h2>
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 shadow-sm border border-slate-200 dark:border-slate-800 space-y-6">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-sm font-semibold text-slate-400 mb-1">Cloud Storage</p>
                <p className="font-bold text-2xl">128.4 GB <span className="text-sm font-normal text-slate-400">of 2 TB</span></p>
              </div>
              <button className="px-5 py-2.5 bg-primary text-white text-xs font-bold rounded-xl shadow-lg shadow-primary/20 hover:bg-primary/90 transition-all active:scale-95">Upgrade</button>
            </div>
            <div className="w-full h-3 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden flex shadow-inner">
              <div className="h-full bg-primary rounded-full" style={{ width: '45%' }}></div>
              <div className="h-full bg-primary/40 rounded-r-full" style={{ width: '15%' }}></div>
            </div>
            <div className="flex gap-6 text-xs font-bold">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-primary"></div>
                <span className="text-slate-500 dark:text-slate-400">Photos</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-primary/40"></div>
                <span className="text-slate-500 dark:text-slate-400">Videos</span>
              </div>
            </div>
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-slate-400">auto_awesome</span>
                <p className="text-sm font-bold">Optimize Device Storage</p>
              </div>
              <div className="w-12 h-6 bg-primary rounded-full relative cursor-pointer shadow-sm">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-md"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Actions */}
        <button className="w-full py-5 text-red-500 font-bold bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 hover:bg-red-50 dark:hover:bg-red-900/10 shadow-sm transition-all active:scale-[0.98]">
          Sign Out
        </button>
      </main>
    </div>
  );
};

export default Settings;
