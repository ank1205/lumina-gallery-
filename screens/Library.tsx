
import React from 'react';
import { Link } from 'react-router-dom';
import { api } from '../services/api';
import { Photo, Category } from '../types';

const Library: React.FC = () => {
  const [photos, setPhotos] = React.useState<Photo[]>([]);
  const [categories, setCategories] = React.useState<Category[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    async function loadData() {
      try {
        const [photosData, categoriesData] = await Promise.all([
          api.getPhotos(),
          api.getCategories()
        ]);
        setPhotos(photosData);
        setCategories(categoriesData);
      } catch (error) {
        console.error("Failed to load library data:", error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, []);

  if (loading) {
    return <div className="flex items-center justify-center h-screen"><span className="material-symbols-outlined animate-spin text-4xl text-primary">progress_activity</span></div>;
  }

  return (
    <div className="flex flex-col pb-24">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-slate-50/80 dark:bg-background-dark/80 backdrop-blur-md px-4 pt-4 pb-2">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined text-primary text-3xl">photo_library</span>
            <h1 className="text-xl font-bold tracking-tight">Gallery</h1>
          </div>
          <button className="w-10 h-10 rounded-full bg-slate-200 dark:bg-slate-800 flex items-center justify-center overflow-hidden">
            <span className="material-symbols-outlined">account_circle</span>
          </button>
        </div>
        <div className="relative group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <span className="material-symbols-outlined text-slate-400 group-focus-within:text-primary transition-colors">search</span>
          </div>
          <input
            type="text"
            placeholder="Search photos, albums, or dates..."
            className="block w-full pl-10 pr-3 py-3 bg-white dark:bg-slate-800 border-none rounded-xl focus:ring-2 focus:ring-primary/50 text-sm placeholder-slate-500 shadow-sm"
          />
        </div>
      </header>

      <main className="mt-2 space-y-6">
        {/* Categories Section */}
        <section>
          <div className="flex items-center justify-between px-4 py-3">
            <h2 className="text-lg font-bold">Categories</h2>
            <button className="text-primary text-sm font-medium">View All</button>
          </div>
          <div className="flex overflow-x-auto gap-4 px-4 pb-4 hide-scrollbar">
            {categories.map((cat) => (
              <div key={cat.id} className="flex-shrink-0 w-40 group cursor-pointer">
                <div
                  className="w-full aspect-square rounded-2xl bg-cover bg-center mb-2 shadow-md border border-slate-200 dark:border-slate-700 transition-transform group-hover:scale-[1.02]"
                  style={{ backgroundImage: `url('${cat.imageUrl}')` }}
                />
                <h3 className="font-semibold text-sm">{cat.name}</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{cat.count} Photos</p>
              </div>
            ))}
          </div>
        </section>

        {/* Recent Uploads Section */}
        <section className="px-4">
          <div className="flex items-center justify-between py-3">
            <h2 className="text-lg font-bold">Recent Uploads</h2>
            <div className="flex gap-2">
              <button className="material-symbols-outlined text-slate-400 p-1">grid_view</button>
              <button className="material-symbols-outlined text-slate-400 p-1">sort</button>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {photos.map((photo) => (
              <Link
                key={photo.id}
                to={`/photo/${photo.id}`}
                className="flex flex-col group cursor-pointer"
              >
                <div className="w-full aspect-[4/5] rounded-2xl overflow-hidden bg-slate-200 dark:bg-slate-800 shadow-sm">
                  <img
                    src={photo.url}
                    alt={photo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="py-2">
                  <p className="text-sm font-medium truncate">{photo.title}</p>
                  <p className="text-[10px] text-slate-500 uppercase tracking-wider">{photo.date}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      {/* FAB */}
      <button className="fixed bottom-24 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-lg shadow-primary/30 flex items-center justify-center active:scale-95 transition-transform z-40">
        <span className="material-symbols-outlined text-3xl">add</span>
      </button>
    </div>
  );
};

export default Library;
