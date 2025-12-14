import React from "react";
import { Link } from "react-router-dom";

export default function Sidebar({ items = [] }) {
  return (
    <aside className="w-64 bg-white rounded-lg shadow p-4">
      <ul className="space-y-2">
        {items.map((it) => (
          <li key={it.path}>
            <Link to={it.path} className="block p-2 rounded hover:bg-gray-100">{it.title}</Link>
          </li>
        ))}
      </ul>
    </aside>
  );
}
