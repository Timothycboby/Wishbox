import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFilter, faSearch } from '@fortawesome/free-solid-svg-icons';
import { fetchProducts } from '../services/api';
import ProductCard from '../components/ui/ProductCard';
import { ProductCardSkeleton } from '../components/ui/LoadingSkeleton';

const Products = () => {
  const [searchParams] = useSearchParams();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState(searchParams.get('search') || '');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [filterType, setFilterType] = useState(searchParams.get('filter') || '');

  const categories = ['All', 'Plates', 'Cups', 'Banners', 'Streamers', 'Packaging', 'Décor'];
  const occasions = ['Birthday', 'Wedding', 'Baby Shower', 'Anniversary', 'Festival'];

  useEffect(() => {
    const loadProducts = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await fetchProducts();
        setProducts(data);
      } catch (err) {
        console.error('Error loading products:', err);
        // fetchProducts now has fallback, but if it still fails, show error
        try {
          const fallbackData = await fetchProducts();
          setProducts(fallbackData);
        } catch (fallbackErr) {
          setError('Unable to load products. Please check your internet connection and try again.');
          console.error('Fallback also failed:', fallbackErr);
        }
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = searchTerm === '' ||
      product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesOccasion = filterType !== 'occasion' || 
      occasions.some(occ => product.title.toLowerCase().includes(occ.toLowerCase()));
    return matchesSearch && matchesCategory && matchesOccasion;
  });

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-eco text-white py-16 md:py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              All Eco-Friendly Products
            </h1>
            <p className="text-xl md:text-2xl opacity-95 leading-relaxed">
              Browse our extensive catalog of sustainable, recyclable paper products
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-white border-b sticky top-16 z-40">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Search Bar */}
            <div className="relative flex-1 max-w-md w-full">
              <FontAwesomeIcon
                icon={faSearch}
                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 text-lg border-2 border-eco-green/30 rounded-lg focus:outline-none focus:ring-2 focus:ring-eco-green focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center space-x-2 flex-wrap gap-2">
              <FontAwesomeIcon icon={faFilter} className="text-gray-600" />
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-5 py-3 rounded-lg font-semibold text-lg transition-colors ${
                    selectedCategory === category
                      ? 'bg-eco-green text-white'
                      : 'bg-soft-cream text-eco-dark-green hover:bg-eco-green/10'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 bg-soft-cream">
        <div className="container mx-auto px-4">
          {loading ? (
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, index) => (
                <ProductCardSkeleton key={index} />
              ))}
            </div>
          ) : error ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
                <p className="text-red-600 font-semibold mb-2">Error</p>
                <p className="text-red-600">{error}</p>
                <button
                  onClick={() => window.location.reload()}
                  className="mt-4 bg-eco-green text-white px-8 py-3 rounded-lg hover:bg-eco-dark-green text-lg font-semibold"
                >
                  Retry
                </button>
              </div>
            </motion.div>
          ) : filteredProducts.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <div className="text-6xl mb-4">🔍</div>
              <p className="text-gray-600 text-lg mb-4">
                No products found matching your criteria.
              </p>
              <Link to="/products">
                <button className="bg-eco-green text-white px-8 py-3 rounded-lg hover:bg-eco-dark-green text-lg font-semibold min-h-[56px]">
                  View All Products
                </button>
              </Link>
            </motion.div>
          ) : (
            <>
              <div className="mb-6 text-gray-600">
                Showing {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredProducts.map((product, index) => (
                  <ProductCard key={product.id} product={product} index={index} />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      {/* Bulk Order CTA */}
      {!loading && !error && (
        <section className="py-16 gradient-nature text-white">
          <div className="container mx-auto px-4 text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
            >
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Need Bulk Quantities?
              </h2>
              <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto opacity-95 leading-relaxed">
                Get special wholesale pricing for large orders. Perfect for event planners and shop owners!
              </p>
              <Link to="/bulk-order">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="bg-white text-eco-green px-8 py-4 rounded-lg font-semibold text-lg hover:bg-warm-beige transition-colors min-h-[56px]"
                >
                  View Bulk Order Options
                </motion.button>
              </Link>
            </motion.div>
          </div>
        </section>
      )}
    </div>
  );
};

export default Products;
