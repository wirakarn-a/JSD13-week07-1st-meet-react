import { useState } from "react";
import marioImg from "../assets/mario-removebg-preview.png";

export default function NavBar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "Characters", href: "#characters" },
    { name: "About", href: "#about" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-slate-900/90 backdrop-blur-md border-b border-slate-800 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          
          {/* Logo Brand */}
          <div className="flex items-center gap-3">
            <img
              className="h-10 md:h-12 w-auto object-contain hover:scale-105 transition-transform"
              src={marioImg}
              alt="Mario Logo"
            />
            <span className="font-bold text-lg md:text-xl tracking-wider text-red-500">
              SUPER MARIO
            </span>
          </div>

          {/* Desktop & Tablet Links (hidden on Phone) */}
          <nav className="hidden md:flex items-center space-x-6 lg:space-x-8 font-medium">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-300 hover:text-red-400 transition-colors text-sm lg:text-base"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop Right CTA Button (hidden on Phone & Tablet) */}
          <div className="hidden lg:flex items-center space-x-4">
            <button className="bg-red-600 hover:bg-red-500 text-white font-semibold px-4 py-2 rounded-full text-sm shadow-lg shadow-red-600/30 transition-all hover:scale-105">
              Play Now
            </button>
          </div>

          {/* Mobile Hamburger Button (visible on Phone, hidden on Tablet/Desktop) */}
          <div className="flex md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              type="button"
              className="text-slate-300 hover:text-white focus:outline-none p-2 rounded-md"
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-4 space-y-2">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="block text-slate-300 hover:text-red-400 py-2 text-base font-medium"
              onClick={() => setIsMenuOpen(false)}
            >
              {link.name}
            </a>
          ))}
          <button className="w-full mt-2 bg-red-600 hover:bg-red-500 text-white font-semibold py-2 rounded-lg text-center text-sm shadow-md">
            Play Now
          </button>
        </div>
      )}
    </header>
  );
}
