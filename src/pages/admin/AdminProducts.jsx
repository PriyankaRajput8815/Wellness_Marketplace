import { useEffect, useState } from "react";

export default function AdminProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    fetch("/db.json")
      .then((res) => res.json())
      .then((data) => setProducts(data.products || []));
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">All Products</h2>

      <div className="overflow-x-auto">
        <table className="w-full border rounded-lg overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left">Image</th>
              <th className="p-3 text-left">Name</th>
              <th className="p-3 text-left">Price</th>
              <th className="p-3 text-left">Rating</th>
              <th className="p-3 text-left">Status</th>
            </tr>
          </thead>

          <tbody>
            {products.map((p) => (
              <tr key={p.id} className="border-t">
                <td className="p-3">
                  <img
                    src={p.imageUrl}
                    alt={p.name}
                    className="h-12 w-12 rounded object-cover"
                  />
                </td>

                <td className="p-3 font-medium">{p.name}</td>

                <td className="p-3">₹ {p.price}</td>

                <td className="p-3 text-yellow-500">
                  {"⭐".repeat(Math.round(p.rating))}
                  <span className="text-gray-500 ml-1">
                    ({p.rating})
                  </span>
                </td>

                <td className="p-3">
                  <span className="px-3 py-1 text-sm rounded-full bg-green-100 text-green-600">
                    Active
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {products.length === 0 && (
          <p className="text-center text-gray-500 mt-6">
            No products found
          </p>
        )}
      </div>
    </div>
  );
}
