import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Store() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [priceFilter, setPriceFilter] = useState("All");
  const [sortOrder, setSortOrder] = useState("none"); // Sort by price
  const navigate = useNavigate();

  useEffect(() => {
    fetch("/db.json")
      .then((res) => res.json())
      .then((data) => setProducts(data.products || []));
  }, []);

  const renderStars = (rating = 0) => {
    const fullStars = Math.floor(rating);
    return [...Array(5)].map((_, i) => (
      <span
        key={i}
        className={i < fullStars ? "text-yellow-400" : "text-gray-300"}
      >
        ⭐
      </span>
    ));
  };

  const handleViewProduct = (product) => {
    navigate("/cart", { state: { product } });
  };

  // ===== Combined Filtering =====
  let filteredProducts = products
    .filter((p) => {
      if (categoryFilter === "All") return true;
      return p.category === categoryFilter;
    })
    .filter((p) => {
      if (priceFilter === "All") return true;
      if (priceFilter === "<500") return p.price < 500;
      if (priceFilter === "500-1000") return p.price >= 500 && p.price <= 1000;
      if (priceFilter === ">1000") return p.price > 1000;
      return true;
    })
    .filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      (p.category && p.category.toLowerCase().includes(search.toLowerCase()))
    );

  // ===== Sorting =====
  if (sortOrder === "low") {
    filteredProducts = filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "high") {
    filteredProducts = filteredProducts.sort((a, b) => b.price - a.price);
  }

  return (
    <div className="min-h-screen p-4 bg-gray-50">
      <h2 className="text-3xl font-bold text-center mb-6 text-blue-800">
        Wellness Store 🛒
      </h2>

      {/* ===== Filters & Search ===== */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-6 gap-4 max-w-6xl mx-auto">
        {/* Search */}
        <input
          type="text"
          placeholder="Search by name or category..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full md:w-1/3 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {/* Category Filter */}
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="w-full md:w-1/4 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="All">All Categories</option>
          <option value="Therapy Tools">Therapy Tools</option>
          <option value="Massage">Massage</option>
          <option value="Fitness Products">Fitness Products</option>
        </select>

        {/* Price Filter */}
        <select
          value={priceFilter}
          onChange={(e) => setPriceFilter(e.target.value)}
          className="w-full md:w-1/4 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="All">All Prices</option>
          <option value="<500">Below ₹500</option>
          <option value="500-1000">₹500 - ₹1000</option>
          <option value=">1000">Above ₹1000</option>
        </select>

        {/* Sort By Price */}
        <select
          value={sortOrder}
          onChange={(e) => setSortOrder(e.target.value)}
          className="w-full md:w-1/5 p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="none">Sort By Price</option>
          <option value="low">Low → High</option>
          <option value="high">High → Low</option>
        </select>
      </div>

      {/* ===== Product Grid ===== */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {filteredProducts.length === 0 ? (
          <p className="text-gray-500 text-center col-span-full mt-10">
            No products found.
          </p>
        ) : (
          filteredProducts.map((p) => (
            <div
              key={p.id}
              className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-200 hover:shadow-2xl hover:scale-105 transform transition duration-300"
            >
              <img
                src={p.imageUrl}
                alt={p.name}
                className="h-48 w-full object-cover rounded-t-2xl"
              />

              <div className="p-5">
                <h3 className="text-xl font-bold mb-1 text-blue-800">{p.name}</h3>
                <p className="text-blue-700 font-semibold mb-2 text-lg">₹ {p.price}</p>

                <div className="flex items-center mb-2">
                  {renderStars(p.rating)}
                  <span className="ml-2 text-gray-600 text-sm">({p.rating})</span>
                </div>

                <p className="text-gray-700 mb-1">
                  Available Quantity: {p.quantity || 10}
                </p>
                <p className="text-gray-700 mb-3">
                  Store: {p.store || "Wellness Shop"}
                </p>

                <button
                  onClick={() => handleViewProduct(p)}
                  className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition font-semibold"
                >
                  View Product
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
