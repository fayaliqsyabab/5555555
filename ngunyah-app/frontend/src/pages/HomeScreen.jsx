import { useState, useEffect } from 'react';
import { Search, SlidersHorizontal, MapPin, Star, Clock } from 'lucide-react';
import { fetchCategories, fetchRestaurants } from '../api/api';

const menuChips = [
  { label: 'Ayam', emoji: '🍗' },
  { label: 'Ikan', emoji: '🐟' },
  { label: 'Tahu Tempe', emoji: '🫘' },
  { label: 'Seafood', emoji: '🦐' },
  { label: 'Mie', emoji: '🍜' },
];

export default function HomeScreen({ onNavigate }) {
  const [categories, setCategories] = useState([]);
  const [restaurants, setRestaurants] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const [activeChip, setActiveChip] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    try {
      setLoading(true);
      const [cats, rests] = await Promise.all([
        fetchCategories(),
        fetchRestaurants({ sort: 'rating' })
      ]);
      setCategories(cats);
      setRestaurants(rests);
    } catch (err) {
      console.error('Error loading data:', err);
    } finally {
      setLoading(false);
    }
  }

  async function handleSearch(e) {
    e.preventDefault();
    if (!searchQuery.trim()) {
      loadData();
      return;
    }
    try {
      const results = await fetchRestaurants({ search: searchQuery });
      setRestaurants(results);
    } catch (err) {
      console.error('Search error:', err);
    }
  }

  function formatPrice(min, max) {
    if (max >= 50000) return '$$$';
    if (max >= 25000) return '$$';
    return '$';
  }

  if (loading) {
    return (
      <div className="px-5 pt-14 pb-24 animate-fade-in">
        <div className="skeleton h-10 w-48 mb-6" />
        <div className="skeleton h-12 w-full rounded-full mb-8" />
        <div className="skeleton h-6 w-24 mb-4" />
        <div className="flex gap-3 overflow-hidden mb-8">
          {[1,2,3].map(i => <div key={i} className="skeleton h-36 w-32 flex-shrink-0 rounded-2xl" />)}
        </div>
        <div className="skeleton h-6 w-36 mb-4" />
        <div className="flex gap-2 mb-8">
          {[1,2,3,4].map(i => <div key={i} className="skeleton h-9 w-20 rounded-full" />)}
        </div>
        {[1,2,3].map(i => <div key={i} className="skeleton h-28 w-full rounded-2xl mb-3" />)}
      </div>
    );
  }

  return (
    <div className="pb-24 animate-fade-in">
      {/* Top Bar */}
      <div className="sticky top-0 z-40 glass-effect px-5 pt-4 pb-3">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-primary/30">
              N
            </div>
            <h1 className="text-xl font-bold text-gradient-orange italic">
              Ngunyah di Depok
            </h1>
          </div>
          <button 
            id="filter-button"
            className="w-10 h-10 rounded-xl bg-dark-card flex items-center justify-center text-text-secondary hover:text-primary hover:bg-dark-card-light transition-all duration-300 cursor-pointer"
          >
            <SlidersHorizontal size={18} />
          </button>
        </div>

        {/* Search Bar */}
        <form onSubmit={handleSearch}>
          <div className="relative">
            <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted" />
            <input
              id="search-input"
              type="text"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              placeholder="Cari kuliner atau tempat makan..."
              className="w-full bg-dark-card border border-border rounded-full py-3 pl-11 pr-4 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/20 transition-all duration-300"
            />
          </div>
        </form>
      </div>

      <div className="px-5 pt-5">
        {/* Kategori Section */}
        <section className="mb-8">
          <h2 className="text-lg font-bold text-text-primary mb-4">Kategori</h2>
          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2 stagger-children">
            {categories.map((cat, idx) => (
              <button
                key={cat.category}
                id={`category-${cat.category.replace(/\s/g, '-')}`}
                onClick={() => onNavigate('category', { category: cat.category })}
                className="flex-shrink-0 w-[130px] group cursor-pointer"
                style={{ animationDelay: `${idx * 0.08}s` }}
              >
                <div className="relative h-[100px] w-full rounded-2xl overflow-hidden mb-2">
                  <img
                    src={cat.image_url}
                    alt={cat.category}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>
                <span className="text-sm font-semibold text-text-primary group-hover:text-primary transition-colors">
                  {cat.category}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Menu Andalan Section */}
        <section className="mb-8">
          <h2 className="text-lg font-bold text-text-primary mb-4">Menu Andalan</h2>
          <div className="flex flex-wrap gap-2">
            {menuChips.map(chip => (
              <button
                key={chip.label}
                id={`chip-${chip.label.replace(/\s/g, '-')}`}
                onClick={() => setActiveChip(activeChip === chip.label ? null : chip.label)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 cursor-pointer border
                  ${activeChip === chip.label
                    ? 'bg-primary text-white border-primary shadow-lg shadow-primary/30'
                    : 'bg-dark-card text-text-secondary border-border hover:border-primary/40 hover:text-text-primary'
                  }`}
              >
                <span className="text-base">{chip.emoji}</span>
                {chip.label}
              </button>
            ))}
          </div>
        </section>

        {/* Rekomendasi Terdekat Section */}
        <section className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-text-primary">Rekomendasi Terdekat</h2>
            <button 
              id="see-all-button"
              onClick={() => onNavigate('category', { category: null })}
              className="text-sm text-primary font-medium hover:text-primary-light transition-colors cursor-pointer"
            >
              Lihat Semua
            </button>
          </div>
          <div className="flex flex-col gap-3 stagger-children">
            {restaurants.slice(0, 6).map((rest, idx) => (
              <button
                key={rest.id}
                id={`restaurant-${rest.id}`}
                onClick={() => onNavigate('detail', { id: rest.id })}
                className="flex items-center gap-3 bg-dark-card rounded-2xl p-3 hover:bg-dark-card-light transition-all duration-300 group cursor-pointer text-left"
                style={{ animationDelay: `${idx * 0.08}s` }}
              >
                <div className="w-[90px] h-[80px] rounded-xl overflow-hidden flex-shrink-0">
                  <img
                    src={rest.image_url}
                    alt={rest.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h3 className="font-bold text-sm text-text-primary truncate">
                      {rest.name}
                    </h3>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-md flex-shrink-0
                      ${rest.status === 'BUKA' 
                        ? 'bg-success/20 text-success' 
                        : 'bg-danger/20 text-danger'
                      }`}>
                      {rest.status}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-text-secondary text-xs mb-1.5">
                    <MapPin size={12} />
                    <span>{rest.distance_km} km</span>
                    <span className="text-text-muted">•</span>
                    <span>{formatPrice(rest.price_min, rest.price_max)}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Star size={13} className="text-amber-400 fill-amber-400" />
                    <span className="text-sm font-semibold text-text-primary">{rest.rating}</span>
                    <span className="text-xs text-text-muted">({rest.review_count}+ ulasan)</span>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
