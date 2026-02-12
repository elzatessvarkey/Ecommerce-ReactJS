# E-commerce Application

A full-stack e-commerce application built with React and Node.js, featuring product browsing, shopping cart management, checkout, and order tracking.

## Table of Contents
- [Project Structure](#project-structure)
- [Features](#features)
- [Technology Stack](#technology-stack)
- [Core Functionalities & Implementation](#core-functionalities--implementation)
- [Installation & Setup](#installation--setup)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Development Scripts](#development-scripts)
- [Testing](#testing)

## Project Structure

```
Ecommerce-ReactJS/
├── ecommerce_backend/     # Node.js Express backend
│   ├── src/
│   │   ├── app.js                    # Express app configuration
│   │   ├── config/
│   │   │   ├── database.js           # Sequelize database configuration
│   │   │   └── env.js                # Environment variables
│   │   ├── controllers/              # API route handlers
│   │   │   ├── cart.controller.js
│   │   │   ├── delivery.controller.js
│   │   │   ├── order.controller.js
│   │   │   ├── payment.controller.js
│   │   │   ├── product.controller.js
│   │   │   └── utility.controller.js
│   │   ├── middlewares/
│   │   │   └── error.middleware.js   # Error handling middleware
│   │   ├── models/                   # Sequelize models
│   │   │   ├── CartItem.js
│   │   │   ├── DeliveryOption.js
│   │   │   ├── Order.js
│   │   │   ├── Product.js
│   │   │   └── index.js
│   │   └── routes/
│   │       └── api.routes.js         # API route definitions
│   ├── backend/                      # JSON data files
│   ├── defaultData/                  # Default seed data
│   ├── images/                       # Static image assets
│   └── server.js                     # Entry point
│
└── ecommerce_react/       # React frontend
    ├── src/
    │   ├── App.jsx                   # Main app component with routing
    │   ├── main.jsx                  # React entry point
    │   ├── components/
    │   │   └── Header.jsx            # Navigation header
    │   ├── pages/
    │   │   ├── home/
    │   │   │   ├── HomePage.jsx      # Main product listing page
    │   │   │   ├── Product.jsx       # Individual product component
    │   │   │   └── ProductsGrid.jsx  # Product grid layout
    │   │   ├── checkout/
    │   │   │   ├── CheckoutPage.jsx  # Main checkout page
    │   │   │   ├── CheckoutHeader.jsx
    │   │   │   ├── OrderSummary.jsx  # Order summary component
    │   │   │   ├── CartItemDetails.jsx
    │   │   │   └── PaymentSummary.jsx
    │   │   ├── orders/
    │   │   │   ├── OrdersPage.jsx    # View all orders
    │   │   │   ├── OrderHeader.jsx
    │   │   │   └── OrderDetailsGrid.jsx
    │   │   ├── tracking/
    │   │   │   └── TrackingPage.jsx  # Order tracking page
    │   │   └── notFoundPages/
    │   │       └── NotFoundPage.jsx
    │   └── utils/
    │       └── money.js              # Currency formatting utility
    └── public/                       # Static assets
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
  - Database abstraction layer
  - Model definitions and associations
  - Automatic table creation and synchronization
- **SQLite3 5.1.7**: Database (can be configured for MySQL/PostgreSQL)
- **CORS**: Cross-origin resource sharing middleware
- **dotenv 17.2.3**: Environment variable management
- **Fuse.js 7.1.0**: Fuzzy search for products
- **Nodemon 3.1.11**: Development auto-reload
- **ESLint 9.39.2**: Code linting

### Testing
- **Vitest 3.1.2**: Unit testing framework
- **@testing-library/react**: React component testing utilities
- **@testing-library/user-event**: User interaction simulation

## Core Functionalities & Implementation

### 1. Database Setup with Sequelize ORM
**Implementation:**
- Configured Sequelize with SQLite database
- Created models with relationships:
  - Products table with UUID primary keys
  - Cart items with foreign key references to products
  - Orders with JSON product data
  - Delivery options table
- Automatic database synchronization on server start
- Seed data population for initial setup

**Key Files:**
- `src/config/database.js` - Database connection
- `src/models/*.js` - Model definitions
- `defaultData/*.js` - Seed data

### 2. RESTful API Design
**Implementation:**
- Organized routes with Express Router
- Controller-based architecture for separation of concerns
- Consistent response format: `{ data: {...}, status: 'success/error' }`
- Query parameter support for filtering and expansion
- Error handling middleware for centralized error responses

**Key Features:**
- Products endpoint with fuzzy search using Fuse.js
- Cart CRUD operations
- Order creation and retrieval
- Payment summary calculation
- Delivery options with estimated delivery time calculation

**Key Files:**
- `src/routes/api.routes.js` - Route definitions
- `src/controllers/*.js` - Business logic
- `src/middlewares/error.middleware.js` - Error handling

### 3. React Component Architecture
**Implementation:**
- Functional components with React Hooks
- Component composition and reusability
- Props-based data flow
- Custom hooks for data fetching
- Separation of concerns (presentational vs. container components)

**State Management:**
- useState for local component state
- useEffect for side effects and data fetching
- Props drilling for shared state (cart, loadCart function)
- No external state management library (Redux/Context API)

**Key Components:**
- `HomePage` - Container component for product display
- `Product` - Presentational component with add to cart logic
- `CheckoutPage` - Complex component with multiple data sources
- `TrackingPage` - Dynamic routing with URL parameters

### 4. Client-Side Routing
**Implementation:**
- React Router 7.8.0 for navigation
- MemoryRouter for testing
- Dynamic routes with URL parameters
- useNavigate hook for programmatic navigation
- useParams for accessing route parameters
- useSearchParams for query string handling

**Routes:**
- `/` - Home page with product grid
- `/checkout` - Checkout page
- `/orders` - Orders history
- `/tracking/:orderId/:productId` - Order tracking
- `*` - 404 Not Found page

**Key Files:**
- `src/App.jsx` - Route definitions
- Components using `useNavigate`, `useParams`, `useSearchParams`

### 5. Asynchronous Data Fetching
**Implementation:**
- Axios for HTTP requests
- Async/await syntax for cleaner code
- Try-catch error handling
- Loading states during API calls
- Full URL specification for API endpoints

**Patterns Used:**
```javascript
useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/endpoint');
      setData(response.data.data);
    } catch (error) {
      console.error('Error:', error);
    }
  };
  fetchData();
}, [dependencies]);
```

### 6. Form Handling & User Interactions
**Implementation:**
- Controlled components for form inputs
- Event handlers for user actions
- Validation before API calls
- Visual feedback for actions

**Examples:**
- Quantity selector dropdown
- Add to cart button with loading state
- Update quantity modal
- Delete confirmation

### 7. Dynamic UI Updates
**Implementation:**
- Conditional rendering based on state
- CSS class toggling for animations
- Timed state changes with setTimeout
- Modal overlays with backdrop click handling

**Key Features:**
- "Added to Cart" message with auto-hide
- Cart count update in header
- Progress bar animation
- Loading states

### 8. Date & Time Handling
**Implementation:**
- Day.js library for date formatting
- Millisecond timestamp calculations
- Relative time calculations for delivery tracking
- Formatted date display (e.g., "Monday, January 15")

**Usage:**
```javascript
dayjs(timestamp).format('dddd, MMMM D')
dayjs().valueOf() // Current timestamp in ms
```

### 9. Currency Formatting
**Implementation:**
- Utility function to convert cents to dollars
- Consistent formatting across the application
- Precision to 2 decimal places

**Function:**
```javascript
export function formatMoney(amountCents) {
  return `$${(amountCents / 100).toFixed(2)}`;
}
```

### 10. Responsive Design
**Implementation:**
- CSS Grid for flexible layouts
- Media queries for breakpoints
- Mobile-first approach
- Flexbox for component layouts

**Breakpoints:**
- 2000px - 8 columns
- 1600px - 7 columns
- 1300px - 6 columns
- 1000px - 5 columns
- 800px - 4 columns
- 575px - 3 columns
- 450px - 2 columns
- Below 450px - 1 column

### 11. Modal Implementation
**Implementation:**
- Portal-free modal overlay
- Event propagation control
- Backdrop click to close
- Escape key handling (optional)
- Z-index stacking

**Components:**
- Update quantity modal in CartItemDetails
- Custom styling with CSS overlays

### 12. Error Handling & Debugging
**Implementation:**
- Try-catch blocks for async operations
- Console.error for debugging
- Error middleware on backend
- Null checks for data safety
- Default values for optional props

**Patterns:**
```javascript
// Null safety
{data && data.map(...)}

// Error boundaries
try {
  await apiCall();
} catch (error) { with React Testing Library:

```bash
cd ecommerce_react
npm run test
```

**Test Coverage:**
- Utility function tests (money formatting)
- Component rendering tests
- User interaction tests
- API integration tests with mocks

**Testing Best Practices:**
- Mock external dependencies (axios)
- Use data-testid for reliable element selection
- Test user behavior, not implementation details
- Async handling with findBy queries

## Project Development Process

This project was built using modern web development practices:

1. **Backend Development:**
   - Set up Express server with modular architecture
   - Configured Sequelize ORM with SQLite
   - Created RESTful API endpoints
   - Implemented CORS for cross-origin requests
   - Added error handling middleware
   - Seeded database with default data

2. **Frontend Development:**
   - Set up React project with Vite
   - Configured React Router for navigation
   - Built reusable components
   - Implemented state management with hooks
   - Created responsive layouts with CSS Grid
   - Added form handling and validation
   - Integrated API calls with Axios

3. **Testing & Debugging:**
   - Added unit tests with Vitest
   - Tested components with React Testing Library
   - Fixed API response format inconsistencies
   - Debugged CORS issues
   - Handled null/undefined data gracefully

4. **UI/UX Enhancements:**
   - Added visual feedback for user actions
   - Implemented loading states
   - Created modal dialogs
   - Added responsive design for mobile
   - Formatted currency and dates consistently

## Common Issues & Solutions

### CORS Errors
**Problem:** Frontend cannot access backend API  
**Solution:** Configure CORS middleware in `src/app.js` with frontend origin

### API Response Format
**Problem:** Frontend expects different data structure  
**Solution:** Wrap responses in `{ data: {...} }` format consistently

### Null/Undefined Errors
**Problem:** Components crash when data is loading  
**Solution:** Add null checks (`data && data.map()`) or default values

### Port Conflicts
**Problem:** Port already in use  
**Solution:** Vite automatically tries next available port (5174, 5175, etc.)

## Learning Outcomes

This project demonstrates proficiency in:
- Full-stack JavaScript development
- RESTful API design and implementation
- React component architecture
- Database design and ORM usage
- Asynchronous programming
- State management in React
- Responsive web design
- Testing methodologies
- Debugging techniques
- Error handling strategies
```

### 13. CORS Configuration
**Implementation:**
- CORS middleware in Express app
- Origin whitelist for security
- Credentials support if needed

**Configuration:**
```javascript
app.use(cors({
  origin: 'http://localhost:5173'
}));
```

### 14. Environment Configuration
**Implementation:**
- dotenv for environment variables
- Separate development/production configs
- Database dialect configuration
- Port configuration

**Variables:**
- PORT
- NODE_ENV
- DB_DIALECT

### 15. Testing Strategy
**Implementation:**
- Unit tests for utility functions
- Component tests with React Testing Library
- Mock API calls with Vitest
- Test data fixtures
- Async test handling with waitFor/findBy

**Test Files:**
- `money.test.js` - Currency formatting tests
- `HomePage.test.jsx` - Product display tests
- `PaymentSummary.test.jsx` - Payment summary tests

**Mocking Pattern:**
```javascript
vi.mock('axios');
axios.get.mockImplementation(async (url) => {
  if (url === '/api/products') {
    return { data: { data: mockProducts } };
  }
});
```

### 16. Code Organization
**Implementation:**
- Feature-based folder structure
- Separation of concerns (MVC pattern on backend)
- Reusable utility functions
- Modular components
- Consistent naming conventions

### 17. Static Asset Serving
**Implementation:**
- Express static middleware
- Public folder for frontend assets
- Image serving from backend
- Path resolution for imports

### 18. Development Workflow
**Implementation:**
- Hot module replacement with Vite
- Nodemon for backend auto-reload
- ESLint for code quality
- Consistent code formatting
- Git version control (recommended)

### 19. Build & Deployment
**Implementation:**
- Vite build for production
- Static file serving from Express
- SPA fallback routing
- Optimized bundle size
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
