import { Link } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope, faPhone, faMapMarkerAlt, faComment, faLeaf } from '@fortawesome/free-solid-svg-icons';
import { motion } from 'framer-motion';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    shop: [
      { path: '/products', label: 'All Products' },
      { path: '/category/plates', label: 'Paper Plates' },
      { path: '/category/cups', label: 'Paper Cups' },
      { path: '/category/gift-wrapping', label: 'Gift Wrapping' },
    ],
    company: [
      { path: '/about', label: 'About Us' },
      { path: '/bulk-order', label: 'Bulk Order' },
      { path: '/contact', label: 'Contact' },
    ],
  };

  return (
    <footer className="bg-eco-dark-green text-white mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <FontAwesomeIcon icon={faLeaf} className="text-eco-light-green text-2xl" />
              <h3 className="text-2xl font-bold">EcoPaper</h3>
            </div>
            <p className="text-warm-beige mb-4 leading-relaxed text-lg">
              Your trusted source for eco-friendly paper products. 
              Sustainable, recyclable, and safe for your family celebrations.
            </p>
            <div className="flex space-x-4">
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-12 h-12 bg-eco-green rounded-full flex items-center justify-center hover:bg-eco-light-green transition-colors"
                aria-label="Facebook"
              >
                <span className="text-white text-lg">f</span>
              </motion.a>
              <motion.a
                href="#"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-12 h-12 bg-eco-green rounded-full flex items-center justify-center hover:bg-eco-light-green transition-colors"
                aria-label="Instagram"
              >
                <span className="text-white text-lg">in</span>
              </motion.a>
            </div>
          </motion.div>

          {/* Shop Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1, ease: 'easeOut' }}
          >
            <h4 className="text-xl font-semibold mb-4">Shop</h4>
            <ul className="space-y-3">
              {footerLinks.shop.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-warm-beige hover:text-eco-light-green transition-colors text-lg"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Company Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2, ease: 'easeOut' }}
          >
            <h4 className="text-xl font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-warm-beige hover:text-eco-light-green transition-colors text-lg"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3, ease: 'easeOut' }}
          >
            <h4 className="text-xl font-semibold mb-4">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3">
                <FontAwesomeIcon icon={faMapMarkerAlt} className="mt-1 text-eco-light-green text-lg" />
                <span className="text-warm-beige text-lg">123 Green Street, Eco City, India 123456</span>
              </li>
              <li className="flex items-center space-x-3">
                <FontAwesomeIcon icon={faPhone} className="text-eco-light-green text-lg" />
                <span className="text-warm-beige text-lg">+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-3">
                <FontAwesomeIcon icon={faEnvelope} className="text-eco-light-green text-lg" />
                <span className="text-warm-beige text-lg">info@ecopaper.com</span>
              </li>
              <li className="flex items-center space-x-3">
                <FontAwesomeIcon icon={faComment} className="text-eco-light-green text-lg" />
                <a href="https://wa.me/919876543210" className="text-warm-beige hover:text-eco-light-green transition-colors text-lg">
                  WhatsApp Support
                </a>
              </li>
            </ul>
          </motion.div>
        </div>

        <div className="border-t border-eco-green/30 mt-8 pt-8 text-center">
          <p className="text-warm-beige text-lg">
            © {currentYear} EcoPaper. All rights reserved. | Made with care for our planet 🌱
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
