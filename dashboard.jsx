import React from "react";

function App() {
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-gray-800 text-white flex flex-col">
        <div className="text-2xl font-bold p-6 border-b border-gray-700">
          Admin Panel
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <a href="#" className="block p-2 rounded hover:bg-gray-700">Dashboard</a>
          <a href="#" className="block p-2 rounded hover:bg-gray-700">Users</a>
          <a href="#" className="block p-2 rounded hover:bg-gray-700">Orders</a>
          <a href="#" className="block p-2 rounded hover:bg-gray-700">Settings</a>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Navbar */}
        <div className="flex justify-between items-center bg-white p-4 shadow">
          <h1 className="text-xl font-bold">Dashboard</h1>
          <div className="flex items-center space-x-4">
            <div className="bg-gray-200 rounded-full w-8 h-8 flex items-center justify-center text-gray-700">A</div>
          </div>
        </div>

        {/* Dashboard Stats */}
        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white p-4 rounded shadow">
            <p className="text-gray-500 text-sm">Users</p>
            <p className="font-bold text-lg">1,245</p>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <p className="text-gray-500 text-sm">Orders</p>
            <p className="font-bold text-lg">568</p>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <p className="text-gray-500 text-sm">Revenue</p>
            <p className="font-bold text-lg">$12,450</p>
          </div>
          <div className="bg-white p-4 rounded shadow">
            <p className="text-gray-500 text-sm">Alerts</p>
            <p className="font-bold text-lg">5</p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 text-center text-gray-500 text-sm">
          &copy; 2026 Admin Dashboard. All rights reserved.
        </div>
      </div>
    </div>
  );
}

export default App;
