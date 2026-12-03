
import { Link } from 'react-router-dom'

function Home() {
  return (
    <div className="text-center mt-20">

      <h1 className="text-4xl font-bold">
        Welcome to My Store
      </h1>

      <p className="mt-4 text-gray-500">
        Find your favorite products here.
      </p>

      <Link
        to="/product"
        className="inline-block mt-6 bg-blue-600 text-white px-6 py-3 rounded"
      >
        View Products
      </Link>

    </div>
  )
}

export default Home
