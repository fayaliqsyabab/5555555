import { User, Settings, HelpCircle, LogOut, ChevronRight, Star, MapPin, Utensils } from 'lucide-react';

export default function ProfileScreen() {
  const stats = [
    { label: 'Dikunjungi', value: '12', icon: MapPin },
    { label: 'Ulasan', value: '8', icon: Star },
    { label: 'Favorit', value: '5', icon: Utensils },
  ];

  const menuItems = [
    { label: 'Pengaturan', icon: Settings },
    { label: 'Bantuan', icon: HelpCircle },
    { label: 'Keluar', icon: LogOut },
  ];

  return (
    <div className="pb-24 animate-fade-in">
      {/* Header */}
      <div className="sticky top-0 z-40 glass-effect px-5 pt-4 pb-3">
        <div className="flex items-center gap-3">
          <User size={24} className="text-primary" />
          <h1 className="text-xl font-bold text-text-primary">Profil</h1>
        </div>
      </div>

      <div className="px-5 pt-6">
        {/* Avatar Card */}
        <div className="bg-dark-card rounded-2xl p-6 flex flex-col items-center mb-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary-light flex items-center justify-center text-white text-2xl font-bold mb-3 shadow-xl shadow-primary/30">
            F
          </div>
          <h2 className="text-lg font-bold text-text-primary">Foodie Depok</h2>
          <p className="text-sm text-text-secondary">@foodiedepok</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          {stats.map(stat => {
            const Icon = stat.icon;
            return (
              <div key={stat.label} className="bg-dark-card rounded-2xl p-4 flex flex-col items-center">
                <Icon size={18} className="text-primary mb-2" />
                <span className="text-lg font-bold text-text-primary">{stat.value}</span>
                <span className="text-[10px] text-text-secondary">{stat.label}</span>
              </div>
            );
          })}
        </div>

        {/* Menu */}
        <div className="bg-dark-card rounded-2xl overflow-hidden">
          {menuItems.map((item, idx) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={`w-full flex items-center justify-between px-5 py-4 hover:bg-dark-card-light transition-all cursor-pointer text-left
                  ${idx < menuItems.length - 1 ? 'border-b border-border' : ''}`}
              >
                <div className="flex items-center gap-3">
                  <Icon size={18} className="text-text-secondary" />
                  <span className="text-sm text-text-primary font-medium">{item.label}</span>
                </div>
                <ChevronRight size={16} className="text-text-muted" />
              </button>
            );
          })}
        </div>

        {/* App Info */}
        <p className="text-center text-xs text-text-muted mt-8">
          Ngunyah di Depok v1.0.0
        </p>
      </div>
    </div>
  );
}
