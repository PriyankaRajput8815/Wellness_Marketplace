import { useEffect, useState } from "react";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);
  const [modalOpen, setModalOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState({ id: null, name: "", price: "", imageUrl: "" });

  // Fetch products from db.json
  useEffect(() => {
    fetch("/db.json")
      .then((res) => res.json())
      .then((data) => setProducts(data.products || []))
      .catch(console.error);
  }, []);

  // Handle form submit for add/edit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!currentProduct.name || !currentProduct.price || !currentProduct.imageUrl) return;

    let updated = [...products];
    if (currentProduct.id) {
      // Edit existing
      updated = updated.map((p) => (p.id === currentProduct.id ? currentProduct : p));
    } else {
      // Add new
      const newProd = { ...currentProduct, id: Date.now().toString() };
      updated.push(newProd);
    }

    setProducts(updated);
    setModalOpen(false);
    setCurrentProduct({ id: null, name: "", price: "", imageUrl: "" });
  };

  // Delete product
  const handleDelete = (id) => setProducts(products.filter((p) => p.id !== id));

  // Open modal for edit
  const handleEdit = (p) => {
    setCurrentProduct(p);
    setModalOpen(true);
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {/* HEADER + Total Products */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h2 className="text-2xl font-bold">Manage Products</h2>
        <div className="flex items-center gap-4">
          <div className="bg-gradient-to-r from-blue-500 to-blue-700 text-white px-6 py-3 rounded-2xl shadow-lg">
            <span className="font-semibold">Total Products: </span>
            <span className="font-bold">{products.length}</span>
          </div>
          <button
            onClick={() => setModalOpen(true)}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            + Add Product
          </button>
        </div>
      </div>

      {/* PRODUCTS TABLE */}
      <div className="overflow-x-auto bg-white shadow rounded">
        <table className="w-full text-left border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3">Image</th>
              <th className="p-3">Name</th>
              <th className="p-3">Price</th>
              <th className="p-3 text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? (
              products.map((p) => (
                <tr key={p.id} className="border-t hover:bg-gray-50 transition">
                  <td className="p-2">
                    <img src={p.imageUrl} alt={p.name} className="h-12 w-12 rounded object-cover" />
                  </td>
                  <td className="p-2 font-medium">{p.name}</td>
                  <td className="p-2">₹ {p.price}</td>
                  <td className="p-2 flex gap-2 justify-center">
                    <button
                      onClick={() => handleEdit(p)}
                      className="px-2 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(p.id)}
                      className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="text-center p-4 text-gray-500">
                  No products found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal for Add/Edit */}
      {modalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md shadow-lg">
            <h3 className="text-xl font-semibold mb-4">{currentProduct.id ? "Edit Product" : "Add Product"}</h3>
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <input
                type="text"
                placeholder="Name"
                value={currentProduct.name}
                onChange={(e) => setCurrentProduct({ ...currentProduct, name: e.target.value })}
                className="border p-2 rounded"
              />
              <input
                type="number"
                placeholder="Price"
                value={currentProduct.price}
                onChange={(e) => setCurrentProduct({ ...currentProduct, price: e.target.value })}
                className="border p-2 rounded"
              />
              <input
                type="text"
                placeholder="Image URL"
                value={currentProduct.imageUrl}
                onChange={(e) => setCurrentProduct({ ...currentProduct, imageUrl: e.target.value })}
                className="border p-2 rounded"
              />
              <div className="flex justify-end gap-2 mt-2">
                <button
                  type="button"
                  onClick={() => {
                    setModalOpen(false);
                    setCurrentProduct({ id: null, name: "", price: "", imageUrl: "" });
                  }}
                  className="px-4 py-2 bg-gray-300 rounded hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                  {currentProduct.id ? "Update" : "Add"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

