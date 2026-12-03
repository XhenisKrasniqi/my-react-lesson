
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="bg-gray-900 text-white p-5 flex justify-between">

      <h1 className="text-2xl font-bold">
        My Store
      </h1>

      <div className="flex gap-6">
        <Link to="/">Home</Link>
        <Link to="/product">Product</Link>
      </div>

    </nav>
  )
}

export default Navbar
