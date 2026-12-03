
import { Link } from 'react-router-dom'

function ProductCard({ product }) {
  return (
    <Link to={`/product/${product.id}`}>

      <div className="bg-white shadow rounded-lg p-4">

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover rounded"
        />

        <h2 className="text-xl font-bold mt-3">
          {product.name}
        </h2>

        <p className="text-gray-500">
          {product.type}
        </p>

        <p className="mt-2">
          {product.description}
        </p>

        <h3 className="text-xl font-bold text-blue-600 mt-3">
          {product.price} €
        </h3>

      </div>

    </Link>
  )
}

export default ProductCard
