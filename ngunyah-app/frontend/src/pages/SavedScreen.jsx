import { Bookmark, Heart } from 'lucide-react';

export default function SavedScreen({ onNavigate }) {
  return (
    <div className="pb-24 animate-fade-in">
      {/* Header */}
      <div className="sticky top-0 z-40 glass-effect px-5 pt-4 pb-3">
        <div className="flex items-center gap-3">
          <Bookmark size={24} className="text-primary" />
          <h1 className="text-xl font-bold text-text-primary">Tersimpan</h1>
        </div>
      </div>

      <div className="px-5 pt-12">
        <div className="flex flex-col items-center justify-center text-center">
          <div className="w-24 h-24 rounded-full bg-dark-card flex items-center justify-center mb-6">
            <Heart size={40} className="text-text-muted" />
          </div>
          <h2 className="text-lg font-bold text-text-primary mb-2">
            Belum Ada Favorit
          </h2>
          <p className="text-sm text-text-secondary max-w-[260px] leading-relaxed">
            Simpan restoran favoritmu dengan menekan ikon bookmark pada kartu restoran.
          </p>
          <button
            onClick={() => onNavigate('home')}
            className="mt-6 px-6 py-3 rounded-full bg-primary hover:bg-primary-dark text-white font-medium text-sm transition-all shadow-lg shadow-primary/30 cursor-pointer"
          >
            Jelajahi Restoran
          </button>
        </div>
      </div>
    </div>
  );
}
