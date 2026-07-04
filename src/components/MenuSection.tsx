import React, { useState } from 'react';
import { MENU_CATEGORIES, menuData } from '../data';
import { handleTalabatClick, ORDERING_URL } from '../utils/navigation';
import { MenuCategoryName, MenuItem, MenuCategory } from '../types';
import { 
  Search, 
  Flame, 
  Sparkles, 
  ExternalLink, 
  Activity, 
  Info, 
  AlertTriangle, 
  Layers,
  Heart,
  ArrowUpDown
} from 'lucide-react';

export default function MenuSection() {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategoryName | 'all' | 'favorites'>('all');
  const [localSearchQuery, setLocalSearchQuery] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPriceRange, setSelectedPriceRange] = useState<'all' | '$' | '$$' | '$$$'>('all');
  const [sortBy, setSortBy] = useState<'default' | 'price-asc' | 'price-desc'>('default');
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('camel_cafe_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      return [];
    }
  });

  // Helper to find the parent category color metadata for any menu item
  const getCategoryForItem = (item: MenuItem): MenuCategory | undefined => {
    return MENU_CATEGORIES.find(cat => cat.items.some(i => i.id === item.id));
  };

  // Toggle favorite helper
  const toggleFavorite = (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setFavorites((prev) => {
      const updated = prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id];
      localStorage.setItem('camel_cafe_favorites', JSON.stringify(updated));
      return updated;
    });
  };

  // Filter items based on active parameters
  const getFilteredItems = (): MenuItem[] => {
    let result: MenuItem[] = [];

    menuData.forEach((item) => {
      const cat = getCategoryForItem(item);
      if (!cat) return;

      if (selectedCategory === 'favorites') {
        if (!favorites.includes(item.id)) return;
      } else if (selectedCategory !== 'all' && cat.id !== selectedCategory) {
        return;
      }

      // Price range filter
      if (selectedPriceRange !== 'all') {
        if (selectedPriceRange === '$' && item.price > 25) return;
        if (selectedPriceRange === '$$' && (item.price <= 25 || item.price > 55)) return;
        if (selectedPriceRange === '$$$' && item.price <= 55) return;
      }

      const query = searchQuery.trim().toLowerCase();
      const matchesSearch = 
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.description.toLowerCase().includes(query) ||
        (item.category && item.category.toLowerCase().includes(query)) ||
        (item.badge && item.badge.toLowerCase().includes(query)) ||
        (item.allergens && item.allergens.some(a => a.toLowerCase().includes(query)));

      if (matchesSearch) {
        result.push(item);
      }
    });

    // Apply Sorting
    if (sortBy === 'price-asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQuery(localSearchQuery);
  };

  const handleQuickTagClick = (tag: string) => {
    setLocalSearchQuery(tag);
    setSearchQuery(tag);
  };

  const handleClear = () => {
    setLocalSearchQuery('');
    setSearchQuery('');
  };

  const filteredItems = getFilteredItems();

  const categoriesToRender: { id: MenuCategoryName | 'all' | 'favorites'; label: string; bgClass: string; activeClass: string }[] = [
    { id: 'all', label: '📖 All Menu', bgClass: 'bg-brand-bg/50', activeClass: 'bg-brand-dark text-white border-brand-dark font-extrabold scale-102' },
    { id: 'favorites', label: `❤️ Favorites (${favorites.length})`, bgClass: 'bg-brand-bg/50', activeClass: 'bg-rose-600 text-white border-rose-500 shadow-sm font-extrabold scale-102' },
    { id: 'camel-milk', label: '🥛 Camel Milk Drinks', bgClass: 'bg-brand-bg/50', activeClass: 'bg-amber-700 text-white border-amber-600 shadow-sm font-extrabold scale-102' },
    { id: 'coffee', label: '☕️ Speciality Coffee', bgClass: 'bg-brand-bg/50', activeClass: 'bg-stone-800 text-white border-stone-700 shadow-sm font-extrabold scale-102' },
    { id: 'pastries', label: '🥐 Bakery & Croissant', bgClass: 'bg-brand-bg/50', activeClass: 'bg-orange-600 text-white border-brand-accent shadow-sm font-extrabold scale-102' },
    { id: 'sweets', label: '🍰 Cakes & Sweets', bgClass: 'bg-brand-bg/50', activeClass: 'bg-rose-700 text-white border-rose-600 shadow-sm font-extrabold scale-102' },
    { id: 'savories', label: '🥪 Sandwiches & Savories', bgClass: 'bg-brand-bg/50', activeClass: 'bg-emerald-800 text-white border-emerald-700 shadow-sm font-extrabold scale-102' },
    { id: 'acai', label: '🍇 Acai & Matchas', bgClass: 'bg-brand-bg/50', activeClass: 'bg-purple-800 text-white border-purple-700 shadow-sm font-extrabold scale-102' },
    { id: 'coolers', label: '🍹 Mojitos & Shakes', bgClass: 'bg-brand-bg/50', activeClass: 'bg-teal-700 text-white border-teal-600 shadow-sm font-extrabold scale-102' }
  ];

  const popularTags = [
    'Camel Milk', 'Spanish Latte', 'Croissant', 'Falafel', 'Brioche Buns', 'Acai Bowl', 'Cheesecake'
  ];

  return (
    <section id="menu-display" className="py-20 sm:py-24 bg-brand-bg overflow-hidden relative">
      <div className="absolute top-20 left-0 w-80 h-80 bg-brand-accent/5 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute bottom-20 right-0 w-96 h-96 bg-brand-dark/5 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Section Heading with status badge */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12 space-y-4">
          <div className="inline-flex items-center space-x-2 bg-brand-light border border-brand-border text-brand-dark text-[10px] font-mono font-bold uppercase px-3.5 py-1.5 rounded-full tracking-wider shadow-sm">
            <Layers className="w-3.5 h-3.5 text-brand-accent" />
            <span>Artisanal Gourmet Catalog</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black uppercase tracking-tighter text-brand-text">
            Explore All Camel's <span className="text-brand-accent">Cafe</span> Offerings
          </h2>
          <p className="text-brand-muted font-medium text-sm sm:text-base leading-relaxed">
            Taste Qatar's finest signature pasteurized camel milk recipes, seasonal double-shredded croissants, and artisanal savories on our complete Talabat roster.
          </p>
        </div>

        {/* Global Controls Grid */}
        <div className="bg-brand-light border border-brand-border rounded-2xl p-5 sm:p-7 space-y-6 mb-10 shadow-sm relative z-20">
          
          {/* Main search row */}
          <form onSubmit={handleSearchSubmit} className="space-y-4">
            <div className="flex flex-col md:flex-row items-stretch gap-3">
              <div className="relative flex-1">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none">
                  <Search className="h-4 w-4 text-brand-muted/70" />
                </div>
                <input
                  type="text"
                  value={localSearchQuery}
                  onChange={(e) => setLocalSearchQuery(e.target.value)}
                  placeholder="Search croissants, Saffron milk cake, camel milk, falafel, Tuna/Chicken Ciabatta..."
                  className="block w-full pl-10 pr-16 py-3 bg-brand-bg text-brand-text placeholder-brand-muted/50 text-sm border border-brand-border rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-brand-accent transition-all duration-300"
                />
                {localSearchQuery && (
                  <button
                    type="button"
                    onClick={handleClear}
                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[10px] font-black uppercase tracking-wider text-brand-accent hover:text-brand-dark transition-colors"
                  >
                    Clear
                  </button>
                )}
              </div>

              {/* Sort Dropdown */}
              <div className="relative min-w-[180px] flex items-stretch">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="block w-full py-3 pl-4 pr-10 bg-brand-bg text-brand-text text-xs font-black uppercase tracking-wider border border-brand-border rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-accent focus:border-brand-accent appearance-none cursor-pointer transition-all duration-300"
                >
                  <option value="default">Sort: Recommended</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-3.5 text-brand-muted/70">
                  <ArrowUpDown className="w-3.5 h-3.5" />
                </div>
              </div>

              <button
                type="submit"
                className="bg-brand-accent hover:bg-brand-accent-hover text-white px-7 py-3 rounded-xl font-black uppercase tracking-wider text-xs shadow-md transition-all duration-300 transform active:scale-97 hover:scale-102 flex items-center justify-center gap-2 md:min-w-[120px]"
              >
                <Search className="w-3.5 h-3.5" />
                <span>Search</span>
              </button>
            </div>

            {/* Quick tags display */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-brand-muted">
                Popular:
              </span>
              {popularTags.map((tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => handleQuickTagClick(tag)}
                  className={`text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md border transition-all duration-200 ${
                    searchQuery.toLowerCase() === tag.toLowerCase()
                      ? 'bg-brand-accent border-brand-accent text-white shadow-xs'
                      : 'bg-brand-bg border-brand-border text-brand-text hover:border-brand-accent hover:text-brand-accent'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          </form>

          {/* Color-Coded Category Selector Board */}
          <div className="pt-4 border-t border-brand-border/60">
            <span className="block text-center text-[10px] font-mono font-bold tracking-widest text-brand-muted uppercase mb-4">
              Filter By Gourmet Category
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {categoriesToRender.map((cat) => {
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-4 py-2 text-[10px] sm:text-xs font-black uppercase tracking-wider rounded-xl border transition-all duration-300 transform active:scale-95 shadow-xs ${
                      isActive
                        ? cat.activeClass
                        : 'bg-brand-bg text-brand-text hover:border-brand-accent border-brand-border hover:scale-102'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Price Range Selector Board */}
          <div className="pt-4 border-t border-brand-border/60">
            <span className="block text-center text-[10px] font-mono font-bold tracking-widest text-brand-muted uppercase mb-4">
              Filter By Price Tier
            </span>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {([
                { id: 'all', label: '💵 All Prices', desc: 'Show all price tiers' },
                { id: '$', label: '🪙 $ (≤25 QAR)', desc: 'Budget-friendly coffee & quick bites' },
                { id: '$$', label: '🏷️ $$ (26-55 QAR)', desc: 'Full meals, sandwiches & specialties' },
                { id: '$$$', label: '👑 $$$ (>55 QAR)', desc: 'Premium sharing boxes & whole cakes' },
              ] as const).map((range) => {
                const isActive = selectedPriceRange === range.id;
                return (
                  <button
                    key={range.id}
                    type="button"
                    onClick={() => setSelectedPriceRange(range.id)}
                    className={`px-4 py-2 text-[10px] sm:text-xs font-black uppercase tracking-wider rounded-xl border transition-all duration-300 transform active:scale-95 shadow-xs ${
                      isActive
                        ? 'bg-brand-dark text-white border-brand-dark font-extrabold scale-102'
                        : 'bg-brand-bg text-brand-text hover:border-brand-accent border-brand-border hover:scale-102'
                    }`}
                    title={range.desc}
                  >
                    {range.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* ======================================= */}
        {/* TRADITIONAL 2D COLOR-CODED ACCESSIBLE GRID DISPLAY MODE */}
        {/* ======================================= */}
        <div className="space-y-14">
          {filteredItems.length > 0 ? (
            (() => {
              // To group the currently filtered items back into their primary categories for structural reading
              const categoriesMap: { [key: string]: { category: MenuCategory; items: MenuItem[] } } = {};
              
              filteredItems.forEach((item) => {
                const cat = getCategoryForItem(item);
                if (!cat) return;
                if (!categoriesMap[cat.id]) {
                  categoriesMap[cat.id] = { category: cat, items: [] };
                }
                categoriesMap[cat.id].items.push(item);
              });

              return Object.values(categoriesMap).map((group) => {
                const { category, items } = group;
                return (
                  <div key={category.id} className="space-y-5">
                    {/* Sub-category Header with color bulb */}
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between border-b pb-3 border-brand-border/65">
                      <div className="space-y-1">
                        <div className="flex items-center space-x-2.5">
                          <span className={`inline-block w-4 h-4 rounded-full ${category.accentColor}`} />
                          <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-brand-text">
                            {category.title}
                          </h3>
                        </div>
                        <p className="text-brand-muted text-xs font-medium">
                          {category.description}
                        </p>
                      </div>
                      <span className="font-mono text-[9px] text-brand-muted uppercase tracking-widest font-black mt-1 sm:mt-0">
                        {items.length} Gourmet {items.length === 1 ? 'item' : 'items'}
                      </span>
                    </div>

                    {/* Responsive Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                      {items.map((item) => (
                        <a
                          key={item.id}
                          href={ORDERING_URL}
                          onClick={handleTalabatClick}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`group p-4 bg-brand-light rounded-xl border flex flex-col sm:flex-row gap-4 relative overflow-hidden focus:outline-none focus:ring-2 focus:ring-brand-accent transition-all duration-300 ease-out transform hover:-translate-y-1 hover:scale-[1.02] hover:shadow-lg hover:border-brand-accent/40 ${category.hoverColor} ${category.borderColor || 'border-brand-border'}`}
                        >
                          <div className="absolute top-2.5 right-2.5 opacity-0 group-hover:opacity-100 transition-opacity bg-brand-dark text-white p-1.5 rounded shadow z-20">
                            <ExternalLink className="w-3 h-3" />
                          </div>

                          {/* Thumbnail with load parameters */}
                          <div className="w-full sm:w-24 h-24 shrink-0 rounded-lg overflow-hidden relative bg-brand-bg border border-brand-border/30">
                            <img
                              src={item.image || 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&q=80&w=200'}
                              alt={item.name}
                              className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                              referrerPolicy="no-referrer"
                            />
                            {item.badge ? (
                              <div className="absolute top-1.5 left-1.5 bg-amber-500 text-white text-[7.5px] font-black font-mono px-1.5 py-0.5 rounded shadow flex items-center space-x-0.5">
                                <Sparkles className="w-2 h-2 fill-white" />
                                <span>{item.badge.toUpperCase()}</span>
                              </div>
                            ) : item.isPopular ? (
                              <div className="absolute top-1.5 left-1.5 bg-brand-accent text-white text-[7.5px] font-black font-mono px-1.5 py-0.5 rounded shadow flex items-center space-x-0.5">
                                <Sparkles className="w-2 h-2 fill-white" />
                                <span>POP</span>
                              </div>
                            ) : item.isDailyFresh ? (
                              <div className="absolute top-1.5 left-1.5 bg-emerald-600 text-white text-[7.5px] font-black font-mono px-1.5 py-0.5 rounded shadow flex items-center space-x-0.5">
                                <Flame className="w-2 h-2 fill-white" />
                                <span>FRESH</span>
                              </div>
                            ) : null}

                            {/* Bookmark / Favorite Heart Button */}
                            <button
                              type="button"
                              onClick={(e) => toggleFavorite(item.id, e)}
                              className="absolute bottom-1.5 right-1.5 z-20 p-1.5 bg-white/95 backdrop-blur-xs rounded-full shadow-md text-rose-500 hover:text-rose-600 hover:scale-110 active:scale-95 transition-all duration-200 border border-rose-100/50"
                              title={favorites.includes(item.id) ? "Remove from Favorites" : "Add to Favorites"}
                            >
                              <Heart className={`w-3 h-3 ${favorites.includes(item.id) ? 'fill-rose-500 text-rose-500' : 'text-rose-400'}`} />
                            </button>
                          </div>

                          {/* Info detailing */}
                          <div className="flex-1 flex flex-col justify-between space-y-2 text-left">
                            <div>
                              <div className="flex items-baseline justify-between z-10">
                                <h4 className="text-sm sm:text-base font-black uppercase text-brand-dark group-hover:text-brand-accent transition-colors">
                                  {item.name}
                                </h4>
                                <div className="flex items-center space-x-0.5 shrink-0 ml-1.5 bg-brand-bg px-2 py-0.5 rounded border border-brand-border">
                                  <span className="font-mono text-xs font-extrabold text-brand-accent">{item.price}</span>
                                  <span className="text-[8px] font-mono font-bold text-brand-muted uppercase">QAR</span>
                                </div>
                              </div>
                              <p className="text-brand-muted text-xs mt-1 font-semibold leading-relaxed line-clamp-2">
                                {item.description}
                              </p>
                            </div>

                            {/* Footer row details indicators */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5 border-t border-brand-border/60">
                              {item.calories && (
                                <div className="flex items-center space-x-1 text-[9px] font-mono font-extrabold text-brand-muted">
                                  <Activity className="w-3 h-3 text-brand-accent" />
                                  <span>{item.calories} kcal</span>
                                </div>
                              )}
                              
                              {item.allergens && item.allergens.length > 0 ? (
                                <div className="flex items-center space-x-1">
                                  <AlertTriangle className="w-3 h-3 text-brand-accent" />
                                  <span className="text-[8px] font-black text-brand-muted uppercase">
                                    Contains: {item.allergens.join(', ')}
                                  </span>
                                </div>
                              ) : (
                                <div className="text-[7.5px] font-mono font-black text-emerald-600 bg-emerald-50 px-1 py-0.5 rounded">
                                  Allergen-free choice available
                                </div>
                              )}
                            </div>
                          </div>
                        </a>
                      ))}
                    </div>
                  </div>
                );
              });
            })()
          ) : (
            <div className="text-center py-16 bg-brand-light rounded-2xl border border-dashed border-brand-border max-w-xl mx-auto px-6">
              {selectedCategory === 'favorites' ? (
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center mx-auto shadow-sm">
                    <Heart className="w-6 h-6 fill-rose-100" />
                  </div>
                  <p className="text-brand-text font-black uppercase text-base tracking-tight">
                    Your Favorites Deck is Empty
                  </p>
                  <p className="text-brand-muted text-xs font-semibold leading-relaxed">
                    Tag your beloved Camel's Cafe pastries, cakes, or signature camel milk drinks with the heart button to construct your private custom quick-order menu here.
                  </p>
                  <button
                    onClick={() => {
                      setSelectedCategory('all');
                    }}
                    className="mt-2 inline-flex items-center justify-center bg-brand-dark hover:bg-brand-accent text-white hover:text-white px-5 py-2.5 rounded-xl font-black uppercase tracking-wider text-[10px] shadow transition-all duration-300"
                  >
                    Browse Complete Menu
                  </button>
                </div>
              ) : (
                <>
                  <p className="text-brand-muted font-bold text-lg">
                    No items matched your filter options
                  </p>
                  <p className="text-brand-muted text-xs mt-1">
                    Try relaxing your search, category selection, or price tier.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setLocalSearchQuery('');
                      setSelectedCategory('all');
                      setSelectedPriceRange('all');
                      setSortBy('default');
                    }}
                    className="mt-4 text-xs font-black uppercase tracking-widest text-brand-accent hover:text-brand-dark underline"
                  >
                    Reset All Filters
                  </button>
                </>
              )}
            </div>
          )}
        </div>

        {/* Global info note footer calling back to direct Talabat order */}
        <div className="mt-14 bg-brand-light border border-brand-border rounded-2xl p-5 sm:p-7 flex flex-col md:flex-row items-center justify-between text-left gap-5 shadow-sm">
          <div className="flex items-start space-x-3">
            <div className="w-10 h-10 rounded-full bg-brand-dark shrink-0 flex items-center justify-center text-white">
              <Info className="w-5 h-5 text-brand-accent" />
            </div>
            <div>
              <h4 className="text-base font-black uppercase tracking-tight text-brand-dark">
                Live Qatar Talabat Intercept Active
              </h4>
              <p className="text-brand-muted text-xs sm:text-sm font-semibold leading-relaxed max-w-xl mt-0.5">
                Each card can be clicked to inspect details, and will take you directly to Camel's Cafe official Talabat interface for rapid delivery anywhere in Al Khor.
              </p>
            </div>
          </div>
          <a
            id="menu-foot-cta-direct"
            href={ORDERING_URL}
            onClick={handleTalabatClick}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full md:w-auto text-center bg-brand-accent hover:bg-brand-accent-hover text-white font-black uppercase tracking-widest text-xs py-3.5 px-6 rounded-full shadow transition-colors shrink-0"
          >
            Launch Talabat Order Deck
          </a>
        </div>

      </div>
    </section>
  );
}
