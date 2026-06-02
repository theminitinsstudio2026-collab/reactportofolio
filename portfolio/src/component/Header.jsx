import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FaHome, FaUserAlt, FaPhoneAlt, FaLaptopCode } from "react-icons/fa";
import { MdDesignServices } from "react-icons/md";
import { BsMoon, BsSun } from "react-icons/bs";

function Header() {
  const [theme, setTheme] = useState("light");

  // Apply theme to <html> tag
  useEffect(() => {
    if (theme === "dark") {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <header className="w-full bg-gradient-to-r from-black via-gray-900 to-black text-white px-10 py-5 flex justify-between items-center shadow-2xl sticky top-0 z-50 border-b border-cyan-500 dark:bg-gradient-to-r dark:from-gray-100 dark:via-gray-200 dark:to-gray-100 dark:text-black">
      {/* Logo */}
      <div className="flex items-center gap-3 cursor-pointer group">
        <div className="w-12 h-12 rounded-full bg-cyan-400 flex items-center justify-center text-black text-2xl font-bold shadow-lg shadow-cyan-500/50 group-hover:rotate-12 duration-300">
          R
        </div>
        <h1 className="text-4xl font-extrabold tracking-wide text-cyan-400 group-hover:text-white duration-300 dark:group-hover:text-black">
          Robin
        </h1>
      </div>

      {/* Navbar */}
      <nav>
        <ul className="flex gap-8 text-lg font-semibold items-center">
          <li>
            <Link
              to="/"
              className="flex items-center gap-2 relative hover:text-cyan-400 duration-300 group"
            >
              <FaHome className="group-hover:scale-125 duration-300" />
              Home
              <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </li>
          <li>
            <Link
              to="/about"
              className="flex items-center gap-2 relative hover:text-cyan-400 duration-300 group"
            >
              <FaUserAlt className="group-hover:scale-125 duration-300" />
              About
              <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </li>
          <li>
            <Link
              to="/contact"
              className="flex items-center gap-2 relative hover:text-cyan-400 duration-300 group"
            >
              <FaPhoneAlt className="group-hover:scale-125 duration-300" />
              Contact
              <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </li>
          <li>
            <Link
              to="/experience"
              className="flex items-center gap-2 relative hover:text-cyan-400 duration-300 group"
            >
              <FaLaptopCode className="group-hover:scale-125 duration-300" />
              Experience
              <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </li>
          <li>
            <Link
              to="/services"
              className="flex items-center gap-2 relative hover:text-cyan-400 duration-300 group"
            >
              <MdDesignServices className="group-hover:scale-125 duration-300" />
              Services
              <span className="absolute left-0 -bottom-2 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
            </Link>
          </li>

          {/* Theme Toggle */}
          <li>
            <button
              onClick={toggleTheme}
              className="p-2 rounded-full bg-cyan-400 text-black hover:bg-cyan-500 duration-300"
            >
              {theme === "light" ? <BsMoon /> : <BsSun />}
            </button>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
