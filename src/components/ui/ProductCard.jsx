import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faShoppingCart, faHeart, faRupeeSign, faLeaf } from '@fortawesome/free-solid-svg-icons';
import { useCart } from '../../context/CartContext';

const ProductCard = ({ product, index }) => {
  const { addToCart, toggleWishlist, isInWishlist } = useCart();
  const inWishlist = isInWishlist(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: 'easeOut' }}
      whileHover={{ y: -5 }}
      className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-shadow border-2 border-eco-green/10 hover:border-eco-green/30"
    >
      <Link to={`/product/${product.id}`}>
        <div className="relative h-56 bg-soft-cream overflow-hidden group">
          <img
            src={product.image}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/400x400?text=Product+Image';
            }}
          />
          <div className="absolute top-3 right-3 bg-eco-green text-white px-3 py-1 rounded-full text-sm font-semibold flex items-center space-x-1">
            <FontAwesomeIcon icon={faLeaf} size="xs" />
            <span>Eco</span>
          </div>
          {product.moq && (
            <div className="absolute bottom-3 left-3 bg-white/90 text-eco-dark-green px-3 py-1 rounded-full text-sm font-semibold">
              Pack of {product.moq}
            </div>
          )}
        </div>
      </Link>
      <div className="p-5">
        <div className="text-sm text-eco-dark-green/70 uppercase font-semibold mb-2">
          {product.category}
        </div>
        <Link to={`/product/${product.id}`}>
          <h3 className="text-lg font-semibold text-eco-dark-green mb-3 line-clamp-2 hover:text-eco-green transition-colors leading-snug">
            {product.title}
          </h3>
        </Link>
        <div className="flex items-center justify-between mb-4">
          <div>
            <div className="flex items-center text-2xl font-bold text-eco-green">
              <FontAwesomeIcon icon={faRupeeSign} className="text-lg" />
              <span>{product.price}</span>
            </div>
          </div>
          <motion.button
            onClick={handleWishlist}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="w-10 h-10 bg-soft-cream rounded-full flex items-center justify-center hover:bg-eco-green/10 transition-colors"
          >
            <FontAwesomeIcon
              icon={faHeart}
              className={inWishlist ? 'text-eco-green' : 'text-eco-dark-green/50'}
            />
          </motion.button>
        </div>
        <div className="flex gap-2">
          <motion.button
            onClick={handleAddToCart}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className="flex-1 bg-eco-green text-white py-3 rounded-lg font-semibold hover:bg-eco-dark-green transition-colors flex items-center justify-center space-x-2 text-lg"
          >
            <FontAwesomeIcon icon={faShoppingCart} />
            <span>Add to Cart</span>
          </motion.button>
          <Link to={`/product/${product.id}`}>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="px-5 py-3 border-2 border-eco-green text-eco-green rounded-lg font-semibold hover:bg-eco-green hover:text-white transition-colors text-lg"
            >
              View
            </motion.button>
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
