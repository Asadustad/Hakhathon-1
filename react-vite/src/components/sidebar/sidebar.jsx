import React from 'react';

const Sidebar = () => {
  return (
    <div className="h-screen w-64 bg-gray-800 text-white flex flex-col p-6">
      <h2 className="text-2xl font-bold mb-10">Dashboard</h2>
            <nav className="flex flex-col space-y-4">

              <button className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded transition ">
          Save Pictched
        </button>
        <button className="bg-yellow-600 hover:bg-yellow-700 px-4 py-2 rounded transition text-black">
          Other
        </button>
      </nav>
    </div>
  );
};

export default Sidebar;
