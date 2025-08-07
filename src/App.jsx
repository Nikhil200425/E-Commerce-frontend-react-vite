import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Products from './pages/Products'
import CreateProduct from './components/CreateProduct'
import { BrowserRouter as Router,Routes,Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import ProductDetail from './pages/ProductDetail'
import EditProduct from './components/EditProduct'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import OrderHistory from './components/OrderHistory'

function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
    <Navbar/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/products" element={<Products/>}/>
      <Route path="/createProduct" element={<CreateProduct/>}/>
      <Route path="/products/:id" element={<ProductDetail/>}/>
      <Route path="/products/:id/edit" element={<EditProduct/>}/>
      <Route path="/cart" element={<Cart/>}/>
      <Route path="/checkout" element={<Checkout/>}/>
      <Route path="/orderHistory" element={<OrderHistory/>}/>
    </Routes> 
    </Router>
  )
}

export default App
