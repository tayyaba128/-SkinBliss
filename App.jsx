import { useState } from 'react'

function App() {
  const [showForm, setShowForm] = useState(false)
  const [productName, setProductName] = useState('')
  const [products, setProducts] = useState([])
  const [editingIndex, setEditingIndex] = useState(null)

  function resetForm() {
    setProductName('')
    setEditingIndex(null)
    setShowForm(false)
  }

  function saveProduct(e) {
    e.preventDefault()
    const name = productName.trim()
    if (!name) return

    if (editingIndex === null) {
      setProducts((prev) => [...prev, name])
    } else {
      setProducts((prev) =>
        prev.map((product, i) => i === editingIndex ? name : product)
      )
    }

    resetForm()
  }

  function editProduct(index) {
    setProductName(products[index])
    setEditingIndex(index)
    setShowForm(true)
  }

  function deleteProduct(index) {
    setProducts((prev) => prev.filter((_, i) => i !== index))
    resetForm()
  }

  return (
    <div>
      <h1>Welcome to SkinBliss</h1>
      <p>Your personal skincare product manager.</p>

      <button onClick={() => showForm ? resetForm() : setShowForm(true)}>
        {showForm ? 'Close Form' : 'Add Product'}
      </button>

      {showForm && (
        <form onSubmit={saveProduct}>
          <p>
            <label>
              Product Name{' '}
              <input
                type="text"
                placeholder="Enter product name"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                required
              />
            </label>
          </p>
          <button type="submit">
            {editingIndex === null ? 'Save Product' : 'Update Product'}
          </button>
        </form>
      )}

      <ul>
        {products.map((product, index) => (
          <li key={index}>
            {product}{' '}
            <button type="button" onClick={() => editProduct(index)}>
              Edit
            </button>{' '}
            <button type="button" onClick={() => deleteProduct(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
