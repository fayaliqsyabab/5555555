import { useState, useEffect } from 'react';
import { ArrowLeft, Bookmark, Clock, Banknote, MapPin, Star, Navigation } from 'lucide-react';
import { fetchRestaurantDetail } from '../api/api';

export default function DetailScreen({ restaurantId, onBack }) {
  const [restaurant, setRestaurant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    loadDetail();
  }, [restaurantId]);

  async function loadDetail() {
    try {
      setLoading(true);
      const data = await fetchRestaurantDetail(restaurantId);
      setRestaurant(data);
    } catch (err) {
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  }

  function formatPrice(val) {
    return val >= 1000 ? `Rp${Math.round(val / 1000)}rb` : `Rp${val}`;
  }

  function handleMaps() {
    if (restaurant?.latitude && restaurant?.longitude) {
      window.open(
        `https://www.google.com/maps/search/?api=1&query=${restaurant.latitude},${restaurant.longitude}`,
        '_blank'
      );
    }
  }

  if (loading) {
    return (
      <div className="animate-fade-in">
        <div className="skeleton h-[45vh] w-full" />
        <div className="px-5 pt-6">
          <div className="skeleton h-8 w-48 mb-4" />
          <div className="flex gap-2 mb-4">
            {[1,2,3].map(i => <div key={i} className="skeleton h-8 w-28 rounded-full" />)}
          </div>
          <div className="skeleton h-20 w-full rounded-xl mb-6" />
          <div className="skeleton h-6 w-32 mb-3" />
          <div className="flex gap-4">
            {[1,2,3,4].map(i => <div key={i} className="skeleton h-20 w-20 rounded-full" />)}
          </div>
        </div>
      </div>
    );
  }

  if (!restaurant) return null;

  return (
    <div className="pb-24 animate-fade-in">
      {/* Hero Image */}
      <div className="relative h-[42vh] w-full overflow-hidden">
        <img
          src={restaurant.image_url}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-transparent to-black/30" />
        
        {/* Overlay Buttons */}
        <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
          <button
            id="detail-back-button"
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-black/30 backdrop-blur-md flex items-center justify-center text-white hover:bg-black/50 transition-all cursor-pointer"
          >
            <ArrowLeft size={20} />
          </button>
          <button
            id="detail-save-button"
            onClick={() => setSaved(!saved)}
            className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all cursor-pointer
              ${saved 
                ? 'bg-primary text-white' 
                : 'bg-black/30 backdrop-blur-md text-white hover:bg-black/50'
              }`}
          >
            <Bookmark size={20} fill={saved ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      {/* Detail Panel */}
      <div className="relative -mt-8 bg-dark-bg rounded-t-[28px] px-5 pt-6">
        {/* Name + Rating */}
        <div className="flex items-start justify-between mb-4">
          <h1 className="text-2xl font-bold text-text-primary flex-1 pr-3 leading-tight">
            {restaurant.name}
          </h1>
          <div className="flex items-center gap-1.5 bg-primary/15 px-3 py-1.5 rounded-xl flex-shrink-0">
            <Star size={16} className="text-primary fill-primary" />
            <span className="text-primary font-bold text-sm">{restaurant.rating}</span>
          </div>
        </div>

        {/* Info Chips */}
        <div className="flex flex-wrap gap-2 mb-5">
          <div className="flex items-center gap-1.5 bg-dark-card border border-border rounded-full px-3.5 py-2 text-xs">
            <Clock size={13} className="text-primary" />
            <span className="text-text-secondary">
              {restaurant.status === 'BUKA' ? 'Buka' : 'Tutup'} ({restaurant.opening_hours})
            </span>
          </div>
          <div className="flex items-center gap-1.5 bg-dark-card border border-border rounded-full px-3.5 py-2 text-xs">
            <Banknote size={13} className="text-primary" />
            <span className="text-text-secondary">
              {formatPrice(restaurant.price_min)} - {formatPrice(restaurant.price_max)}
            </span>
          </div>
          <div className="flex items-center gap-1.5 bg-dark-card border border-border rounded-full px-3.5 py-2 text-xs">
            <MapPin size={13} className="text-primary" />
            <span className="text-text-secondary">{restaurant.distance_km} km</span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-text-secondary leading-relaxed mb-6">
          {restaurant.description}
        </p>

        <div className="border-t border-border my-5" />

        {/* Menu Unggulan */}
        {restaurant.menu_items && restaurant.menu_items.length > 0 && (
          <section>
            <h2 className="text-lg font-bold text-text-primary mb-4">Menu Unggulan</h2>
            <div className="flex gap-5 overflow-x-auto no-scrollbar pb-4 stagger-children">
              {restaurant.menu_items.map((item, idx) => (
                <div
                  key={item.id}
                  className="flex flex-col items-center flex-shrink-0 group"
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="w-[72px] h-[72px] rounded-full overflow-hidden border-2 border-border group-hover:border-primary transition-colors duration-300 mb-2">
                    <img
                      src={item.image_url}
                      alt={item.name}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                  <span className="text-xs text-text-secondary text-center w-[80px] leading-tight">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-[390px] p-4 glass-effect border-t border-border">
        <button
          id="maps-button"
          onClick={handleMaps}
          className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-full transition-all duration-300 shadow-lg shadow-primary/30 animate-pulse-glow cursor-pointer"
        >
          <Navigation size={18} />
          <span>Lihat di Maps</span>
        </button>
      </div>
    </div>
  );
}
