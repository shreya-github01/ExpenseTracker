import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";

const MainLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar onMenuClick={() => setSidebarOpen(true)} />
      <div className="flex flex-1 items-start gap-0 md:gap-5 max-w-[1400px] w-full mx-auto px-0 md:px-6">
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="flex-1 min-w-0 p-4 sm:p-6 md:py-6 md:pl-0 w-full animate-fade-in-1">
          {children}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
