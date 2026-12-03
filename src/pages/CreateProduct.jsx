
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

function CreateProduct({ products, setProducts }) {

  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: '',
    type: '',
    image: '',
    description: '',
    price: ''
  })

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

function handleSubmit(e) {
  e.preventDefault()

  const newProduct = {
    ...form,
    id: Date.now()
  }

  setProducts([...products, newProduct])

  navigate('/product')
}

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 shadow rounded-lg">

      <h1 className="text-3xl font-bold mb-6">
        Create Product
      </h1>

      <form onSubmit={handleSubmit} className="flex flex-col gap-4">

        <input
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
          className="border p-3 rounded"
          required
        />

        <input
          name="type"
          placeholder="Product Type"
          value={form.type}
          onChange={handleChange}
          className="border p-3 rounded"
          required
        />

        <input
          name="image"
          placeholder="Image URL"
          value={form.image}
          onChange={handleChange}
          className="border p-3 rounded"
          required
        />

        <textarea
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
          className="border p-3 rounded"
          required
        />

        <input
          name="price"
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
          className="border p-3 rounded"
          required
        />

        <button
          type="submit"
          className="bg-blue-600 text-white p-3 rounded"
        >
          Add Product
        </button>

      </form>

    </div>
  )
}

export default CreateProduct
