import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faShoppingCart,
  faHeart,
  faRupeeSign,
  faStar,
  faArrowLeft,
  faMinus,
  faPlus,
} from '@fortawesome/free-solid-svg-icons';
import { fetchProductById, fetchProducts } from '../services/api';
import { useCart } from '../context/CartContext';
import { ProductCardSkeleton } from '../components/ui/LoadingSkeleton';
import ProductCard from '../components/ui/ProductCard';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedTheme, setSelectedTheme] = useState('');
  const [activeImage, setActiveImage] = useState(0);

  const colors = ['Red', 'Blue', 'Green', 'Yellow', 'Pink', 'Purple'];
  const themes = ['Floral', 'Geometric', 'Solid', 'Patterned', 'Glitter'];

  useEffect(() => {
    const loadProduct = async () => {
      try {
        setLoading(true);
        const data = await fetchProductById(id);
        setProduct(data);
        setSelectedColor(colors[0]);
        setSelectedTheme(themes[0]);

        // Load related products
        try {
          const allProducts = await fetchProducts();
          const related = allProducts
            .filter((p) => p.id !== parseInt(id) && p.category === data.category)
            .slice(0, 4);
          setRelatedProducts(related);
        } catch (relatedError) {
          console.error('Error loading related products:', relatedError);
          // Continue without related products
        }
      } catch (error) {
        console.error('Error loading product:', error);
        // fetchProductById now has fallback, but if it still fails, product will be null
        // which will show the "Product not found" message
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      loadProduct();
    }
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, quantity, { color: selectedColor, theme: selectedTheme });
    }
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };

  const images = product
    ? [
        product.image,
        product.image,
        product.image,
        product.image,
      ]
    : [];

  if (loading) {
    return (
      <div className="min-h-screen py-12">
        <div className="container mx-auto px-4">
          <ProductCardSkeleton />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen py-12 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Product not found</h2>
          <Link to="/products">
            <button className="bg-party-pink text-white px-6 py-2 rounded-lg">
              Back to Products
            </button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 bg-light-bg">
      <div className="container mx-auto px-4">
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-gray-700 hover:text-party-pink mb-6 transition-colors"
        >
          <FontAwesomeIcon icon={faArrowLeft} />
          <span>Back</span>
        </motion.button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-4">
              <img
                src={images[activeImage]}
                alt={product.title}
                className="w-full h-96 object-cover"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/600x600?text=Product+Image';
                }}
              />
            </div>
            <div className="grid grid-cols-4 gap-2">
              {images.map((img, index) => (
                <button
                  key={index}
                  onClick={() => setActiveImage(index)}
                  className={`border-2 rounded-lg overflow-hidden ${
                    activeImage === index ? 'border-party-pink' : 'border-gray-200'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.title} ${index + 1}`}
                    className="w-full h-20 object-cover"
                  />
                </button>
              ))}
            </div>
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-xl shadow-lg p-8"
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="text-sm text-gray-500 uppercase font-semibold mb-2">
                  {product.category}
                </div>
                <h1 className="text-3xl font-bold text-gray-800 mb-4">{product.title}</h1>
                <div className="flex items-center space-x-2 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <FontAwesomeIcon
                      key={i}
                      icon={faStar}
                      className="text-yellow-400"
                    />
                  ))}
                  <span className="text-gray-600 ml-2">(4.5) 120 reviews</span>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => toggleWishlist(product)}
                className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center hover:bg-party-pink hover:text-white transition-colors"
              >
                <FontAwesomeIcon
                  icon={faHeart}
                  className={isInWishlist(product.id) ? 'text-party-pink' : 'text-gray-400'}
                />
              </motion.button>
            </div>

            <div className="mb-6">
              <div className="flex items-center text-4xl font-bold text-party-pink mb-2">
                <FontAwesomeIcon icon={faRupeeSign} className="text-2xl" />
                <span>{product.price}</span>
              </div>
              {product.moq && (
                <div className="text-gray-600">
                  Pack size: {product.moq} units | Bulk pricing available
                </div>
              )}
            </div>

            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-3">Description</h3>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            {/* Color Selection */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-3">Select Color</h3>
              <div className="flex flex-wrap gap-2">
                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-4 py-2 rounded-lg border-2 transition-colors ${
                      selectedColor === color
                        ? 'border-party-pink bg-party-pink text-white'
                        : 'border-gray-300 hover:border-party-pink'
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>

            {/* Theme Selection */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-3">Select Theme</h3>
              <div className="flex flex-wrap gap-2">
                {themes.map((theme) => (
                  <button
                    key={theme}
                    onClick={() => setSelectedTheme(theme)}
                    className={`px-4 py-2 rounded-lg border-2 transition-colors ${
                      selectedTheme === theme
                        ? 'border-party-pink bg-party-pink text-white'
                        : 'border-gray-300 hover:border-party-pink'
                    }`}
                  >
                    {theme}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="mb-6">
              <h3 className="font-semibold text-gray-800 mb-3">Quantity</h3>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 border-2 border-gray-300 rounded-lg flex items-center justify-center hover:border-party-pink transition-colors"
                >
                  <FontAwesomeIcon icon={faMinus} />
                </button>
                <span className="text-2xl font-bold w-12 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 border-2 border-gray-300 rounded-lg flex items-center justify-center hover:border-party-pink transition-colors"
                >
                  <FontAwesomeIcon icon={faPlus} />
                </button>
                <span className="text-gray-600 ml-4">
                  Total: <FontAwesomeIcon icon={faRupeeSign} />
                  {product.price * quantity}
                </span>
              </div>
            </div>

            {/* Material Info */}
            <div className="mb-6 p-4 bg-green-50 rounded-lg">
              <div className="flex items-center space-x-2 text-green-700">
                <FontAwesomeIcon icon={faHeart} />
                <span className="font-semibold">Eco-Friendly & Recyclable Paper</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleAddToCart}
                className="flex-1 bg-party-pink text-white py-4 rounded-lg font-semibold hover:bg-party-pink/90 transition-colors flex items-center justify-center space-x-2"
              >
                <FontAwesomeIcon icon={faShoppingCart} />
                <span>Add to Cart</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleBuyNow}
                className="flex-1 bg-gradient-to-r from-party-purple to-party-blue text-white py-4 rounded-lg font-semibold hover:opacity-90 transition-opacity"
              >
                Buy Now
              </motion.button>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Related Products</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((relatedProduct, index) => (
                <ProductCard key={relatedProduct.id} product={relatedProduct} index={index} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;

