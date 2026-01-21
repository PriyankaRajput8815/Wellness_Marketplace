import React, { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { FaShoppingCart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function AIRecommendation() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");

  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [practitioners, setPractitioners] = useState([]);

  const [filteredProducts, setFilteredProducts] = useState([]);
  const [filteredPractitioners, setFilteredPractitioners] = useState([]);
  
  const handleViewProduct = (product) => {
    navigate("/cart", { state: { product } });
  };
  // Fetch  
  useEffect(() => {
    fetch("/db.json")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data.products || []);
        setPractitioners(data["practitioners-list"] || []);
      })
      .catch((err) => console.error(err));
  }, []);

  //filtering
  useEffect(() => {
    const key = search.trim().toLowerCase();

      if (!key) {
      //default suggestions 
      setFilteredProducts(products.slice(0, 3));
      setFilteredPractitioners(practitioners.slice(0, 3));
      return;
    }

    setFilteredProducts(
      products.filter((p) =>
        p.name.toLowerCase().includes(key)
      )
    );

    setFilteredPractitioners(
      practitioners.filter(
        (p) =>
          p.name.toLowerCase().includes(key) ||
          p.specialization.toLowerCase().includes(key)
      )
    );
  }, [search, products, practitioners]);

  return (
  <div className="min-h-screen bg-gray-100 p-6">
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold mb-2">
          🤖 AI Recommender
        </h1>
        <p className="text-sm text-gray-500 mb-4">
          Smart suggestions based on your needs
        </p>

        <input
          type="text"
          placeholder="Search symptom, product or therapy..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="mx-auto block w-full md:w-1/2 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500"
        />
      </div>
       {/* PRODUCT SECTION */}
      {filteredProducts.length > 0 && (
        <div className="pt-8 border-t border-gray-300 mb-12">
          <h2 className="text-xl font-semibold mb-4 text-center">
            Recommended Products
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredProducts.map((p) => (
              <div
                key={p.id}
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
              >
                <img
                  src={p.imageUrl}
                  alt={p.name}
                  className="w-full h-40 object-cover rounded-lg mb-4"
                />

                <h3 className="font-semibold text-lg">{p.name}</h3>
                <p className="text-gray-500 mb-4">₹{p.price}</p>

                <button
                  onClick={() => handleViewProduct(p)}
                  className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition font-semibold"
                >
                  View Product
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* PRACTITIONERS SECTION */}
      {filteredPractitioners.length > 0 && (
        <div className="pt-8 border-t border-gray-300">
          <h2 className="text-xl font-semibold mb-4 text-center">
            Recommended Practitioners
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredPractitioners.map((p) => (
              <div
                key={p.id}
                className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition"
              >
                <div className="w-14 h-14 rounded-full bg-blue-600 text-white flex items-center justify-center text-xl font-bold mb-4 overflow-hidden">
                  {p.image ? (
                    <img
                      src={p.image}
                      alt={p.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    p.name?.charAt(0).toUpperCase()
                  )}
                </div>

                <h3 className="font-semibold text-lg">{p.name}</h3>
                <p className="text-sm text-gray-500">{p.specialization}</p>
                <p className="text-sm text-gray-400">
                  {p.experience} • ₹{p.fee}
                </p>

                <div className="flex items-center gap-1 text-yellow-500 my-2">
                  ⭐ <span className="text-sm text-gray-600">
                    {p.rating} ({p.reviews})
                  </span>
                </div>

                {role === "patient" && (
                  <button
                    onClick={() => navigate(`/patient/practitioner/${p.id}`)}
                    className="mt-3 w-full bg-blue-600 text-white py-2 rounded-lg"
                  >
                    Book Appointment
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* EMPTY STATE */}
      {filteredProducts.length === 0 &&
        filteredPractitioners.length === 0 && (
          <p className="text-center text-gray-400 mt-10">
            No recommendations found
          </p>
        )}
    </div>
  </div>
);

}
