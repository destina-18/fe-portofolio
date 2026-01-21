'use client';

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const navItemClass =
  "px-4 py-2 rounded-full border border-gray-300 text-sm font-medium transition hover:bg-[#FBF7F0] hover:text-white hover:border-[#FBF7F0]";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-[#FBF7F0] w-full px-6 py-4 relative z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        
        {/* LOGO */}
        <Link href="/" className="text-2xl font-bold text-black">
          Destina
        </Link>

        {/* TOMBOL MENU MOBILE */}
        <button
          className="md:hidden text-black"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        {/* NAVIGASI DESKTOP */}
        <nav className="hidden md:flex gap-4">
          <Link href="/" className={navItemClass}>Home</Link>
          <Link href="/portofolio" className={navItemClass}>Portofolio</Link>
          <Link href="/contact" className={navItemClass}>Contact</Link>
          <Link href="/blog" className={navItemClass}>Blog</Link>
        </nav>
      </div>

      {/* NAVIGASI MOBILE */}
      {isOpen && (
        <nav className="md:hidden absolute top-full left-0 w-full bg-[#FBF7F0] border-t border-gray-200 flex flex-col items-center py-6 gap-4 shadow-lg">
          <Link href="/" onClick={() => setIsOpen(false)} className={navItemClass}>
            Home
          </Link>
          <Link href="/portofolio" onClick={() => setIsOpen(false)} className={navItemClass}>
            Portofolio
          </Link>
          <Link href="/contact" onClick={() => setIsOpen(false)} className={navItemClass}>
            Contact
          </Link>
          <Link href="/blog" onClick={() => setIsOpen(false)} className={navItemClass}>
            Blog
          </Link>
        </nav>
      )}
    </header>
  );
}
