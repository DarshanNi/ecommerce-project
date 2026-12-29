
import axios from 'axios'
import { Routes, Route } from 'react-router'
import { useState,useEffect } from 'react'
import { HoomePage } from './pages/HomePage'
import { Checkout } from './pages/Checkout'
import { Order } from './pages/Order'

import './App.css'

function App() {
    const [cart,setCart] = useState([]);

  useEffect(()=>{
    axios.get('/api/cart-items?expand=product')
        .then((response)=>{
            setCart(response.data);
        })
  },[]);

  return (
    <Routes>
      <Route index element={<HoomePage cart={cart}/>} />
      <Route path='checkout' element={<Checkout cart={cart} />} />
      <Route path='orders' element={<Order />} />
    </Routes>
  )
}

export default App
