import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { FaBoxOpen, FaShoppingCart, FaUserMd, FaQuoteLeft } from "react-icons/fa";

const quotes = [
  "Great admins don’t just manage systems, they empower people.",
  "Behind every smooth platform is a smart admin.",
  "Control today. Improve tomorrow.",
];

export default function AdminDashboard() {
  const navigate = useNavigate();

  const cards = [
    {
      title: "Products",
      path: "/admin/products",
      color: "from-blue-500 to-blue-700",
      icon: <FaBoxOpen />,
    },
    {
      title: "Orders",
      path: "/admin/orders",
      color: "from-green-500 to-green-700",
      icon: <FaShoppingCart />,
    },
    {
      title: "Practitioners",
      path: "/admin/practitioners",
      color: "from-purple-500 to-purple-700",
      icon: <FaUserMd />,
    },
  ];

  return (
    <div className="min-h-screen p-8 bg-gradient-to-br from-gray-100 via-white to-gray-200 space-y-10">
      {/* HEADER */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-br from-blue-900 via-teal-500 to-green-700 text-white p-8 rounded-3xl shadow-xl"
      >
        <h2 className="text-3xl font-bold">Admin Control Panel</h2>
        <p className="text-white/80 mt-1">Manage platform operations efficiently</p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 flex items-center gap-3 italic text-white/90"
        >
          <FaQuoteLeft />
          <span>{quotes[Math.floor(Math.random() * quotes.length)]}</span>
        </motion.div>
      </motion.div>

      {/* STAT CARDS WITHOUT COUNTS */}
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => navigate(card.path)}
            className={`cursor-pointer bg-gradient-to-r ${card.color} text-white p-6 rounded-2xl shadow-lg`}
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold">{card.title}</h3>
              <span className="text-3xl opacity-80">{card.icon}</span>
            </div>
            <p className="text-sm mt-4 opacity-80">Click to manage</p>
          </motion.div>
        ))}
      </div>

      {/* INSIGHTS */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white p-6 rounded-3xl shadow-xl"
      >
        <h3 className="text-lg font-semibold mb-4 border-b pb-2">Quick Insights 🧠</h3>
        <ul className="space-y-3 text-sm">
          <li>🛒 Manage all orders efficiently</li>
          <li>👨‍⚕️ Check registered practitioners</li>
          <li>📦 Manage product inventory</li>
          <li>✅ System status: <span className="text-green-600 font-semibold">Healthy</span></li>
        </ul>
      </motion.div>
    </div>
  );
}
