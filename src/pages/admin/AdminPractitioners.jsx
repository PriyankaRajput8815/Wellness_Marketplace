import { useEffect, useState } from "react";

export default function AdminPractitioner() {
  const [practitioners, setPractitioners] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [editId, setEditId] = useState(null);
  const [formData, setFormData] = useState({
    name: "",
    specialization: "",
    experience: "",
    fee: "",
    image: "",
  });

  // Fetch all practitioners
  useEffect(() => {
    fetch("/db.json")
      .then((res) => res.json())
      .then((data) => setPractitioners(data["practitioners-list"] || []))
      .catch(console.error);
  }, []);

  // Delete practitioner
  const handleDelete = (id) => setPractitioners(practitioners.filter((p) => p.id !== id));

  // Add or edit practitioner
  const handleAddOrEdit = () => {
    if (isEdit) {
      setPractitioners(
        practitioners.map((p) => (p.id === editId ? { ...p, ...formData } : p))
      );
    } else {
      const newPractitioner = { id: Date.now().toString(), ...formData };
      setPractitioners([newPractitioner, ...practitioners]);
    }
    closeModal();
  };

  const openEditModal = (p) => {
    setFormData({
      name: p.name,
      specialization: p.specialization,
      experience: p.experience,
      fee: p.fee,
      image: p.image,
    });
    setIsEdit(true);
    setEditId(p.id);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setIsEdit(false);
    setEditId(null);
    setFormData({ name: "", specialization: "", experience: "", fee: "", image: "" });
  };

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-6">
      {/* HEADER + TOTAL COUNT */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h2 className="text-2xl font-bold">Practitioners</h2>
        <div className="flex items-center gap-4">
          <div className="bg-gradient-to-r from-purple-500 to-purple-700 text-white px-6 py-3 rounded-2xl shadow-lg">
            <span className="font-semibold">Total Practitioners: </span>
            <span className="font-bold">{practitioners.length}</span>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
          >
            + Add Practitioner
          </button>
        </div>
      </div>

      {/* TABLE */}
      <div className="overflow-x-auto bg-white shadow rounded">
        <table className="w-full border-collapse text-left">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 w-20">Image</th>
              <th className="p-3">Name</th>
              <th className="p-3">Specialization</th>
              <th className="p-3">Experience</th>
              <th className="p-3">Fee</th>
              <th className="p-3 w-40">Actions</th>
            </tr>
          </thead>
          <tbody>
            {practitioners.length > 0 ? (
              practitioners.map((p) => (
                <tr key={p.id} className="border-t hover:bg-gray-50 transition">
                  <td className="p-3">
                    <img
                      src={p.image || "https://i.pravatar.cc/150?img=12"}
                      alt={p.name}
                      className="h-12 w-12 rounded-full object-cover"
                    />
                  </td>
                  <td className="p-3 font-medium">{p.name}</td>
                  <td className="p-3">{p.specialization}</td>
                  <td className="p-3">{p.experience}</td>
                  <td className="p-3">₹ {p.fee}</td>
                  <td className="p-3 flex gap-2">
                    <button
                      className="px-3 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500"
                      onClick={() => openEditModal(p)}
                    >
                      Edit
                    </button>
                    <button
                      className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                      onClick={() => handleDelete(p.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="text-center p-4 text-gray-500">
                  No practitioners found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center z-50 transition-opacity duration-300">
          <div className="bg-white p-6 rounded-xl shadow-lg w-96 transform transition-all duration-300 scale-95 animate-slideIn">
            <h3 className="text-xl font-bold mb-4">{isEdit ? "Edit Practitioner" : "Add Practitioner"}</h3>
            <div className="space-y-3">
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full border p-2 rounded"
              />
              <input
                type="text"
                placeholder="Specialization"
                value={formData.specialization}
                onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                className="w-full border p-2 rounded"
              />
              <input
                type="text"
                placeholder="Experience"
                value={formData.experience}
                onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                className="w-full border p-2 rounded"
              />
              <input
                type="number"
                placeholder="Fee"
                value={formData.fee}
                onChange={(e) => setFormData({ ...formData, fee: e.target.value })}
                className="w-full border p-2 rounded"
              />
              <input
                type="text"
                placeholder="Image URL"
                value={formData.image}
                onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                className="w-full border p-2 rounded"
              />
            </div>
            <div className="flex justify-end gap-2 mt-4">
              <button
                onClick={closeModal}
                className="px-4 py-2 rounded bg-gray-300 hover:bg-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleAddOrEdit}
                className="px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700"
              >
                {isEdit ? "Save Changes" : "Add"}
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
