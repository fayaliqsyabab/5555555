import { useState, useEffect } from 'react';
import { Search, MapPin, Star, Compass, TrendingUp, Flame } from 'lucide-react';
import { fetchRestaurants, fetchCategories } from '../api/api';

export default function ExploreScreen({ onNavigate }) {
  const [restaurants, setRestaurants] = useState([]);
  const [categories, setCategories] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    searchRestaurants();
  }, [activeCategory]);

  async function loadData() {
    try {
      setLoading(true);
      const [rests, cats] = await Promise.all([
        fetchRestaurants(),
        fetchCategories()
      ]);
      setRestaurants(rests);
      setCategories(cats);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }

  async function searchRestaurants() {
    try {
      const params = {};
      if (activeCategory) params.category = activeCategory;
      if (searchQuery) params.search = searchQuery;
      const data = await fetchRestaurants(params);
      setRestaurants(data);
    } catch (err) {
      console.error(err);
    }
  }

  async function handleSearch(e) {
    e.preventDefault();
    searchRestaurants();
  }

  function formatPriceRange(min, max) {
    const fMin = min >= 1000 ? `Rp${Math.round(min / 1000)}rb` : `Rp${min}`;
    const fMax = max >= 1000 ? `Rp${Math.round(max / 1000)}rb` : `Rp${max}`;
    return `${fMin} - ${fMax}`;
  }

  return (
    <div className="pb-24 animate-fade-in">
      {/* Header */}
      <div className="sticky top-0 z-40 glass-effect px-5 pt-4 pb-3">
        <div className="flex items-center gap-3 mb-4">
          <Compass size={24} className="text-primary" />
          <h1 className="text-xl font-bold text-text-primary">Jelajahi Depok</h1>
        </div>
        <form onSubmit={handleSearch}>
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              id="explore-search"
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Cari berdasarkan nama atau area..."
              className="w-full bg-dark-card border border-border rounded-full py-3 pl-11 pr-4 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all"
            />
          </div>
        </form>
        
        {/* Category Filter Chips */}
        <div className="flex gap-2 overflow-x-auto no-scrollbar mt-3 pb-1">
          <button
            onClick={() => setActiveCategory(null)}
            className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer border
              ${!activeCategory 
                ? 'bg-primary border-primary text-white' 
                : 'bg-dark-card border-border text-text-secondary hover:border-primary/40'
              }`}
          >
            Semua
          </button>
          {categories.map(cat => (
            <button
              key={cat.category}
              onClick={() => setActiveCategory(cat.category === activeCategory ? null : cat.category)}
              className={`flex-shrink-0 px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer border
                ${activeCategory === cat.category
                  ? 'bg-primary border-primary text-white'
                  : 'bg-dark-card border-border text-text-secondary hover:border-primary/40'
                }`}
            >
              {cat.category}
            </button>
          ))}
        </div>
      </div>

      {/* Quiz Banner */}
      <div className="px-5 pt-5">
        <button
          id="quiz-banner"
          onClick={() => onNavigate('quiz')}
          className="w-full bg-gradient-to-r from-primary/20 to-primary/5 border border-primary/30 rounded-2xl p-4 flex items-center gap-4 mb-6 hover:from-primary/30 hover:to-primary/10 transition-all cursor-pointer text-left group"
        >
          <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
            <Flame size={24} className="text-primary" />
          </div>
          <div>
            <h3 className="font-bold text-text-primary text-sm">Kuis Kuliner Depok</h3>
            <p className="text-xs text-text-secondary mt-0.5">
              Uji pengetahuan kamu tentang kuliner Depok!
            </p>
          </div>
        </button>

        {/* Trending */}
        <div className="flex items-center gap-2 mb-4">
          <TrendingUp size={18} className="text-primary" />
          <h2 className="text-lg font-bold text-text-primary">Trending di Depok</h2>
        </div>

        {loading ? (
          <div className="flex flex-col gap-3">
            {[1,2,3,4].map(i => <div key={i} className="skeleton h-24 rounded-2xl" />)}
          </div>
        ) : (
          <div className="flex flex-col gap-3 stagger-children">
            {restaurants.map((rest, idx) => (
              <button
                key={rest.id}
                onClick={() => onNavigate('detail', { id: rest.id })}
                className="flex gap-3 bg-dark-card rounded-2xl p-3 hover:bg-dark-card-light transition-all group cursor-pointer text-left"
                style={{ animationDelay: `${idx * 0.05}s` }}
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={rest.image_url} alt={rest.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" loading="lazy" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-sm text-text-primary truncate mb-1">{rest.name}</h3>
                  <p className="text-xs text-primary font-medium mb-1">{formatPriceRange(rest.price_min, rest.price_max)}</p>
                  <div className="flex items-center gap-3 text-xs text-text-secondary">
                    <div className="flex items-center gap-1">
                      <MapPin size={11} />
                      <span>{rest.area}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star size={11} className="text-amber-400 fill-amber-400" />
                      <span>{rest.rating}</span>
                    </div>
                  </div>
                </div>
                <span className={`self-start text-[10px] font-bold px-2 py-0.5 rounded-md
                  ${rest.status === 'BUKA' ? 'bg-success/20 text-success' : 'bg-danger/20 text-danger'}`}>
                  {rest.status}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
