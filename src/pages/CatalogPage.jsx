import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Filter } from 'lucide-react';
import { useProducts } from '../hooks/useProducts';
import ProductGrid from '../components/products/ProductGrid';
import Button from '../components/ui/Button';
import Input from '../components/ui/Input';
import Card from '../components/ui/Card';
import { CONSOLES, CATEGORIES } from '../utils/constants';

const CatalogPage = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [selectedConsoles, setSelectedConsoles] = useState(
    searchParams.get('console') ? [searchParams.get('console')] : []
  );
  const [selectedCategories, setSelectedCategories] = useState([]);

  const filters = {
    search,
    consoles: selectedConsoles,
    categories: selectedCategories,
  };

  const { products, loading, error } = useProducts(filters);

  const toggleConsole = (console) => {
    setSelectedConsoles((prev) =>
      prev.includes(console)
        ? prev.filter((c) => c !== console)
        : [...prev, console]
    );
  };

  const toggleCategory = (category) => {
    setSelectedCategories((prev) =>
      prev.includes(category)
        ? prev.filter((c) => c !== category)
        : [...prev, category]
    );
  };

  const clearFilters = () => {
    setSearch('');
    setSelectedConsoles([]);
    setSelectedCategories([]);
    setSearchParams({});
  };

  const hasActiveFilters = search || selectedConsoles.length > 0 || selectedCategories.length > 0;

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-pixel text-neon-purple glow-text mb-2 uppercase">
          Product Catalog
        </h1>
        <p className="font-retro text-neon-cyan text-lg">
          Browse our collection of classic gaming treasures
        </p>
      </div>

      {/* Search Bar */}
      <Card className="p-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-neon-cyan" />
          <input
            type="text"
            placeholder="Search for games, consoles, accessories..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-dark-card text-white font-retro text-lg pl-12 pr-4 py-3 border-2 border-neon-purple/50 focus:border-neon-purple focus:outline-none transition-all"
          />
        </div>
      </Card>

      {/* Filters */}
      <Card className="p-6 mb-8">
        <div className="flex items-center gap-2 mb-4">
          <Filter className="w-5 h-5 text-neon-cyan" />
          <h2 className="text-xl font-pixel text-neon-cyan uppercase">Filters</h2>
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={clearFilters}>
              Clear All
            </Button>
          )}
        </div>

        {/* Console Filter */}
        <div className="mb-6">
          <h3 className="text-sm font-pixel text-neon-purple mb-3 uppercase">Console</h3>
          <div className="flex flex-wrap gap-2">
            {CONSOLES.map((console) => (
              <button
                key={console}
                onClick={() => toggleConsole(console)}
                className={`
                  px-4 py-2 font-pixel text-xs border-2 transition-all
                  ${
                    selectedConsoles.includes(console)
                      ? 'bg-neon-purple border-neon-purple text-white shadow-neon-purple'
                      : 'bg-transparent border-neon-purple/30 text-neon-purple hover:border-neon-purple'
                  }
                `}
              >
                {console}
              </button>
            ))}
          </div>
        </div>

        {/* Category Filter */}
        <div>
          <h3 className="text-sm font-pixel text-neon-purple mb-3 uppercase">Category</h3>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                onClick={() => toggleCategory(category)}
                className={`
                  px-4 py-2 font-pixel text-xs border-2 transition-all
                  ${
                    selectedCategories.includes(category)
                      ? 'bg-neon-cyan border-neon-cyan text-dark-bg shadow-neon-cyan'
                      : 'bg-transparent border-neon-cyan/30 text-neon-cyan hover:border-neon-cyan'
                  }
                `}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Results Count */}
      {!loading && (
        <div className="mb-6">
          <p className="font-retro text-gray-400">
            {products.length} {products.length === 1 ? 'product' : 'products'} found
          </p>
        </div>
      )}

      {/* Product Grid */}
      <ProductGrid products={products} loading={loading} error={error} />
    </div>
  );
};

export default CatalogPage;
