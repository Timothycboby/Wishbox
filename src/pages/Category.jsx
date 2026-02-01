import { useState, useEffect } from 'react';
import { useParams, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFilter, faTimes } from '@fortawesome/free-solid-svg-icons';
import { fetchProducts } from '../services/api';
import ProductCard from '../components/ui/ProductCard';
import { ProductCardSkeleton } from '../components/ui/LoadingSkeleton';

const Category = () => {
  const { categoryName } = useParams();
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState({
    occasion: '',
    theme: '',
    color: '',
    minPrice: '',
    maxPrice: '',
  });

  const occasions = ['Birthday', 'Wedding', 'Baby Shower', 'Anniversary', 'Festival'];
  const themes = ['Floral', 'Geometric', 'Solid', 'Patterned', 'Glitter', 'Vintage'];
  const colors = ['Red', 'Blue', 'Green', 'Yellow', 'Pink', 'Purple', 'Orange', 'White'];

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        const data = await fetchProducts();
        setProducts(data);
        setFilteredProducts(data);
      } catch (error) {
        console.error('Error loading products:', error);
        // fetchProducts now has fallback, but if it still fails, try again
        try {
          const fallbackData = await fetchProducts();
          setProducts(fallbackData);
          setFilteredProducts(fallbackData);
        } catch (fallbackErr) {
          console.error('Fallback also failed:', fallbackErr);
        }
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  useEffect(() => {
    let filtered = [...products];

    if (categoryName && categoryName !== 'all') {
      filtered = filtered.filter((p) =>
        p.category.toLowerCase().includes(categoryName.toLowerCase())
      );
    }

    if (filters.occasion) {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(filters.occasion.toLowerCase())
      );
    }

    if (filters.theme) {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(filters.theme.toLowerCase())
      );
    }

    if (filters.color) {
      filtered = filtered.filter((p) =>
        p.title.toLowerCase().includes(filters.color.toLowerCase())
      );
    }

    if (filters.minPrice) {
      filtered = filtered.filter((p) => p.price >= parseInt(filters.minPrice));
    }

    if (filters.maxPrice) {
      filtered = filtered.filter((p) => p.price <= parseInt(filters.maxPrice));
    }

    setFilteredProducts(filtered);
  }, [products, filters, categoryName]);

  const handleFilterChange = (key, value) => {
    setFilters({
      ...filters,
      [key]: filters[key] === value ? '' : value,
    });
  };

  const clearFilters = () => {
    setFilters({
      occasion: '',
      theme: '',
      color: '',
      minPrice: '',
      maxPrice: '',
    });
  };

  const activeFiltersCount = Object.values(filters).filter((v) => v !== '').length;

  return (
    <div className="min-h-screen py-12 bg-light-bg">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-2 capitalize">
            {categoryName ? categoryName.replace('-', ' ') : 'All Products'}
          </h1>
          <p className="text-gray-600">
            {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
          </p>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-6">
          {/* Filters Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className={`${
              showFilters ? 'block' : 'hidden'
            } md:block w-full md:w-64 bg-white rounded-xl shadow-md p-6 h-fit sticky top-24`}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-lg font-bold text-gray-800 flex items-center space-x-2">
                <FontAwesomeIcon icon={faFilter} />
                <span>Filters</span>
                {activeFiltersCount > 0 && (
                  <span className="bg-party-pink text-white text-xs px-2 py-1 rounded-full">
                    {activeFiltersCount}
                  </span>
                )}
              </h2>
              <button
                onClick={() => setShowFilters(false)}
                className="md:hidden text-gray-600"
              >
                <FontAwesomeIcon icon={faTimes} />
              </button>
            </div>

            {activeFiltersCount > 0 && (
              <button
                onClick={clearFilters}
                className="text-party-pink hover:underline text-sm mb-4"
              >
                Clear all filters
              </button>
            )}

            {/* Occasion Filter */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-3">Occasion</h3>
              <div className="space-y-2">
                {occasions.map((occasion) => (
                  <label
                    key={occasion}
                    className="flex items-center space-x-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={filters.occasion === occasion}
                      onChange={() => handleFilterChange('occasion', occasion)}
                      className="w-4 h-4 text-party-pink border-gray-300 rounded focus:ring-party-pink"
                    />
                    <span className="text-gray-700">{occasion}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Theme Filter */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-3">Theme</h3>
              <div className="space-y-2">
                {themes.map((theme) => (
                  <label
                    key={theme}
                    className="flex items-center space-x-2 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={filters.theme === theme}
                      onChange={() => handleFilterChange('theme', theme)}
                      className="w-4 h-4 text-party-pink border-gray-300 rounded focus:ring-party-pink"
                    />
                    <span className="text-gray-700">{theme}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Color Filter */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-3">Color</h3>
              <div className="flex flex-wrap gap-2">
                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => handleFilterChange('color', color)}
                    className={`px-3 py-1 rounded-full text-sm border-2 transition-colors ${
                      filters.color === color
                        ? 'border-party-pink bg-party-pink text-white'
                        : 'border-gray-300 text-gray-700 hover:border-party-pink'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Filter */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-3">Price Range</h3>
              <div className="space-y-3">
                <input
                  type="number"
                  placeholder="Min Price (₹)"
                  value={filters.minPrice}
                  onChange={(e) => handleFilterChange('minPrice', e.target.value)}
                  className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-party-pink"
                />
                <input
                  type="number"
                  placeholder="Max Price (₹)"
                  value={filters.maxPrice}
                  onChange={(e) => handleFilterChange('maxPrice', e.target.value)}
                  className="w-full px-3 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-party-pink"
                />
              </div>
            </div>
          </motion.div>

          {/* Products Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <button
                onClick={() => setShowFilters(true)}
                className="md:hidden bg-white px-4 py-2 rounded-lg shadow-md flex items-center space-x-2"
              >
                <FontAwesomeIcon icon={faFilter} />
                <span>Filters</span>
                {activeFiltersCount > 0 && (
                  <span className="bg-party-pink text-white text-xs px-2 py-1 rounded-full">
                    {activeFiltersCount}
                  </span>
                )}
              </button>
            </div>

            {loading ? (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <ProductCardSkeleton key={i} />
                ))}
              </div>
            ) : filteredProducts.length === 0 ? (
              <div className="text-center py-20 bg-white rounded-xl">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">No products found</h3>
                <p className="text-gray-600 mb-6">Try adjusting your filters</p>
                <button
                  onClick={clearFilters}
                  className="bg-party-pink text-white px-6 py-2 rounded-lg"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Category;

