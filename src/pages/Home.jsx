import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faArrowRight, faStar, faLeaf, faRecycle, faShieldAlt, faTruck, faHeart } from '@fortawesome/free-solid-svg-icons';
import Button from '../components/ui/Button';
import ProductCard from '../components/ui/ProductCard';
import { fetchProducts } from '../services/api';
import { useState, useEffect } from 'react';

const Home = () => {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFeatured = async () => {
      try {
        setLoading(true);
        // fetchProducts now has built-in retry and fallback logic
        const products = await fetchProducts();
        setFeaturedProducts(products.slice(0, 8));
      } catch (error) {
        console.error('Error loading featured products:', error);
        // fetchProducts should always return data (with fallback), but just in case
        setFeaturedProducts([]);
      } finally {
        setLoading(false);
      }
    };
    loadFeatured();
  }, []);

  const categories = [
    { name: 'Paper Plates', icon: '🍽️', count: '50+', path: '/category/plates', desc: 'Biodegradable plates' },
    { name: 'Paper Cups', icon: '☕', count: '30+', path: '/category/cups', desc: 'Eco-friendly cups' },
    { name: 'Banners', icon: '🎈', count: '40+', path: '/category/banners', desc: 'Recyclable banners' },
    { name: 'Gift Wrapping', icon: '🎁', count: '60+', path: '/category/gift-wrapping', desc: 'Sustainable wrapping' },
    { name: 'Party Kits', icon: '📦', count: '20+', path: '/category/party-kits', desc: 'Complete eco sets' },
  ];

  const trustBadges = [
    { icon: faLeaf, text: '100% Eco-Friendly', color: 'eco-green' },
    { icon: faRecycle, text: 'Fully Recyclable', color: 'eco-light-green' },
    { icon: faShieldAlt, text: 'Safe Materials', color: 'nature-teal' },
    { icon: faTruck, text: 'Fast Delivery', color: 'earth-brown' },
  ];

  const reviews = [
    { name: 'Mrs. Geeta Sharma', rating: 5, text: 'Wonderful quality products! Very happy with my purchase. The eco-friendly materials give me peace of mind.' },
    { name: 'Mr. Ramesh Kumar', rating: 5, text: 'Great service and excellent quality. The website is easy to use and products arrived quickly.' },
    { name: 'Mrs. Sunita Patel', rating: 5, text: 'Love that everything is recyclable. Perfect for family celebrations!' },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative gradient-eco text-white py-16 md:py-24 overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="max-w-4xl mx-auto text-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mb-6"
            >
              <FontAwesomeIcon icon={faLeaf} className="text-6xl mb-4 opacity-90" />
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-4xl md:text-5xl font-bold mb-6 leading-tight"
            >
              Eco-Friendly Paper Products for Every Celebration
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto opacity-95 leading-relaxed"
            >
              Sustainable, recyclable paper products made with care for your family celebrations and our planet.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
            >
              <Link to="/products">
                <Button variant="primary" className="bg-white !text-eco-green hover:bg-warm-beige">
                  Browse Products
                  <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="outline" className="border-2 border-white text-white hover:bg-white hover:text-eco-green">
                  Learn More
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-white border-b-2 border-eco-green/10">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
            {trustBadges.map((badge, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="flex items-center space-x-3"
              >
                <div className={`w-14 h-14 bg-${badge.color}/10 rounded-full flex items-center justify-center`}>
                  <FontAwesomeIcon icon={badge.icon} className={`text-${badge.color} text-2xl`} />
                </div>
                <span className="font-semibold text-eco-dark-green text-lg">{badge.text}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 bg-soft-cream">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-eco-dark-green mb-4">
              Our Product Categories
            </h2>
            <p className="text-xl text-eco-dark-green/80 max-w-2xl mx-auto">
              All products are made from sustainable, recyclable materials
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
                whileHover={{ y: -5 }}
              >
                <Link to={category.path}>
                  <div className="bg-white p-8 rounded-xl shadow-md hover:shadow-lg transition-shadow text-center border-2 border-eco-green/10 hover:border-eco-green/30">
                    <div className="text-5xl mb-4">{category.icon}</div>
                    <div className="font-semibold text-eco-dark-green text-xl mb-2">{category.name}</div>
                    <div className="text-eco-dark-green/70 mb-3">{category.desc}</div>
                    <div className="text-eco-green font-medium">{category.count} products</div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-eco-dark-green mb-2">
                Featured Products
              </h2>
              <p className="text-xl text-eco-dark-green/70">Our most popular eco-friendly items</p>
            </motion.div>
            <Link to="/products">
              <Button variant="outline" className="border-eco-green text-eco-green hover:bg-eco-green hover:text-white">
                View All
                <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
              </Button>
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-soft-cream animate-pulse h-80 rounded-lg" />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {featuredProducts.map((product, index) => (
                <ProductCard key={product.id} product={product} index={index} />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-gradient-nature text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose EcoPaper?
            </h2>
            <p className="text-xl opacity-95 max-w-2xl mx-auto">
              We're committed to providing quality products while protecting our environment
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: faLeaf,
                title: '100% Eco-Friendly',
                description: 'All our products are made from sustainable, biodegradable materials that are safe for your family and the environment.',
              },
              {
                icon: faRecycle,
                title: 'Fully Recyclable',
                description: 'Every product can be recycled, helping reduce waste and protect our planet for future generations.',
              },
              {
                icon: faHeart,
                title: 'Quality & Care',
                description: 'We carefully select materials and ensure high quality standards, so you can celebrate with confidence.',
              },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2, ease: 'easeOut' }}
                className="bg-white/10 backdrop-blur-sm p-8 rounded-xl text-center border border-white/20"
              >
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={feature.icon} className="text-3xl" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="opacity-90 leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Reviews */}
      <section className="py-16 bg-soft-cream">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-eco-dark-green mb-4">
              What Our Customers Say
            </h2>
            <p className="text-xl text-eco-dark-green/70">Trusted by families across India</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reviews.map((review, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
                className="bg-white p-8 rounded-xl shadow-md border-2 border-eco-green/10"
              >
                <div className="flex items-center mb-4">
                  {[...Array(review.rating)].map((_, i) => (
                    <FontAwesomeIcon key={i} icon={faStar} className="text-accent-gold text-lg" />
                  ))}
                </div>
                <p className="text-eco-dark-green mb-4 leading-relaxed text-lg italic">"{review.text}"</p>
                <p className="font-semibold text-eco-dark-green text-lg">- {review.name}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
