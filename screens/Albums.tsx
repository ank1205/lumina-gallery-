
import React from 'react';
import { api } from '../services/api';
import { Album } from '../types';

const Albums: React.FC = () => {
  const [albums, setAlbums] = React.useState<Album[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    async function loadAlbums() {
      try {
        const data = await api.getAlbums();
        setAlbums(data);
      } catch (error) {
        console.error("Failed to load albums:", error);
      } finally {
        setLoading(false);
      }
    }
    loadAlbums();
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center h-screen"><span className="material-symbols-outlined animate-spin text-4xl text-primary">progress_activity</span></div>;
  }

  return (
    <div className="flex flex-col min-h-screen pb-40">
      <header className="flex items-center justify-between px-6 pt-8 pb-4 bg-slate-50/80 dark:bg-background-dark/80 backdrop-blur-md sticky top-0 z-10">
        <h1 className="text-3xl font-bold tracking-tight">Albums</h1>
        <button className="text-primary font-semibold text-lg px-3 py-1 rounded-lg hover:bg-primary/10">Edit</button>
      </header>

      <main className="px-6 py-2">
        <div className="grid grid-cols-2 gap-x-6 gap-y-8">
          {albums.map((album) => (
            <div key={album.id} className="flex flex-col gap-3 group cursor-pointer">
              <div className="relative aspect-square w-full overflow-hidden rounded-3xl bg-slate-200 dark:bg-slate-800 shadow-sm border border-slate-200 dark:border-slate-700">
                {album.isHidden ? (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="material-symbols-outlined text-slate-400 text-5xl">visibility_off</span>
                  </div>
                ) : (
                  <div
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-110"
                    style={{ backgroundImage: `url('${album.imageUrl}')` }}
                  />
                )}

                {album.isFavorite && (
                  <div className="absolute bottom-3 right-3 bg-white/90 dark:bg-black/60 p-1.5 rounded-full shadow-lg">
                    <span className="material-symbols-outlined text-primary text-base fill">favorite</span>
                  </div>
                )}
              </div>
              <div>
                <h3 className="text-base font-bold">{album.name}</h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">{album.count.toLocaleString()} photos</p>
              </div>
            </div>
          ))}
        </div>
      </main>

      {/* FAB with text */}
      <div className="fixed bottom-28 right-6 z-40">
        <button className="flex items-center justify-center gap-2 rounded-2xl h-14 px-6 bg-primary text-white shadow-xl shadow-primary/30 hover:bg-primary/90 transition-all active:scale-95">
          <span className="material-symbols-outlined">add</span>
          <span className="font-bold tracking-wide">Create Album</span>
        </button>
      </div>
    </div>
  );
};

export default Albums;
