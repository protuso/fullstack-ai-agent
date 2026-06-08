import React from 'react';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-white shadow-md px-8 py-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800">
          Fullstack AI Agent
        </h1>
        <div className="flex items-center gap-4">
          <span className="text-gray-600">User</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
