import React, { useState } from "react";
import { FaStar } from "react-icons/fa";

export default function ProductMod({ product, onClose, onAdd }) {
  const [success, setSuccess] = useState(false);

  if (!product) return null;

  const renderStars = (rating = 0) => {
    const fullStars = Math.floor(rating);
    return [...Array(5)].map((_, i) => (
      <FaStar
        key={i}
        className={i < fullStars ? "text-yellow-400" : "text-gray-300"}
      />
    ));
  };

  const handleOrder = () => {
    onAdd(product); // update cart
    setSuccess(true); // show success animation
  };

  // Success Screen  
  if (success) {
    return (
      <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
        <div className="bg-white p-8 rounded-2xl w-[90%] max-w-sm text-center shadow-2xl
                        transform scale-90 opacity-0 animate-success-show">
          <div className="text-green-500 text-6xl mb-4 animate-pulse">✔️</div>
          <h2 className="text-2xl font-bold text-gray-800 mb-2">
            Order Placed Successfully!
          </h2>
          <p className="text-gray-600 mb-4 font-medium">{product.name}</p>
          <p className="text-gray-500 mb-6">
            Your order has been added to the cart. Thank you for shopping! 🎉
          </p>

          <button
            onClick={onClose}
            className="w-full bg-blue-600 text-white py-2 rounded-xl mb-3 hover:bg-blue-700 transition">Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  //  Product Card
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-xl w-[90%] max-w-md relative
                      transform transition duration-300 scale-100 opacity-100">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-500 font-bold"
        >
          ✕
        </button>

        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-64 object-cover rounded mb-4"
        />

        <h2 className="text-xl font-bold mb-1">{product.name}</h2>
        <p className="text-blue-600 font-semibold mb-2">₹ {product.price}</p>

        <div className="flex mb-2">{renderStars(product.rating)}</div>

        <p className="text-gray-600 mb-2">Available Quantity: {product.quantity || 10}</p>
        <p className="text-gray-600 mb-4">Store: {product.store || "Wellness Shop"}</p>

        <button
          onClick={handleOrder}
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"> Add to Cart & Place Order
        </button>
      </div>
    </div>
  );
}
