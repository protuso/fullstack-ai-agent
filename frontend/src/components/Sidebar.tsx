import React from 'react';
import { Link } from 'react-router-dom';

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 bg-gray-900 text-white p-6">
      <h2 className="text-xl font-bold mb-8">AI Agent</h2>
      <nav className="space-y-4">
        <Link
          to="/"
          className="block px-4 py-2 rounded hover:bg-gray-800 transition"
        >
          Dashboard
        </Link>
        <Link
          to="/agents"
          className="block px-4 py-2 rounded hover:bg-gray-800 transition"
        >
          Agents
        </Link>
        <Link
          to="/tasks"
          className="block px-4 py-2 rounded hover:bg-gray-800 transition"
        >
          Tasks
        </Link>
      </nav>
    </aside>
  );
};

export default Sidebar;
