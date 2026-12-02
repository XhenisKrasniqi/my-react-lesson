import React, { useEffect , useState } from 'react'
import ProductsCard from '../components/ProductsCard'

function Products() {
    const [products, setProducts] = useState([])

    useEffect(()=>{
        fetch('https://fakestoreapi.com/products')
        .then(res=>res.json())
        .then(data=>setProducts(data))
    }, [])
  return (
    <div className="bg-green-400 min-h-screen p-10">
        <div className="bg-white p-10 rounded-xl shadow-md">
            <h1 className="text-2xl font-bold text-gray-800">Products</h1>
            <div className="grid grid-cols-4 gap-4 mt-4">
                {products.map(product=>(
                    <ProductsCard product={product}
                    key={product.id}
                    />
                    
                ))}
            </div>
        </div>
    </div>
  )
}

export default Products