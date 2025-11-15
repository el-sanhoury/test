"use client";

import { useState } from "react";
import {
  FaHeadphonesAlt,
  FaHome,
  FaUsers,
  FaBook,
  FaChartLine,
  FaCog,
  FaSignOutAlt,
  FaPlus,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="w-full bg-gradient-to-r from-[#313b4b] to-[#313b4b] text-white shadow-lg">
      <div className="max-w-8xl mx-auto flex items-center justify-between px-8 py-3">

        {/* Left Section - Logo */}
        <div className="flex items-center gap-3">
          <FaHeadphonesAlt className="text-purple-400 text-2xl" />
          <span className="text-lg font-semibold">Ticketing System</span>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl focus:outline-none"
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>

        {/* Desktop Menu */}
        <ul className="hidden md:flex items-center gap-6">
           <li>
            <Link href="#" className="flex items-center gap-2 hover:text-purple-300 transition">
              <FaUsers /> Dashboard
            </Link>
          </li>
          <li>
            <Link href="#" className="flex items-center gap-2 hover:text-purple-300 transition">
              <FaUsers /> Users
            </Link>
          </li>
          <li>
            <Link href="#" className="flex items-center gap-2 hover:text-purple-300 transition">
              <FaBook /> Knowledge Base
            </Link>
          </li>
          <li>
            <Link href="#" className="flex items-center gap-2 hover:text-purple-300 transition">
              <FaChartLine /> Reports
            </Link>
          </li>
          <li>
            <Link href="#" className="flex items-center gap-2 hover:text-purple-300 transition">
              <FaCog /> Settings
            </Link>
          </li>
        </ul>

        {/* Desktop Right Buttons */}
        <div className="hidden md:flex items-center gap-4">
          <button className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md font-medium transition">
            <FaPlus /> New Ticket
          </button>

          <button className="flex items-center gap-2 text-gray-300 hover:text-white transition">
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {open && (
        <div className="md:hidden bg-gray-900 px-6 py-4 space-y-4">

          {/* Links */}
          <Link href="#" className="flex items-center gap-3 hover:text-purple-300">
            <FaHome /> Dashboard
          </Link>

          <Link href="#" className="flex items-center gap-3 hover:text-purple-300">
            <FaUsers /> Users
          </Link>

          <Link href="#" className="flex items-center gap-3 hover:text-purple-300">
            <FaBook /> Knowledge Base
          </Link>

          <Link href="#" className="flex items-center gap-3 hover:text-purple-300">
            <FaChartLine /> Reports
          </Link>

          <Link href="#" className="flex items-center gap-3 hover:text-purple-300">
            <FaCog /> Settings
          </Link>

          {/* Buttons */}
          <button className="w-full flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded-md font-medium transition mt-4">
            <FaPlus /> New Ticket
          </button>

          <button className="w-full flex items-center justify-center gap-2 text-gray-300 hover:text-white transition">
            <FaSignOutAlt /> Logout
          </button>
        </div>
      )}
    </nav>
  );
}
