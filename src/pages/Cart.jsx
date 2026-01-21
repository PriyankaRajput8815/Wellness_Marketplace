import React, { useState, useEffect } from "react";
import { useCart } from "../context/CartContext";
import { useLocation, useNavigate } from "react-router-dom";
import Confetti from "react-confetti";

export default function Cart() {
  const { addToCart } = useCart();
  const location = useLocation();
  const navigate = useNavigate();

  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [success, setSuccess] = useState(false);
  const [confetti, setConfetti] = useState(false);

  useEffect(() => {
    if (location.state?.product) {
      setSelectedProduct(location.state.product);
      setQuantity(1);
    }
  }, [location.state]);

  const handleBuy = (product) => {
    addToCart({ ...product, quantity });
    setSuccess(true);
    setConfetti(true);
    setTimeout(() => setConfetti(false), 3000);
  };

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

  //   Success Screen 
  if (success && selectedProduct) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        {confetti && <Confetti numberOfPieces={200} />}
        <div className="bg-white p-8 rounded-2xl w-[90%] max-w-sm text-center shadow-2xl animate-success-popup border-t-4 border-gray-600">
          <div className="w-28 h-28 mx-auto mb-4 flex items-center justify-center rounded-full bg-green-100 animate-bounce">
            <span className="text-7xl text-green-600">✓</span>
          </div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Order Placed Successfully!
          </h2>
          <p className="text-gray-600 mb-2 font-medium">{selectedProduct.name}</p>
          <p className="text-gray-500 mb-6">Quantity: {quantity} 🎉</p>

          <button
            onClick={() => {
              setSuccess(false);
              navigate("/store");
            }}
            className="w-full bg-green-600 text-white py-2 rounded-xl mb-3 hover:bg-blue-700 transition font-semibold"
          >
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  // Product Card  
  return (
    <div className="min-h-screen p-4 bg-gray-100">
      <h2 className="text-3xl font-bold text-center mb-6 text-blue-800">
        Cart 🛒
      </h2>

      {selectedProduct ? (
        <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition transform hover:scale-105 max-w-md mx-auto overflow-hidden border border-gray-200">
          <div className="relative">
            <img
              src={selectedProduct.imageUrl}
              alt={selectedProduct.name}
              className="w-full h-64 object-cover"
            />
           
            {selectedProduct.category && (
              <span className="absolute top-3 left-3 bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded-full shadow-sm">
                {selectedProduct.category}
              </span>
            )}
          </div>

          <div className="p-5">
            <h3 className="text-xl font-bold mb-1 text-blue-800">
              {selectedProduct.name}
            </h3>
            <p className="text-blue-700 font-semibold mb-2 text-lg">
              ₹ {selectedProduct.price}
            </p>

            <div className="flex items-center mb-3">
              {renderStars(selectedProduct.rating)}
              <span className="ml-2 text-gray-600 text-sm">
                ({selectedProduct.rating})
              </span>
            </div>

            <p className="text-gray-700 mb-1">
              Available Quantity: {selectedProduct.quantity || 10}
            </p>
            <p className="text-gray-700 mb-3">
              Store: {selectedProduct.store || "Wellness Shop"}
            </p>

            {/* Quantity Selector */}
            <div className="flex items-center mb-4 w-fit border border-gray-300 rounded-lg overflow-hidden">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="bg-blue-200 text-blue-800 px-3 py-1 rounded-l hover:bg-blue-300 transition"
              >
                -
              </button>
              <span className="px-4 py-1 border-l border-r border-gray-300">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="bg-blue-200 text-blue-800 px-3 py-1 rounded-r hover:bg-blue-300 transition"
              >
                +
              </button>
            </div>

            <button
              onClick={() => handleBuy(selectedProduct)}
              className="w-full bg-blue-600 text-white py-2 rounded-xl hover:bg-blue-700 transition font-semibold"
            >
              Buy Now
            </button>
          </div>
        </div>
      ) : (
        <p className="text-center text-gray-500 mt-20">
          No product selected. Go to{" "}
          <span
            className="text-blue-600 cursor-pointer hover:underline"
            onClick={() => navigate("/store")}
          >
            Store
          </span>{" "}
          to buy products.
        </p>
      )}
    </div>
  );
}
