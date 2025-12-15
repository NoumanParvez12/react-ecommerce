import axios from 'axios';
import { Routes, Route } from 'react-router';
import { HomePage } from './pages/HomePage'
import { CheckoutPage } from './pages/CheckoutPage';
import {OrdersPage} from './pages/OrdersPage';
import { TrackPage } from './pages/TrackingPage';
import './App.css'
import { useEffect, useState } from 'react';

function App() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
      axios.get('http://localhost:3000/api/cart-items')
      .then((response) => {
        setCart(response.data)
      });
  },[]);
  
 
  return (
    <Routes>
      
      <Route index element={<HomePage />} />
      <Route path="checkout" element={<CheckoutPage />} />
      <Route path="/orders" element={<OrdersPage />} />
      <Route path="/track" element={<TrackPage />} />
    </Routes>
// if path == element , use index
  )
}

export default App
