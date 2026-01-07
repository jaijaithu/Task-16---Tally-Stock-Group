import { useState } from "react";
import Navbar from "./Navbar";
import Toolbar from "./Toolbar";

export default function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <Navbar toggleSidebar={toggleSidebar} />

      <div className="flex">
        <main className="flex-1 p-6">
          <div className="flex justify-center">
            <div className="bg-white rounded-lg border border-gray-200 shadow-sm px-6 py-4 max-w-6xl w-full  text-center">
              <span className="text-blue-800 text-2xl font-medium">Dashboard</span>
            </div>
          </div>
        </main>
        
        <Toolbar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
      </div>
    </div>
  );
}