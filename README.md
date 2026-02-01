# PartyPaper 🎉 - Party & Decoration Paper Products E-Commerce

A modern, colorful, and festive e-commerce website for party and decoration paper products. Built for event planners, shop owners, bulk buyers, and retail customers.

## 🚀 Features

- **Modern React + Vite Setup** - Fast development and optimized builds
- **Responsive Design** - Mobile-first approach with Tailwind CSS
- **Smooth Animations** - Framer Motion for scroll-based animations and micro-interactions
- **E-Commerce Functionality** - Shopping cart, wishlist, checkout flow
- **API Integration** - Axios for fetching product data
- **Colorful, Festive UI** - Vibrant design perfect for party products
- **Multiple Pages** - Home, Products, Product Detail, Cart, Checkout, Category, Bulk Order, About, Contact

## 🎨 Design Theme

- **Colors**: Party pink, purple, blue, yellow, orange, green - vibrant and festive
- **Typography**: Inter / Poppins (modern sans-serif)
- **Style**: Colorful, fun, festive with modern e-commerce look
- **Focus**: Party products, celebrations, bulk + retail ordering

## 📦 Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

4. Preview production build:
```bash
npm run preview
```

## 🏗️ Project Structure

```
src/
├── assets/
│   ├── images/
│   └── icons/
├── components/
│   ├── common/
│   │   └── AnimatedStats.jsx
│   ├── layout/
│   │   ├── Header.jsx
│   │   └── Footer.jsx
│   └── ui/
│       ├── Button.jsx
│       ├── LoadingSkeleton.jsx
│       └── ProductCard.jsx
├── context/
│   └── CartContext.jsx
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Products.jsx
│   ├── ProductDetail.jsx
│   ├── Category.jsx
│   ├── Cart.jsx
│   ├── Checkout.jsx
│   ├── BulkOrder.jsx
│   └── Contact.jsx
├── services/
│   └── api.js
├── hooks/
│   └── useScrollAnimation.js
├── styles/
│   └── index.css
├── App.jsx
└── main.jsx
```

## 🛠️ Tech Stack

- **React 18** - UI library
- **Vite** - Build tool and dev server
- **React Router** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Framer Motion** - Animation library
- **Axios** - HTTP client
- **Font Awesome** - Icon library
- **Context API** - State management for cart and wishlist

## 📄 Pages

### Home
- Hero section with festive visuals
- Occasion cards (Birthday, Wedding, Baby Shower, etc.)
- Popular categories grid
- Featured/best-selling products
- Party combo kits section
- Customer reviews
- Trust badges

### Products
- Product grid with search and category filters
- Occasion and theme filtering
- Product cards with add to cart and wishlist
- Loading states and error handling

### Product Detail
- Image gallery
- Product description and specifications
- Color and theme selection
- Quantity selector
- Add to cart / Buy now
- Related products

### Category
- Advanced filters (Occasion, Theme, Color, Price)
- Visual category cards
- Responsive product grid

### Cart
- Cart item management
- Quantity updates
- Order summary
- Proceed to checkout

### Checkout
- Delivery address form
- Payment options (UPI, Card, COD)
- Order summary
- Order placement

### Bulk Order
- MOQ-based pricing tiers
- Bulk order inquiry form
- Benefits for bulk buyers
- GST invoice support info

### About
- Brand story
- Core values
- Sustainability message
- Why choose us

### Contact
- Contact form
- Business information
- WhatsApp support link

## 🎭 Features

- **Shopping Cart** - Add, remove, update quantities
- **Wishlist** - Save favorite products
- **Search** - Search products with real-time filtering
- **Filters** - Filter by category, occasion, theme, color, price
- **Responsive Design** - Works on all devices
- **Animations** - Smooth scroll animations and hover effects
- **Indian Market** - ₹ currency, UPI payment, COD option

## 🔌 API Integration

The project uses Fake Store API as a dummy REST API. Products are transformed to match the party products theme. To integrate with a real backend:

1. Update `src/services/api.js` with your API endpoint
2. Adjust the data transformation logic as needed
3. Update environment variables if required

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly interactions
- Optimized layouts for all screen sizes

## 🎯 Future Enhancements

- Real backend API integration
- User authentication
- Order tracking
- Product reviews and ratings
- Festival landing pages
- Admin panel
- Discount & coupon system
- WhatsApp integration
- Payment gateway integration

## 📝 License

This project is created for demonstration purposes.
