import { motion } from 'framer-motion';

const Button = ({ children, variant = 'primary', className = '', ...props }) => {
  const baseStyles = 'px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 inline-flex items-center justify-center min-h-[56px]';
  
  const variants = {
    primary: 'bg-eco-green text-white hover:bg-eco-dark-green shadow-md hover:shadow-lg',
    secondary: 'bg-eco-light-green text-white hover:bg-eco-green shadow-md hover:shadow-lg',
    outline: 'border-2 border-eco-green text-eco-green hover:bg-eco-green hover:text-white',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
};

export default Button;
