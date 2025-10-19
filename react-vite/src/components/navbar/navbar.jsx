import React from 'react';

const Navbar = () => {
  return (
    <div className="bg-white shadow px-6 py-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold">Dashboard</h1>
<nav className="flex space-x-4 bg-white-900 p-4">
  <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded transition text-white">
    Login
  </button>
  <button className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded transition text-white">
    Signup
  </button>
</nav>
    </div>
  );
};

export default Navbar;
