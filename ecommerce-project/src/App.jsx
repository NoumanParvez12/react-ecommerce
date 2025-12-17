import axios from 'axios';
import { Routes, Route } from 'react-router';
import { HomePage } from './pages/home/HomePage'
import { CheckoutPage } from './pages/checkout/CheckoutPage';
import {OrdersPage} from './pages/orders/OrdersPage';
import { TrackPage } from './pages/TrackingPage';
import './App.css'
import { useEffect, useState } from 'react';

function App() {
  const [cart, setCart] = useState([]);

  const loadCart = async () => {
      const response = await axios.get('http://localhost:3000/api/cart-items?expand=product');
        setCart(response.data);
    };

  useEffect(() => {
    loadCart();
      
  },[]);
  //?expands... is a query parameter it lets us add additional info to our products
 
  return (
    <Routes>
      
      <Route index element={<HomePage cart={cart} loadCart={loadCart} />} />
      <Route path="checkout" element={<CheckoutPage  cart={cart} loadCart={loadCart} />} />
      <Route path="/orders" element={<OrdersPage cart={cart} />} />
      <Route path="/track" element={<TrackPage />} />
    </Routes>
// if path == element , use index
  )
}

export default App
