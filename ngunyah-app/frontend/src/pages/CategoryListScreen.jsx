import { useState, useEffect } from 'react';
import { ArrowLeft, Search, SlidersHorizontal, Bookmark, Clock, Star } from 'lucide-react';
import { fetchRestaurants } from '../api/api';

export default function CategoryListScreen({ category, onNavigate, onBack }) {
  const [restaurants, setRestaurants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [savedIds, setSavedIds] = useState(new Set());

  useEffect(() => {
    loadRestaurants();
  }, [category]);

  async function loadRestaurants() {
    try {
      setLoading(true);
      const params = category ? { category } : {};
      const data = await fetchRestaurants(params);
      setRestaurants(data);
    } catch (err) {
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  }

  function toggleSave(e, id) {
    e.stopPropagation();
    setSavedIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  function formatPriceRange(min, max) {
    const fMin = min >= 1000 ? `Rp${Math.round(min / 1000)}rb` : `Rp${min}`;
    const fMax = max >= 1000 ? `Rp${Math.round(max / 1000)}rb` : `Rp${max}`;
    return `${fMin} - ${fMax}`;
  }

  function estimateTime(distance) {
    return `${Math.round(distance * 8 + 5)} mnt`;
  }

  return (
    <div className="pb-24 animate-fade-in">
      {/* Top Bar */}
      <div className="sticky top-0 z-40 glass-effect px-5 py-4">
        <div className="flex items-center justify-between">
          <button 
            id="back-button"
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-dark-card flex items-center justify-center text-text-secondary hover:text-primary hover:bg-dark-card-light transition-all duration-300 cursor-pointer"
          >
            <ArrowLeft size={20} />
          </button>
          <h1 className="text-lg font-bold text-text-primary">
            {category || 'Semua Restoran'}
          </h1>
          <div className="flex items-center gap-2">
            <button className="w-10 h-10 rounded-xl bg-dark-card flex items-center justify-center text-text-secondary hover:text-primary hover:bg-dark-card-light transition-all cursor-pointer">
              <Search size={18} />
            </button>
            <button className="w-10 h-10 rounded-xl bg-dark-card flex items-center justify-center text-text-secondary hover:text-primary hover:bg-dark-card-light transition-all cursor-pointer">
              <SlidersHorizontal size={18} />
            </button>
          </div>
        </div>
        <p className="text-sm text-text-secondary mt-3">
          Menampilkan {restaurants.length} tempat makan terdekat
        </p>
      </div>

      {/* Grid */}
      <div className="px-4 pt-4">
        {loading ? (
          <div className="grid grid-cols-2 gap-3">
            {[1,2,3,4].map(i => (
              <div key={i} className="skeleton rounded-2xl h-[240px]" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 stagger-children">
            {restaurants.map((rest, idx) => (
              <button
                key={rest.id}
                id={`grid-restaurant-${rest.id}`}
                onClick={() => onNavigate('detail', { id: rest.id })}
                className="bg-dark-card rounded-2xl overflow-hidden hover:bg-dark-card-light transition-all duration-300 group cursor-pointer text-left"
                style={{ animationDelay: `${idx * 0.06}s` }}
              >
                {/* Photo */}
                <div className="relative h-[140px] w-full overflow-hidden">
                  <img
                    src={rest.image_url}
                    alt={rest.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <button
                    onClick={(e) => toggleSave(e, rest.id)}
                    className={`absolute top-2 right-2 w-8 h-8 rounded-lg flex items-center justify-center transition-all cursor-pointer
                      ${savedIds.has(rest.id) 
                        ? 'bg-primary text-white' 
                        : 'bg-black/40 backdrop-blur-sm text-white/70 hover:text-white'
                      }`}
                  >
                    <Bookmark size={14} fill={savedIds.has(rest.id) ? 'currentColor' : 'none'} />
                  </button>
                </div>

                {/* Info */}
                <div className="p-3">
                  <h3 className="font-bold text-sm text-text-primary truncate mb-1">
                    {rest.name}
                  </h3>
                  <p className="text-xs text-primary font-medium mb-2">
                    {formatPriceRange(rest.price_min, rest.price_max)}
                  </p>
                  <div className="flex items-center justify-between text-xs text-text-secondary">
                    <div className="flex items-center gap-1">
                      <Clock size={11} />
                      <span>{estimateTime(rest.distance_km)}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star size={11} className="text-amber-400 fill-amber-400" />
                      <span className="font-semibold text-text-primary">{rest.rating}</span>
                    </div>
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
