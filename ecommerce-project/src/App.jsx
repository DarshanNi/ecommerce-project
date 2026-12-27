import { Routes, Route } from 'react-router'
import { HoomePage } from './pages/HomePage'

import './App.css'

function App() {
  return (
    <Routes>
      <Route index element={<HoomePage/>} />
      <Route path='checkout' element={<div>test checkout page</div>} />
    </Routes>
  )
}

export default App
