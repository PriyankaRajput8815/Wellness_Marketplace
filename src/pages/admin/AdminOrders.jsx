import { useEffect, useState } from "react";

export default function AdminOrders() {
  const [orders, setOrders] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [status, setStatus] = useState("");

  useEffect(() => {
    fetch("/db.json")
      .then((res) => res.json())
      .then((data) => setOrders(data.orders || []));
  }, []);

  const handleDelete = (id) => {
    setOrders(orders.filter((o) => o.id !== id));
  };

  const openEditModal = (order) => {
    setEditId(order.id);
    setStatus(order.status);
    setShowModal(true);
  };

  const saveStatus = () => {
    setOrders(
      orders.map((o) => (o.id === editId ? { ...o, status } : o))
    );
    closeModal();
  };

  const closeModal = () => {
    setShowModal(false);
    setEditId(null);
    setStatus("");
  };

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Orders</h2>

      <div className="overflow-x-auto">
        <table className="w-full border rounded-lg shadow-sm overflow-hidden table-auto">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 w-20 text-left">Image</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Price</th>
              <th className="p-3 text-left">Date</th>
              <th className="p-3 text-left">Status</th>
              <th className="p-3 w-36 text-left">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id} className="border-t hover:bg-gray-50">
                <td className="p-3">
                  <img
                    src={o.image}
                    alt={o.name}
                    className="h-12 w-12 rounded object-cover"
                  />
                </td>
                <td className="p-3 font-medium">{o.name}</td>
                <td className="p-3">₹ {o.price}</td>
                <td className="p-3">{o.date}</td>
                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm ${
                      o.status === "Delivered"
                        ? "bg-green-100 text-green-700"
                        : o.status === "In Transit"
                        ? "bg-yellow-100 text-yellow-700"
                        : "bg-gray-100 text-gray-700"
                    }`}
                  >
                    {o.status}
                  </span>
                </td>
                <td className="p-3 flex gap-2">
                  <button
                    className="px-3 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"
                    onClick={() => openEditModal(o)}
                  >
                    Edit
                  </button>
                  <button
                    className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                    onClick={() => handleDelete(o.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Edit Status Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 transition-opacity duration-300">
          <div className="bg-white p-6 rounded-xl shadow-lg w-80 transform transition-all duration-300 scale-95 animate-slideIn">
            <h3 className="text-xl font-bold mb-4">Update Order Status</h3>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full border p-2 rounded"
            >
              <option>Pending</option>
              <option>In Transit</option>
              <option>Delivered</option>
            </select>
            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={closeModal}
                className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={saveStatus}
                className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Tailwind Animation */}
      <style>
        {`
          @keyframes slideIn {
            0% { transform: scale(0.95) translateY(-20px); opacity: 0; }
            100% { transform: scale(1) translateY(0); opacity: 1; }
          }
          .animate-slideIn { animation: slideIn 0.25s ease-out forwards; }
        `}
      </style>
    </div>
  );
}
