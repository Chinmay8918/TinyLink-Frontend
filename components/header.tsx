"use client";

import React from "react";
import { usePathname } from "next/navigation";

const Header = () => {
  const pathname = usePathname();

  const isHome = pathname === "/dashboard";
  const isPortfolio = pathname === "/portfolio";

  return (
    <header className="w-full bg-white shadow-md py-4 sticky top-0 z-50">
      <div className="max-w-4xl mx-auto flex justify-center">
        <div className="flex items-center gap-6">
          <button
            onClick={() => (window.location.href = "/dashboard")}
            className={`px-6 py-2 rounded-lg font-medium transition 
              ${isHome 
                ? "bg-blue-600 text-white" 
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }
            `}
          >
            Home
          </button>
          <button
            onClick={() => (window.location.href = "/portfolio")}
            className={`px-6 py-2 rounded-lg font-medium transition
              ${isPortfolio
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }
            `}
          >
            Portfolio
          </button>

        </div>
      </div>
    </header>
  );
};

export default Header;
