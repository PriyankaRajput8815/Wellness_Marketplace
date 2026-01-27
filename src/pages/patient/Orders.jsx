import React, { useState, useEffect } from "react";
import { useCart } from "../../context/CartContext";
import Confetti from "react-confetti";

export default function Orders() {
  const { cart, removeFromCart } = useCart();
  const [orders, setOrders] = useState([]);
  const [removedId, setRemovedId] = useState(null);
  const [confetti, setConfetti] = useState(false);

  useEffect(() => {
    setOrders(cart);
  }, [cart]);

   
  const handleRemove = (id) => {
    setRemovedId(id);
    setConfetti(true);

    setTimeout(() => {
      removeFromCart(id);
      setRemovedId(null);
      setConfetti(false);
    }, 400);
  };

  return (
    <div className="min-h-screen p-4 bg-blue-50">
      {confetti && <Confetti numberOfPieces={100} recycle={false} />}

      <h2 className="text-3xl font-bold text-center mb-6 text-blue-800">My Orders</h2>

      {orders.length === 0 ? (
        <p className="text-center text-gray-500 mt-20">
          No orders yet. Go to{" "}
          <span
            className="text-blue-600 cursor-pointer"
            onClick={() => window.location.href = "/store"}>
            Store
          </span>{" "}
          to place orders.
        </p>
      ) : (
        <>
          <div className="grid sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className={`bg-gradient-to-br from-blue-50 via-blue-100 to-blue-200
                            rounded-2xl shadow-lg overflow-hidden border border-blue-300
                            p-5 flex flex-col items-center
                            transition-transform duration-300
                            ${removedId === order.id ? "opacity-0 scale-90" : "opacity-100 scale-100"}`}>
                <img
                  src={order.imageUrl}
                  alt={order.name}
                  className="w-full h-48 object-cover rounded-2xl mb-4"
                />
                <h3 className="text-xl font-bold text-blue-800 mb-1">{order.name}</h3>
                <p className="text-blue-700 font-semibold mb-2">₹ {order.price}</p>
                <p className="text-gray-700 mb-3">Quantity: {order.quantity}</p>

                <button
                  onClick={() => handleRemove(order.id)}
                  className="w-full bg-red-500 text-white py-2 rounded-xl hover:bg-red-600 transition font-semibold">
                  ❌ Cancel Order
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}



