
import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Home from './pages/Home'
import Product from './pages/Product'
import CreateProduct from './pages/CreateProduct'
import ProductDetail from './pages/ProductDetail'

function App() {

  const [products, setProducts] = useState(() => {
    return JSON.parse(localStorage.getItem('products')) || []
  })

  useEffect(() => {
    localStorage.setItem('products', JSON.stringify(products))
  }, [products])

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route
          path="/product"
          element={<Product products={products} />}
        />

        <Route
          path="/admin/create"
          element={
            <CreateProduct
              products={products}
              setProducts={setProducts}
            />
            
          }
        />

        <Route
          path="/product/:id"
          element={<ProductDetail products={products} />}
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
