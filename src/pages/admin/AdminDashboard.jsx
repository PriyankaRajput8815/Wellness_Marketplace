import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();

  const cards = [
    {
      title: "Products",
      count: 19,
      path: "/admin/products",
      color: "bg-blue-500",
    },
    {
      title: "Orders",
      count: 42,
      path: "/admin/orders",
      color: "bg-green-500",
    },
    {
      title: "Practitioners",
      count: 8,
      path: "/admin/practitioners",
      color: "bg-purple-500",
    },
  ];

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6">Admin Dashboard</h2>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {cards.map((card, i) => (
          <div
            key={i}
            onClick={() => navigate(card.path)}
            className={`${card.color} text-white p-6 rounded-xl shadow-lg cursor-pointer hover:scale-105 transition`}
          >
            <h3 className="text-xl font-semibold">{card.title}</h3>
            <p className="text-4xl font-bold mt-3">{card.count}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
