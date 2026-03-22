'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Filter, ChevronDown } from 'lucide-react';
import { allProducts } from '@/lib/data';
import { categories } from '@/lib/data';
import ProductCard from '@/components/ui/ProductCard';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';

type SortOption = 'default' | 'price-asc' | 'price-desc' | 'rating';

export default function ShopPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [sort, setSort] = useState<SortOption>('default');
  const [maxPrice, setMaxPrice] = useState(1000);

  const filteredProducts = useMemo(() => {
    let prods = allProducts.filter((p) => {
      const catMatch = selectedCategory === 'all' || p.categorySlug === selectedCategory;
      const priceMatch = p.price <= maxPrice;
      const tagMatch =
        selectedTags.length === 0 ||
        selectedTags.every((tag) => {
          if (tag === 'organic') return p.isOrganic;
          if (tag === 'vegan') return p.isVegan;
          if (tag === 'gluten-free') return p.isGlutenFree;
          return true;
        });
      return catMatch && priceMatch && tagMatch;
    });

    if (sort === 'price-asc') prods = prods.sort((a, b) => a.price - b.price);
    else if (sort === 'price-desc') prods = prods.sort((a, b) => b.price - a.price);
    else if (sort === 'rating') prods = prods.sort((a, b) => b.rating - a.rating);

    return prods;
  }, [selectedCategory, selectedTags, sort, maxPrice]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const FilterSidebar = () => (
    <div className="space-y-8">
      <div>
        <h3 className="font-display font-bold text-lg text-gray-900 mb-4">Categories</h3>
        <div className="space-y-2">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
              selectedCategory === 'all'
                ? 'bg-[#1a6b3c] text-white'
                : 'hover:bg-gray-100 text-gray-700'
            }`}
          >
            All Products ({allProducts.length})
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.slug)}
              className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                selectedCategory === cat.slug
                  ? 'bg-[#1a6b3c] text-white'
                  : 'hover:bg-gray-100 text-gray-700'
              }`}
            >
              {cat.emoji} {cat.name}
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="font-display font-bold text-lg text-gray-900 mb-4">
          Max Price: ₹{maxPrice}
        </h3>
        <input
          type="range"
          min={50}
          max={1000}
          step={50}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-[#1a6b3c]"
          aria-label="Maximum price filter"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>₹50</span><span>₹1,000</span>
        </div>
      </div>

      <div>
        <h3 className="font-display font-bold text-lg text-gray-900 mb-4">Dietary</h3>
        <div className="space-y-2">
          {[
            { label: '🌱 Organic', value: 'organic' },
            { label: '🌿 Vegan', value: 'vegan' },
            { label: '🌾 Gluten Free', value: 'gluten-free' },
          ].map((opt) => (
            <label key={opt.value} className="flex items-center gap-3 cursor-pointer group">
              <input
                type="checkbox"
                checked={selectedTags.includes(opt.value)}
                onChange={() => toggleTag(opt.value)}
                className="w-4 h-4 accent-[#1a6b3c]"
                aria-label={opt.label}
              />
              <span className="text-sm text-gray-700 group-hover:text-gray-900">{opt.label}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <div className="pt-20 min-h-screen" style={{ backgroundColor: 'var(--color-brand-cream)' }}>
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center gap-2 text-sm text-gray-500" aria-label="Breadcrumb">
            <a href="/" className="hover:text-[#1a6b3c] transition-colors">Home</a>
            <span>/</span>
            <span className="text-gray-900 font-medium">Shop</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex gap-8">
          {/* Desktop Sidebar */}
          <aside className="hidden lg:block w-64 shrink-0">
            <div className="bg-white rounded-2xl p-6 shadow-sm sticky top-24">
              <FilterSidebar />
            </div>
          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Top bar */}
            <div className="flex items-center justify-between mb-6 gap-4">
              <div className="flex items-center gap-3">
                {/* Mobile Filter */}
                <Sheet>
                  <SheetTrigger asChild className="lg:hidden">
                    <button className="flex items-center gap-2 px-4 py-2.5 bg-white rounded-xl border border-gray-200 text-sm font-medium hover:border-[#1a6b3c] transition-colors">
                      <Filter className="w-4 h-4" /> Filters
                    </button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80 bg-white p-6">
                    <h2 className="font-display font-bold text-xl mb-6">Filters</h2>
                    <FilterSidebar />
                  </SheetContent>
                </Sheet>

                <p className="text-sm text-gray-500">
                  <span className="font-semibold text-gray-900">{filteredProducts.length}</span> products found
                </p>
              </div>

              {/* Sort */}
              <div className="relative">
                <select
                  value={sort}
                  onChange={(e) => setSort(e.target.value as SortOption)}
                  className="appearance-none bg-white border border-gray-200 rounded-xl px-4 py-2.5 pr-10 text-sm font-medium hover:border-[#1a6b3c] transition-colors focus:outline-none focus:border-[#1a6b3c]"
                  aria-label="Sort products"
                >
                  <option value="default">Sort by: Featured</option>
                  <option value="price-asc">Price: Low to High</option>
                  <option value="price-desc">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-24">
                <p className="text-5xl mb-4">🛒</p>
                <h3 className="font-display font-bold text-xl text-gray-900 mb-2">No products found</h3>
                <p className="text-gray-500">Try adjusting your filters.</p>
                <button
                  onClick={() => { setSelectedCategory('all'); setSelectedTags([]); setMaxPrice(1000); }}
                  className="mt-4 px-6 py-3 rounded-full bg-[#1a6b3c] text-white font-semibold text-sm"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredProducts.map((product, i) => (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.05, duration: 0.4 }}
                  >
                    <ProductCard product={product} />
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
