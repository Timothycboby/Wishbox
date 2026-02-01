import { motion } from 'framer-motion';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faIndustry,
  faLeaf,
  faUsers,
  faAward,
  faRecycle,
  faGlobe,
  faHeart,
} from '@fortawesome/free-solid-svg-icons';

const About = () => {
  const values = [
    {
      icon: faHeart,
      title: 'Quality First',
      description: 'We never compromise on quality. Every product undergoes rigorous quality checks to ensure the best for your celebrations.',
    },
    {
      icon: faUsers,
      title: 'Customer Focus',
      description: 'Your satisfaction is our priority. We work closely with customers to meet their specific party needs.',
    },
    {
      icon: faIndustry,
      title: 'Innovation',
      description: 'Continuously improving our designs and products to make your celebrations more memorable.',
    },
  ];

  const sustainabilityFeatures = [
    {
      icon: faRecycle,
      title: '100% Recyclable',
      description: 'All our products are fully recyclable and biodegradable.',
    },
    {
      icon: faLeaf,
      title: 'Eco-Friendly Materials',
      description: 'Made from sustainable and safe materials.',
    },
    {
      icon: faGlobe,
      title: 'Green Manufacturing',
      description: 'Committed to reducing our environmental impact.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="gradient-party text-white py-20">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              About PartyPaper 🎉
            </h1>
            <p className="text-xl opacity-95 leading-relaxed">
              Making celebrations more colorful and memorable since 2010. We're your trusted 
              partner for all party and decoration paper products, serving event planners, 
              shop owners, and families across India.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-6">
                Our Story
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                PartyPaper was born from a simple idea: every celebration deserves beautiful, 
                high-quality decorations. What started as a small family business has grown into 
                one of India's leading suppliers of party paper products.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, we serve thousands of customers - from families planning birthday parties 
                to event planners organizing grand weddings. Our commitment to quality, variety, 
                and customer service remains unchanged.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-gradient-to-br from-party-pink to-party-purple p-8 rounded-2xl text-white"
            >
              <div className="text-6xl mb-4 text-center">🎊</div>
              <div className="text-center">
                <div className="text-4xl font-bold mb-2">14+</div>
                <div className="text-xl opacity-90">Years of Experience</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-light-bg">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Our Core Values
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ y: -10, scale: 1.02 }}
                className="bg-white p-8 rounded-xl shadow-md hover:shadow-xl transition-shadow text-center"
              >
                <div className="w-16 h-16 bg-party-pink/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon
                    icon={value.icon}
                    className="text-party-pink text-2xl"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Sustainability Section */}
      <section className="py-20 bg-gradient-to-r from-party-green to-party-blue text-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Sustainability & Eco-Friendly Practices
            </h2>
            <p className="text-xl max-w-2xl mx-auto opacity-90">
              We're committed to protecting the environment while celebrating life's moments
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {sustainabilityFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                whileHover={{ scale: 1.05 }}
                className="bg-white/10 backdrop-blur-sm p-8 rounded-xl text-center border border-white/20"
              >
                <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <FontAwesomeIcon icon={feature.icon} className="text-2xl" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="opacity-90">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Why Choose PartyPaper?
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '📦', title: 'Wide Variety', desc: '200+ products' },
              { icon: '💰', title: 'Best Prices', desc: 'Competitive rates' },
              { icon: '🚚', title: 'Fast Delivery', desc: 'Quick shipping' },
              { icon: '⭐', title: 'Top Quality', desc: 'Premium materials' },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-light-bg p-6 rounded-xl text-center"
              >
                <div className="text-4xl mb-3">{item.icon}</div>
                <div className="font-semibold text-gray-800 mb-1">{item.title}</div>
                <div className="text-sm text-gray-600">{item.desc}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
