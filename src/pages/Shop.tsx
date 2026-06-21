import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PRODUCTS, CATEGORIES } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useApp } from '../context/AppContext';
import { Search, SlidersHorizontal, Grid, List, RefreshCw, Star, Heart, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ShopProps {
  onOpenCart: () => void;
}

export default function Shop({ onOpenCart }: ShopProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const { wishlist, isInWishlist } = useApp();

  // Filters state from search params or default
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '');
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || 'all');
  const [priceRange, setPriceRange] = useState(2000000); // ₦2 Million limit
  const [selectedStock, setSelectedStock] = useState('all');
  const [selectedPopularity, setSelectedPopularity] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  // Calculate active filters count for badge display
  const activeFilterCount = [
    searchQuery !== '' ? 1 : 0,
    priceRange !== 2000000 ? 1 : 0,
    selectedStock !== 'all' ? 1 : 0,
    selectedPopularity !== 'all' ? 1 : 0,
  ].reduce((a, b) => a + b, 0);

  // Sync URL Params changed externally
  useEffect(() => {
    const qValue = searchParams.get('q');
    if (qValue !== null) {
      setSearchQuery(qValue);
    } else {
      setSearchQuery('');
    }

    const catValue = searchParams.get('category');
    if (catValue !== null) {
      setSelectedCategory(catValue);
    } else {
      setSelectedCategory('all');
    }

    const filterType = searchParams.get('filter');
    if (filterType === 'bestsellers') {
      setSelectedPopularity('bestsellers');
    } else if (filterType === 'newarrivals') {
      setSelectedPopularity('newarrivals');
    } else if (filterType === 'wishlist') {
      setSelectedPopularity('wishlist');
    } else {
      setSelectedPopularity('all');
    }
  }, [searchParams]);

  // Handle category selector click
  const handleCategoryClick = (catId: string) => {
    setSelectedCategory(catId);
    setSearchParams((prev) => {
      if (catId === 'all') {
        prev.delete('category');
      } else {
        prev.set('category', catId);
      }
      return prev;
    });
  };

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('all');
    setPriceRange(2000000);
    setSelectedStock('all');
    setSelectedPopularity('all');
    setSortBy('newest');
    setSearchParams({});
  };

  // Filter and Sort execution
  const filteredProducts = PRODUCTS.filter((p) => {
    // 1. Text Search query Match
    const matchesSearch =
      searchQuery.trim() === '' ||
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.sku.toLowerCase().includes(searchQuery.toLowerCase());

    // 2. Category Match
    const matchesCategory = selectedCategory === 'all' || p.category === selectedCategory;

    // 3. Price Limit
    const matchesPrice = p.price <= priceRange;

    // 4. Stock Availability match
    const matchesStock =
      selectedStock === 'all' ||
      (selectedStock === 'in-stock' && p.availability !== 'out-of-stock') ||
      (selectedStock === 'out-of-stock' && p.availability === 'out-of-stock');

    // 5. Special tags (Bestseller, New, Wishlist)
    let matchesSpecial = true;
    if (selectedPopularity === 'bestsellers') matchesSpecial = !!p.isBestSeller;
    if (selectedPopularity === 'newarrivals') matchesSpecial = !!p.isNewArrival;
    if (selectedPopularity === 'wishlist') matchesSpecial = isInWishlist(p.id);

    return matchesSearch && matchesCategory && matchesPrice && matchesStock && matchesSpecial;
  }).sort((a, b) => {
    // Sorting mechanics
    if (sortBy === 'newest') return b.isNewArrival ? 1 : -1;
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'popularity') return b.rating - a.rating;
    return 0;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 min-h-screen select-none">
      
      {/* Page Title & Breadcrumb Header */}
      <div className="text-left border-b border-gray-100 pb-6 relative">
        <span className="text-xs font-mono font-bold uppercase text-brand-red tracking-widest block mb-1">
          Bavidex Facility Inventory
        </span>
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-dark uppercase tracking-tight">
          Shop Our Catalog
        </h1>
        <p className="text-xs text-gray-400 mt-1 max-w-sm">
          Displaying {filteredProducts.length} high-fidelity gym workout machines
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
               {/* FILTERS PANEL on Left (Desktop Mode) */}
        <div className="hidden lg:flex lg:flex-col lg:col-span-3 bg-white border border-gray-100 rounded-2xl p-6 shadow-sm gap-8 sticky top-28 text-left">
          <div className="flex items-center justify-between border-b border-gray-100 pb-3">
            <h3 className="font-heading font-extrabold text-sm text-gray-900 flex items-center gap-2 uppercase">
              <SlidersHorizontal className="w-4 h-4 text-brand-red" /> Filter Equipment
            </h3>
            <button
              onClick={handleResetFilters}
              className="text-xs font-mono font-bold text-gray-400 hover:text-brand-red flex items-center gap-1 transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3 h-3" /> Reset
            </button>
          </div>

          {/* Real-time search input inside filter */}
          <div className="space-y-2">
            <label className="text-xs font-bold font-mono tracking-wider text-gray-500 uppercase">Search Keywords</label>
            <div className="relative flex items-center">
              <input
                type="text"
                placeholder="Search treadmill, wheel, set..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 focus:border-brand-red focus:bg-white text-xs pl-9 pr-3 py-2.5 rounded-xl outline-none font-mono"
              />
              <Search className="w-4 h-4 text-gray-400 absolute left-3" />
            </div>
          </div>

          {/* Price range filter */}
          <div className="space-y-3">
            <div className="flex justify-between items-baseline text-xs font-mono">
              <label className="font-bold text-gray-500 uppercase tracking-wider">Max Price</label>
              <span className="text-brand-red font-bold">₦{priceRange.toLocaleString()}</span>
            </div>
            <input
              type="range"
              min="40000"
              max="2000000"
              step="50000"
              value={priceRange}
              onChange={(e) => setPriceRange(Number(e.target.value))}
              className="w-full accent-brand-red h-1.5 bg-gray-100 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-400 font-mono">
              <span>₦40K</span>
              <span>₦2M+</span>
            </div>
          </div>

          {/* Availability filter */}
          <div className="space-y-2">
            <label className="text-xs font-bold font-mono tracking-wider text-gray-500 uppercase block">Availability</label>
            <div className="grid grid-cols-3 gap-2 font-mono text-[10px] font-bold text-center">
              <button
                onClick={() => setSelectedStock('all')}
                className={`py-2 rounded-lg border cursor-pointer transition-all ${
                  selectedStock === 'all'
                    ? 'bg-brand-dark text-white border-brand-dark'
                    : 'bg-white text-gray-500 border-gray-200 hover:border-brand-dark'
                }`}
              >
                All
              </button>
              <button
                onClick={() => setSelectedStock('in-stock')}
                className={`py-2 rounded-lg border cursor-pointer transition-all ${
                  selectedStock === 'in-stock'
                    ? 'bg-brand-dark text-white border-brand-dark'
                    : 'bg-white text-gray-500 border-gray-200 hover:border-brand-dark'
                }`}
              >
                In Stock
              </button>
              <button
                onClick={() => setSelectedStock('out-of-stock')}
                className={`py-2 rounded-lg border cursor-pointer transition-all ${
                  selectedStock === 'out-of-stock'
                    ? 'bg-brand-dark text-white border-brand-dark'
                    : 'bg-white text-gray-500 border-gray-200 hover:border-brand-dark'
                }`}
              >
                Sold Out
              </button>
            </div>
          </div>

          {/* Category Dropdown options */}
          <div className="space-y-2">
            <label className="text-xs font-bold font-mono tracking-wider text-gray-500 uppercase block">Collection Series</label>
            <div className="space-y-1">
              {['bestsellers', 'newarrivals', 'wishlist'].map((pop) => (
                <button
                  key={pop}
                  onClick={() => setSelectedPopularity(selectedPopularity === pop ? 'all' : pop)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-mono font-semibold flex items-center justify-between cursor-pointer transition-all ${
                    selectedPopularity === pop
                      ? 'bg-red-50 text-brand-red border-l-3 border-brand-red'
                      : 'hover:bg-gray-50 text-gray-600'
                  }`}
                >
                  <span className="capitalize">{pop === 'bestsellers' ? '⭐ Best Sellers' : pop === 'newarrivals' ? '✨ New Arrivals' : '❤️ My Wishlist'}</span>
                  {pop === 'wishlist' && (
                    <span className="bg-brand-dark text-white text-[10px] font-bold px-1.5 rounded-full">
                      {wishlist.length}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* SHOP MAIN AREA on Right */}
        <div className="lg:col-span-9 space-y-6">
          
          {/* Top Sort & Category quick tags */}
          <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between overflow-hidden">
            {/* Quick Categories filter */}
            <div className="flex gap-2 pb-2 md:pb-0 overflow-x-auto max-w-full scrollbar-none snap-x touch-pan-x flex-nowrap" style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}>
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => handleCategoryClick(cat.id)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-heading font-extrabold whitespace-nowrap tracking-tight transition-all cursor-pointer shrink-0 snap-start ${
                    selectedCategory === cat.id
                      ? 'bg-brand-red text-white shadow-sm'
                      : 'bg-white text-gray-600 hover:bg-gray-150 shadow-xs border border-gray-100'
                  }`}
                >
                  {cat.name}
                </button>
              ))}
            </div>

            {/* Mobile Filters and Sort Controls */}
            <div className="flex items-center justify-between md:justify-end gap-3 border-t md:border-t-0 pt-3 md:pt-0 border-gray-100 shrink-0">
              {/* Trigger button for mobile/tablet filters */}
              <button
                onClick={() => setIsMobileFilterOpen(true)}
                className="lg:hidden flex items-center gap-2 px-3.5 py-1.5 bg-white border border-gray-200 hover:border-brand-red rounded-lg font-heading font-extrabold text-xs text-gray-700 cursor-pointer transition-all shadow-xs relative"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 text-brand-red" />
                <span>Filters</span>
                {activeFilterCount > 0 && (
                  <span className="flex h-4.5 w-4.5 items-center justify-center rounded-full bg-brand-red text-[9px] font-bold text-white font-mono">
                    {activeFilterCount}
                  </span>
                )}
              </button>

              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="text-gray-400">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-white border border-gray-200 px-3 py-1.5 rounded-lg font-bold text-gray-700 outline-none focus:border-brand-red cursor-pointer"
                >
                  <option value="newest">👑 Recommended</option>
                  <option value="price-low">₦ Price: Low to High</option>
                  <option value="price-high">₦ Price: High to Low</option>
                  <option value="popularity">⭐ Top Rated</option>
                </select>
              </div>
            </div>
          </div>

          {/* ACTIVE WISHLIST INDICATION */}
          {selectedPopularity === 'wishlist' && (
            <div className="bg-red-50 text-brand-red p-4 rounded-xl border border-red-100 text-left text-xs font-bold font-mono tracking-wide">
              ❤️ Showing your saved favorites lineup. Click heart icon to remove from Wishlist anytime.
            </div>
          )}

          {/* PRODUCT CARD GRID */}
          <AnimatePresence mode="popLayout">
            {filteredProducts.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-96 flex flex-col items-center justify-center text-center p-8 space-y-4 border-2 border-dashed border-gray-100 rounded-3xl"
              >
                <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center text-gray-300 font-bold text-2xl">
                  🔍
                </div>
                <div>
                  <h3 className="font-heading font-extrabold text-lg text-gray-800">No Machinery Match Found</h3>
                  <p className="text-sm text-gray-400 font-body max-w-xs mt-1">
                    Try relaxing your range slider or search queries to find the ideal strength equipment.
                  </p>
                </div>
                <button
                  onClick={handleResetFilters}
                  className="bg-brand-red hover:bg-brand-crimson text-white font-heading font-extrabold px-6 py-2.5 rounded-xl text-xs uppercase tracking-wider cursor-pointer"
                >
                  Reset Search Filters
                </button>
              </motion.div>
            ) : (
              <motion.div
                layout
                className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-6"
              >
                {filteredProducts.map((product) => (
                  <motion.div key={product.id} layout>
                    <ProductCard product={product} onOpenCart={onOpenCart} />
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>

        </div>

      </div>

      {/* Mobile Filters Drawer Overlay */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <div className="lg:hidden">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
              className="fixed inset-0 bg-black z-[100]"
            />
            
            {/* Drawer Container */}
            <motion.div
              initial={{ translateY: '100%' }}
              animate={{ translateY: 0 }}
              exit={{ translateY: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 220 }}
              className="fixed bottom-0 left-0 right-0 max-h-[85vh] bg-white rounded-t-3xl z-[110] shadow-2xl p-6 overflow-y-auto flex flex-col text-left font-sans"
            >
              <div className="flex items-center justify-between border-b border-gray-100 pb-4 mb-6">
                <div>
                  <h3 className="font-heading font-extrabold text-base text-gray-900 flex items-center gap-2 uppercase">
                    <SlidersHorizontal className="w-5 h-5 text-brand-red" /> Filter Equipment
                  </h3>
                  {activeFilterCount > 0 && (
                    <span className="text-[10px] font-mono font-bold text-brand-red bg-red-50 px-2 py-0.5 rounded-full mt-1 inline-block">
                      {activeFilterCount} active filter{activeFilterCount > 1 ? 's' : ''}
                    </span>
                  )}
                </div>
                <div className="flex items-center gap-3">
                  <button
                    onClick={handleResetFilters}
                    className="text-xs font-mono font-bold text-gray-400 hover:text-brand-red flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" /> Reset
                  </button>
                  <button
                    onClick={() => setIsMobileFilterOpen(false)}
                    className="p-1.5 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-500 cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Drawer Content */}
              <div className="space-y-6 flex-1 overflow-y-auto pb-4">
                {/* Search query keywords */}
                <div className="space-y-2">
                  <label className="text-xs font-bold font-mono tracking-wider text-gray-500 uppercase block">Search Keywords</label>
                  <div className="relative flex items-center">
                    <input
                      type="text"
                      placeholder="Search treadmill, wheel, set..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 focus:border-brand-red focus:bg-white text-xs pl-10 pr-3 py-3 rounded-xl outline-none font-mono"
                    />
                    <Search className="w-4.5 h-4.5 text-gray-400 absolute left-3.5" />
                  </div>
                </div>

                {/* Price range */}
                <div className="space-y-3">
                  <div className="flex justify-between items-baseline text-xs font-mono">
                    <label className="font-bold text-gray-500 uppercase tracking-wider">Max Price</label>
                    <span className="text-brand-red font-bold font-mono">₦{priceRange.toLocaleString()}</span>
                  </div>
                  <input
                    type="range"
                    min="40000"
                    max="2000000"
                    step="50000"
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className="w-full accent-brand-red h-2 bg-gray-100 rounded-lg cursor-pointer"
                  />
                  <div className="flex justify-between text-xs text-gray-400 font-mono">
                    <span>₦40K</span>
                    <span>₦2M+</span>
                  </div>
                </div>

                {/* Availability */}
                <div className="space-y-2">
                  <label className="text-xs font-bold font-mono tracking-wider text-gray-500 uppercase block">Availability</label>
                  <div className="grid grid-cols-3 gap-2 font-mono text-xs font-bold text-center">
                    <button
                      onClick={() => setSelectedStock('all')}
                      className={`py-2.5 rounded-xl border cursor-pointer transition-all ${
                        selectedStock === 'all'
                          ? 'bg-brand-dark text-white border-brand-dark'
                          : 'bg-white text-gray-500 border-gray-200 hover:border-brand-dark'
                      }`}
                    >
                      All
                    </button>
                    <button
                      onClick={() => setSelectedStock('in-stock')}
                      className={`py-2.5 rounded-xl border cursor-pointer transition-all ${
                        selectedStock === 'in-stock'
                          ? 'bg-brand-dark text-white border-brand-dark'
                          : 'bg-white text-gray-500 border-gray-200 hover:border-brand-dark'
                      }`}
                    >
                      In Stock
                    </button>
                    <button
                      onClick={() => setSelectedStock('out-of-stock')}
                      className={`py-2.5 rounded-xl border cursor-pointer transition-all ${
                        selectedStock === 'out-of-stock'
                          ? 'bg-brand-dark text-white border-brand-dark'
                          : 'bg-white text-gray-500 border-gray-200 hover:border-brand-dark'
                      }`}
                    >
                      Sold Out
                    </button>
                  </div>
                </div>

                {/* Collection Series */}
                <div className="space-y-2">
                  <label className="text-xs font-bold font-mono tracking-wider text-gray-500 uppercase block">Collection Series</label>
                  <div className="grid grid-cols-1 gap-2">
                    {['bestsellers', 'newarrivals', 'wishlist'].map((pop) => (
                      <button
                        key={pop}
                        onClick={() => setSelectedPopularity(selectedPopularity === pop ? 'all' : pop)}
                        className={`w-full text-left px-4 py-3 rounded-xl text-xs font-mono font-semibold flex items-center justify-between cursor-pointer transition-all ${
                          selectedPopularity === pop
                            ? 'bg-red-50 text-brand-red border-l-4 border-brand-red'
                            : 'bg-gray-50 hover:bg-gray-100 text-gray-600'
                        }`}
                      >
                        <span className="capitalize">{pop === 'bestsellers' ? '⭐ Best Sellers' : pop === 'newarrivals' ? '✨ New Arrivals' : '❤️ My Wishlist'}</span>
                        {pop === 'wishlist' && (
                          <span className="bg-brand-dark text-white text-[10px] font-bold px-1.5 rounded-full font-mono">
                            {wishlist.length}
                          </span>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* CTA Close Button */}
              <div className="pt-4 border-t border-gray-100 mt-2">
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="w-full bg-brand-red hover:bg-brand-crimson text-white font-heading font-extrabold py-3.5 rounded-xl uppercase text-xs tracking-wider cursor-pointer shadow-md flex items-center justify-center gap-2"
                >
                  Apply & View {filteredProducts.length} Results
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
