import axios from 'axios';
import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router'
import { HomePage } from './pages/home/HomePage';
import { CheckoutPage } from './pages/checkout/CheckoutPage';
import { OrdersPage } from './pages/orders/OrdersPage';
import { TrackingPage } from './pages/tracking/TrackingPage'
import { NotFoundPage } from './pages/notFoundPages/NotFoundPage';
import './App.css'

function App() {

  const [cart, setCart] = useState([]);

  useEffect(() => {
      axios.get('/api/cart-items?expand=product')
        .then((response) => {
          setCart(response.data.data);
        })
        .catch((error) => {
          console.error('Error fetching cart items:', error);
        });
      }, []);

  return (
    <Routes>
      <Route index element={<HomePage cart={cart} />} />
      <Route path="checkout" element={<CheckoutPage cart={cart} />} />
      <Route path="orders" element={<OrdersPage cart={cart} />} />
      <Route path="tracking" element={<TrackingPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  )
}

export default App
