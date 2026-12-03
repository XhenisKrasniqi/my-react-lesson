
import { useParams, Link } from 'react-router-dom'

function ProductDetail({ products }) {

  const { id } = useParams()

  const product = products.find((p) => p.id === Number(id))

  if (!product) {
    return <h1 className="text-center mt-10">Product not found</h1>
  }

  return (
    <div className="max-w-4xl mx-auto p-8">

      <Link to="/product" className="text-blue-600">
        ← Back to Products
      </Link>

      <div className="grid md:grid-cols-2 gap-8 mt-6">

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-80 object-cover rounded-lg"
        />

        <div>

          <h1 className="text-3xl font-bold">
            {product.name}
          </h1>

          <p className="text-gray-500 mt-2">
            {product.type}
          </p>

          <p className="mt-6">
            {product.description}
          </p>

          <h2 className="text-2xl font-bold text-blue-600 mt-6">
            {product.price} €
          </h2>

        </div>

      </div>

    </div>
  )
}

export default ProductDetail
