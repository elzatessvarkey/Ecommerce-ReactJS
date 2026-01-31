# E-commerce Application

A full-stack e-commerce application built with React and Node.js, featuring product browsing, shopping cart management, checkout, and order tracking.

## Project Structure

```
Ecommerce-ReactJS/
├── ecommerce_backend/     # Node.js Express backend
└── ecommerce_react/       # React frontend
```

## Features

### 1. Product Management
- **Product Display**: Grid layout showing all available products
- **Product Information**: Each product displays:
  - Product image
  - Product name
  - Star ratings with review count
  - Price (formatted in dollars)
- **Quantity Selection**: Dropdown to select quantity (1-10) before adding to cart
- **Responsive Grid**: Automatically adjusts columns based on screen size (8 columns on large screens, down to 1 column on mobile)

### 2. Shopping Cart
- **Add to Cart**: 
  - Click "Add to Cart" button to add products
  - Visual feedback with checkmark icon and "Added" message (2-second display)
  - Quantity selector resets to 1 after adding
  - Button shows loading state while adding
- **Cart Display**: Header shows current cart item count
- **Update Quantity**: 
  - Modal popup with dropdown to change quantity (1-10)
  - "Select the quantity" placeholder
  - Save/Cancel buttons
- **Delete Items**: Remove items from cart with confirmation
- **Cart Persistence**: Cart data stored in backend database

### 3. Checkout Page
- **Order Summary**: 
  - Display all cart items with product details
  - Show selected delivery option for each item
  - Product quantity with update/delete options
- **Delivery Options**:
  - Multiple delivery speed options (standard, express, etc.)
  - Delivery date calculation and display
  - Free shipping or paid shipping options
  - Radio button selection for each cart item
- **Payment Summary**:
  - Items subtotal
  - Shipping & handling costs
  - Tax calculation (10%)
  - Order total
- **Place Order**: Button to finalize the order

### 4. Order Management
- **Orders Page**: View all past orders sorted by date
- **Order Details**: Each order displays:
  - Order date
  - Total cost
  - List of products with quantities
  - Delivery information

### 5. Order Tracking
- **Track Order**: Individual tracking page for each product in an order
- **Delivery Status**:
  - Visual progress bar showing delivery progress
  - Three stages: Preparing, Shipped, Delivered
  - Current status highlighted
  - Percentage-based progress calculation
- **Product Information**: Shows tracked product details and quantity
- **Delivery Date**: Estimated or actual delivery date display

### 6. API Integration
- **RESTful API**: Full CRUD operations for:
  - Products
  - Cart items
  - Orders
  - Delivery options
- **CORS Enabled**: Frontend can communicate with backend on different ports
- **Error Handling**: Try-catch blocks and proper error responses

## Technology Stack

### Frontend
- **React 19.1.0**: UI library
- **React Router 7.8.0**: Client-side routing
- **Axios 1.8.4**: HTTP requests
- **Day.js 1.11.13**: Date formatting
- **Vite 6.3.5**: Build tool and dev server

### Backend
- **Node.js**: Runtime environment
- **Express 5.2.1**: Web framework
- **Sequelize 6.37.7**: ORM for database operations
- **SQLite3 5.1.7**: Database (can be configured for MySQL/PostgreSQL)
- **CORS**: Cross-origin resource sharing
- **dotenv 17.2.3**: Environment variable management
- **Fuse.js 7.1.0**: Fuzzy search for products

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Backend Setup

1. Navigate to backend directory:
```bash
cd ecommerce_backend
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env` file with configuration:
```env
PORT=5000
NODE_ENV=development
DB_DIALECT=sqlite
```

4. Start the backend server:
```bash
npm start
```

Backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd ecommerce_react
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

Frontend will run on `http://localhost:5173` (or 5174 if 5173 is occupied)

## API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products?search=query` - Search products with fuzzy matching

### Cart Items
- `GET /api/cart-items` - Get all cart items with product details
- `POST /api/cart-items` - Add item to cart
- `PUT /api/cart-items/:productId` - Update cart item quantity
- `DELETE /api/cart-items/:productId` - Remove item from cart

### Orders
- `GET /api/orders` - Get all orders (sorted by date)
- `GET /api/orders/:orderId?expand=products` - Get specific order with product details
- `POST /api/orders` - Create new order

### Delivery Options
- `GET /api/delivery-options?expand=estimatedDeliveryTime` - Get delivery options with calculated delivery times

### Payment Summary
- `GET /api/payment-summary` - Get cart payment summary (subtotal, shipping, tax, total)

## Database Schema

### Products
- id (UUID)
- image (string)
- name (string)
- rating (JSON: stars, count)
- priceCents (integer)
- keywords (array)

### Cart Items
- id (UUID)
- productId (UUID, foreign key)
- quantity (integer)
- deliveryOptionId (string, foreign key)

### Orders
- id (UUID)
- orderTimeMs (bigint)
- totalCostCents (integer)
- products (JSON array)

### Delivery Options
- id (string)
- deliveryDays (integer)
- priceCents (integer)

## Key Features Implementation

### 1. Add to Cart with Visual Feedback
- State management for quantity and visibility
- Conditional CSS classes for animations
- Timeout-based auto-hide of success message

### 2. Update Cart Modal
- Modal overlay with backdrop click to close
- Dropdown selection with save/cancel actions
- Prevents event propagation for modal content

### 3. Delivery Progress Tracking
- Time-based percentage calculation
- Visual progress bar with CSS styling
- Dynamic status highlighting based on progress

### 4. Responsive Design
- CSS Grid with media queries
- Mobile-first approach
- Breakpoints: 450px, 575px, 800px, 1000px, 1300px, 1600px, 2000px

### 5. Money Formatting
- Utility function to convert cents to dollars
- Consistent currency display throughout app

## Development Scripts

### Backend
- `npm start` - Start production server
- `npm run dev` - Start with nodemon (auto-reload)
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues

### Frontend
- `npm run dev` - Start Vite dev server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## Testing

Frontend includes Vitest for unit testing:
```bash
cd ecommerce_react
npm run test
```

## Future Enhancements

- User authentication and authorization
- Product reviews and ratings
- Wishlist functionality
- Advanced search and filters
- Payment gateway integration
- Email notifications
- Admin dashboard
- Inventory management

## License

This project is for educational purposes.

## Author

Created as part of an e-commerce learning project.
