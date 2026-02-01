import axios from 'axios';

const API_BASE_URL = 'https://fakestoreapi.com';

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Add response interceptor to handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Log error details for debugging
    if (error.response) {
      // Server responded with error status
      console.error(`API Error ${error.response.status}:`, error.response.data);
    } else if (error.request) {
      // Request was made but no response received
      console.error('Network Error: No response from server');
    } else {
      // Something else happened
      console.error('Request Error:', error.message);
    }
    return Promise.reject(error);
  }
);

// Transform Fake Store API products to match our paper products theme
export const transformProduct = (product) => {
  const categories = ['Plates', 'Cups', 'Banners', 'Streamers', 'Packaging', 'Décor'];
  const randomCategory = categories[Math.floor(Math.random() * categories.length)];
  
  return {
    id: product.id,
    title: product.title || `${randomCategory} - Premium Paper Product`,
    category: randomCategory,
    price: product.price || Math.floor(Math.random() * 50) + 10,
    image: product.image || `https://via.placeholder.com/400x400?text=${randomCategory}`,
    description: product.description || `High-quality ${randomCategory.toLowerCase()} made from eco-friendly materials. Perfect for bulk orders.`,
    moq: Math.floor(Math.random() * 500) + 100, // Minimum Order Quantity
  };
};

// Generate fallback mock products when API fails
const generateMockProducts = (count = 12) => {
  const categories = ['Plates', 'Cups', 'Banners', 'Streamers', 'Packaging', 'Décor'];
  const products = [];
  
  for (let i = 1; i <= count; i++) {
    const category = categories[i % categories.length];
    products.push({
      id: i,
      title: `${category} - Premium Paper Product ${i}`,
      category: category,
      price: Math.floor(Math.random() * 50) + 10,
      image: `https://via.placeholder.com/400x400?text=${encodeURIComponent(category)}`,
      description: `High-quality ${category.toLowerCase()} made from eco-friendly materials. Perfect for bulk orders.`,
      moq: Math.floor(Math.random() * 500) + 100,
    });
  }
  
  return products;
};

// Retry logic with exponential backoff
const retryRequest = async (requestFn, maxRetries = 3, delay = 1000) => {
  for (let attempt = 0; attempt < maxRetries; attempt++) {
    try {
      return await requestFn();
    } catch (error) {
      const isLastAttempt = attempt === maxRetries - 1;
      const isServerError = error.response?.status >= 500 || error.response?.status === 0;
      
      if (isLastAttempt || !isServerError) {
        throw error;
      }
      
      // Exponential backoff: delay * 2^attempt
      const waitTime = delay * Math.pow(2, attempt);
      console.warn(`API request failed (attempt ${attempt + 1}/${maxRetries}), retrying in ${waitTime}ms...`);
      await new Promise(resolve => setTimeout(resolve, waitTime));
    }
  }
};

export const fetchProducts = async () => {
  try {
    const response = await retryRequest(() => api.get('/products?limit=12'));
    return response.data.map(transformProduct);
  } catch (error) {
    console.error('Error fetching products from API, using fallback data:', error);
    // Return mock data as fallback
    return generateMockProducts(12);
  }
};

export const fetchProductById = async (id) => {
  try {
    const response = await retryRequest(() => api.get(`/products/${id}`));
    return transformProduct(response.data);
  } catch (error) {
    console.error('Error fetching product from API, using fallback data:', error);
    // Return mock product as fallback
    const categories = ['Plates', 'Cups', 'Banners', 'Streamers', 'Packaging', 'Décor'];
    const category = categories[parseInt(id) % categories.length];
    return {
      id: parseInt(id),
      title: `${category} - Premium Paper Product ${id}`,
      category: category,
      price: Math.floor(Math.random() * 50) + 10,
      image: `https://via.placeholder.com/400x400?text=${encodeURIComponent(category)}`,
      description: `High-quality ${category.toLowerCase()} made from eco-friendly materials. Perfect for bulk orders.`,
      moq: Math.floor(Math.random() * 500) + 100,
    };
  }
};

