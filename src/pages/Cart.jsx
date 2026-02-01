import { motion } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faShoppingCart,
  faTrash,
  faPlus,
  faMinus,
  faRupeeSign,
  faArrowRight,
} from '@fortawesome/free-solid-svg-icons';
import { useCart } from '../context/CartContext';
import Button from '../components/ui/Button';

const Cart = () => {
  const { cartItems, removeFromCart, updateCartQuantity, getCartTotal, clearCart } = useCart();
  const navigate = useNavigate();

  const subtotal = getCartTotal();
  const shipping = subtotal > 500 ? 0 : 50;
  const total = subtotal + shipping;

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen py-20 bg-light-bg">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-md mx-auto text-center bg-white p-12 rounded-xl shadow-lg"
          >
            <div className="text-6xl mb-6">🛒</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-8">Add some products to get started!</p>
            <Link to="/products">
              <Button variant="primary" className="bg-party-pink text-white">
                Continue Shopping
                <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 bg-light-bg">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-gray-800 mb-8">Shopping Cart</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item, index) => (
              <motion.div
                key={`${item.id}-${JSON.stringify(item.selectedOptions)}`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
                className="bg-white rounded-xl shadow-md p-6 flex flex-col md:flex-row gap-4"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full md:w-32 h-32 object-cover rounded-lg"
                  onError={(e) => {
                    e.target.src = 'https://via.placeholder.com/200x200?text=Product';
                  }}
                />
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">{item.title}</h3>
                  {item.selectedOptions && Object.keys(item.selectedOptions).length > 0 && (
                    <div className="text-sm text-gray-600 mb-2">
                      {Object.entries(item.selectedOptions).map(([key, value]) => (
                        <span key={key} className="mr-3">
                          {key}: {value}
                        </span>
                      ))}
                    </div>
                  )}
                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() =>
                          updateCartQuantity(
                            item.id,
                            item.quantity - 1,
                            item.selectedOptions
                          )
                        }
                        className="w-8 h-8 border-2 border-gray-300 rounded-lg flex items-center justify-center hover:border-party-pink transition-colors"
                      >
                        <FontAwesomeIcon icon={faMinus} className="text-xs" />
                      </button>
                      <span className="text-lg font-semibold w-8 text-center">{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateCartQuantity(
                            item.id,
                            item.quantity + 1,
                            item.selectedOptions
                          )
                        }
                        className="w-8 h-8 border-2 border-gray-300 rounded-lg flex items-center justify-center hover:border-party-pink transition-colors"
                      >
                        <FontAwesomeIcon icon={faPlus} className="text-xs" />
                      </button>
                    </div>
                    <div className="flex items-center space-x-4">
                      <div className="text-xl font-bold text-party-pink">
                        <FontAwesomeIcon icon={faRupeeSign} />
                        {item.price * item.quantity}
                      </div>
                      <button
                        onClick={() => removeFromCart(item.id, item.selectedOptions)}
                        className="text-red-500 hover:text-red-700 transition-colors"
                      >
                        <FontAwesomeIcon icon={faTrash} />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}

            <div className="flex justify-between items-center pt-4">
              <Link to="/products">
                <button className="text-party-pink hover:underline flex items-center space-x-2">
                  <FontAwesomeIcon icon={faArrowRight} className="rotate-180" />
                  <span>Continue Shopping</span>
                </button>
              </Link>
              <button
                onClick={clearCart}
                className="text-red-500 hover:text-red-700 transition-colors"
              >
                Clear Cart
              </button>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-md p-6 sticky top-24"
            >
              <h2 className="text-xl font-bold text-gray-800 mb-6">Order Summary</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span>
                    <FontAwesomeIcon icon={faRupeeSign} />
                    {subtotal}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span>
                    {shipping === 0 ? (
                      <span className="text-green-600">Free</span>
                    ) : (
                      <>
                        <FontAwesomeIcon icon={faRupeeSign} />
                        {shipping}
                      </>
                    )}
                  </span>
                </div>
                {subtotal < 500 && (
                  <div className="text-sm text-party-pink">
                    Add <FontAwesomeIcon icon={faRupeeSign} />
                    {500 - subtotal} more for free shipping!
                  </div>
                )}
                <div className="border-t pt-4">
                  <div className="flex justify-between text-xl font-bold text-gray-800">
                    <span>Total</span>
                    <span className="text-party-pink">
                      <FontAwesomeIcon icon={faRupeeSign} />
                      {total}
                    </span>
                  </div>
                </div>
              </div>

              <Button
                variant="primary"
                className="w-full bg-party-pink text-white mb-4"
                onClick={() => navigate('/checkout')}
              >
                Proceed to Checkout
                <FontAwesomeIcon icon={faArrowRight} className="ml-2" />
              </Button>

              <Link to="/bulk-order">
                <Button variant="outline" className="w-full border-party-pink text-party-pink">
                  Bulk Order Inquiry
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

