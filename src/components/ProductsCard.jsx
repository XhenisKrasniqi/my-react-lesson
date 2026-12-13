import React from 'react'

function ProductsCard({product}) {
  return (
    <div className="bg-white p-4 rounded-xl shadow-md">
        <img src={product.image} alt={product.title} className="w-full h-48 object-contain mb-4" /> 
      <p className="text-gray-600">{product.title}</p>
      <p className="text-gray-800 font-bold">${product.price}</p>
    </div>
  )
}

export default ProductsCard