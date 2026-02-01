import { useState } from 'react';
import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faUsers,
  faPercent,
  faFileInvoice,
  faTruck,
  faCheckCircle,
} from '@fortawesome/free-solid-svg-icons';
import Button from '../components/ui/Button';

const BulkOrder = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    businessType: '',
    quantity: '',
    products: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  const businessTypes = [
    'Event Planner',
    'Shop Owner',
    'Retailer',
    'Distributor',
    'Other',
  ];

  const benefits = [
    {
      icon: faPercent,
      title: 'Special Pricing',
      description: 'Get exclusive wholesale rates based on order quantity',
    },
    {
      icon: faFileInvoice,
      title: 'GST Invoice',
      description: 'Receive proper GST invoices for all your purchases',
    },
    {
      icon: faTruck,
      title: 'Bulk Shipping',
      description: 'Optimized shipping rates for large orders',
    },
    {
      icon: faUsers,
      title: 'Dedicated Support',
      description: 'Personal account manager for bulk buyers',
    },
  ];

  const moqPricing = [
    { range: '100-500 units', discount: '5% OFF' },
    { range: '500-1000 units', discount: '10% OFF' },
    { range: '1000-5000 units', discount: '15% OFF' },
    { range: '5000+ units', discount: '20% OFF + Custom Pricing' },
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        businessType: '',
        quantity: '',
        products: '',
        message: '',
      });

      setTimeout(() => {
        setSubmitStatus(null);
      }, 5000);
    }, 1500);
  };

  return (
    <div className="min-h-screen py-12 bg-light-bg">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            Bulk Order & Wholesale
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Special pricing for shop owners, event planners, and bulk buyers. 
            Get the best deals on large quantity orders!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Benefits */}
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Why Choose Bulk Order?</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              {benefits.map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="bg-white p-6 rounded-xl shadow-md"
                >
                  <div className="w-12 h-12 bg-party-pink/10 rounded-full flex items-center justify-center mb-4">
                    <FontAwesomeIcon icon={benefit.icon} className="text-party-pink text-xl" />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-800 mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-gray-600">{benefit.description}</p>
                </motion.div>
              ))}
            </div>

            {/* MOQ Pricing */}
            <div className="bg-white rounded-xl shadow-md p-6">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Minimum Order Quantity (MOQ) Pricing</h2>
              <div className="space-y-4">
                {moqPricing.map((tier, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="flex items-center justify-between p-4 bg-gradient-to-r from-party-pink/10 to-party-purple/10 rounded-lg"
                  >
                    <div>
                      <div className="font-semibold text-gray-800">{tier.range}</div>
                    </div>
                    <div className="text-party-pink font-bold">{tier.discount}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Inquiry Form */}
          <div className="lg:col-span-1">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-xl shadow-md p-6 sticky top-24"
            >
              <h2 className="text-xl font-bold text-gray-800 mb-6">Bulk Order Inquiry</h2>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-party-pink"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-party-pink"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-party-pink"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Company/Business Name
                  </label>
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-party-pink"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Business Type *
                  </label>
                  <select
                    name="businessType"
                    required
                    value={formData.businessType}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-party-pink"
                  >
                    <option value="">Select...</option>
                    {businessTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Estimated Quantity *
                  </label>
                  <input
                    type="text"
                    name="quantity"
                    required
                    value={formData.quantity}
                    onChange={handleChange}
                    placeholder="e.g., 1000 units"
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-party-pink"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Products of Interest
                  </label>
                  <textarea
                    name="products"
                    rows="3"
                    value={formData.products}
                    onChange={handleChange}
                    placeholder="List the products you're interested in..."
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-party-pink resize-none"
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Additional Message
                  </label>
                  <textarea
                    name="message"
                    rows="3"
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-party-pink resize-none"
                  />
                </div>

                {submitStatus === 'success' && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-green-50 border border-green-200 text-green-700 px-4 py-3 rounded-lg flex items-center space-x-2"
                  >
                    <FontAwesomeIcon icon={faCheckCircle} />
                    <span>Thank you! We'll contact you soon.</span>
                  </motion.div>
                )}

                <Button
                  type="submit"
                  variant="primary"
                  className="w-full bg-party-pink text-white"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Inquiry'}
                </Button>
              </form>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BulkOrder;

