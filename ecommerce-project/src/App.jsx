import { Routes, Route } from 'react-router'
import { HoomePage } from './pages/HomePage'
import { Checkout } from './pages/Checkout'

import './App.css'

function App() {
  return (
    <Routes>
      <Route index element={<HoomePage/>} />
      <Route path='checkout' element={<Checkout />} />
    </Routes>
  )
}

export default App
