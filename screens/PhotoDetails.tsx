
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { api } from '../services/api';
import { Photo, Category } from '../types';
import { MOCK_CATEGORIES } from '../data/mockData';

const PhotoDetails: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [photo, setPhoto] = useState<Photo | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [description, setDescription] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      if (!id) return;
      try {
        const [photoData, categoriesData] = await Promise.all([
          api.getPhoto(id),
          api.getCategories()
        ]);
        setPhoto(photoData);
        setCategories(categoriesData);
        if (photoData) setDescription(photoData.description || '');
      } catch (error) {
        console.error("Failed to load photo details:", error);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [id]);

  if (loading) return <div className="flex items-center justify-center h-screen"><span className="material-symbols-outlined animate-spin text-4xl text-primary">progress_activity</span></div>;
  if (!photo) return <div className="flex items-center justify-center h-screen">Photo not found</div>;

  const handleMagicCaption = async () => {
    setIsGenerating(true);
    if (!photo) return;
    const newCaption = await api.generateCaption(photo.url);
    setDescription(newCaption);
    setIsGenerating(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-white dark:bg-slate-900 pb-24">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-4 border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 sticky top-0 z-30">
        <button
          onClick={() => navigate(-1)}
          className="text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 p-2 rounded-full transition-colors"
        >
          <span className="material-symbols-outlined">arrow_back</span>
        </button>
        <h1 className="text-lg font-semibold">Photo Details</h1>
        <button className="text-primary p-2">
          <span className="material-symbols-outlined">more_vert</span>
        </button>
      </header>

      <main className="flex-1 overflow-y-auto">
        {/* Preview */}
        <section className="p-4">
          <div className="relative group">
            <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden shadow-lg bg-slate-200 dark:bg-slate-800">
              <img
                src={photo.url}
                alt={photo.title}
                className="w-full h-full object-cover"
              />
            </div>
            <button className="absolute bottom-4 right-4 bg-black/40 backdrop-blur-md text-white p-2 rounded-full hover:bg-black/60 transition-colors">
              <span className="material-symbols-outlined text-sm">fullscreen</span>
            </button>
          </div>
        </section>

        {/* AI Action */}
        <section className="px-4 py-2">
          <button
            onClick={handleMagicCaption}
            disabled={isGenerating}
            className={`w-full py-3 rounded-xl flex items-center justify-center gap-2 border-2 border-dashed transition-all ${isGenerating ? 'border-primary/50 text-primary animate-pulse' : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:border-primary/50 hover:text-primary'}`}
          >
            <span className="material-symbols-outlined text-sm">auto_awesome</span>
            <span className="text-sm font-semibold">{isGenerating ? 'AI is thinking...' : 'Generate Smart Caption'}</span>
          </button>
        </section>

        {/* Description */}
        <section className="px-4 py-4">
          <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Description</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/50 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all resize-none text-base"
            rows={4}
            placeholder="Write a short caption..."
          />
        </section>

        {/* Category */}
        <section className="mt-4">
          <div className="px-4 flex items-center justify-between mb-3">
            <h2 className="text-sm font-semibold text-slate-700 dark:text-slate-300">Select Category</h2>
            <button className="text-primary text-xs font-medium">Add New</button>
          </div>
          <div className="flex gap-3 px-4 overflow-x-auto hide-scrollbar pb-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full shrink-0 transition-all active:scale-95 ${cat.name === photo.category
                  ? 'bg-primary text-white shadow-lg shadow-primary/20'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700'
                  }`}
              >
                <span className="material-symbols-outlined text-sm">{cat.icon}</span>
                <span className="text-sm font-medium">{cat.name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Meta Info */}
        <section className="px-4 mt-6 grid grid-cols-2 gap-4">
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800 shadow-sm">
            <p className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-1">Taken On</p>
            <p className="text-sm font-medium">{photo.date}</p>
          </div>
          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/30 border border-slate-100 dark:border-slate-800 shadow-sm">
            <p className="text-[10px] uppercase tracking-wider text-slate-500 dark:text-slate-400 font-bold mb-1">Location</p>
            <div className="flex items-center gap-1 overflow-hidden">
              <span className="material-symbols-outlined text-xs text-primary shrink-0">location_on</span>
              <p className="text-sm font-medium truncate">{photo.location}</p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="p-4 bg-white/80 dark:bg-slate-900/80 backdrop-blur-lg border-t border-slate-200 dark:border-slate-800 fixed bottom-0 left-0 right-0 z-40">
        <button
          onClick={() => navigate('/')}
          className="w-full bg-primary hover:bg-primary/90 text-white font-semibold py-4 rounded-2xl shadow-lg shadow-primary/30 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
        >
          <span className="material-symbols-outlined">library_add</span>
          Save to Library
        </button>
      </footer>
    </div>
  );
};

export default PhotoDetails;
