import { Menu, ShoppingCart, X } from "lucide-react";
import { useState } from "react";

export default function Navbar({ cartCount, setActiveSection }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const navLinks = ["Products", "Features", "Pricing", "Testimonials", "FAQ"];

  return (
    <nav className="sticky top-0 z-50 border-b border-gray-100 bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
        <a
          href="#home"
          className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-fuchsia-600"
        >
          DigiTools
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="text-sm font-semibold text-gray-700 transition hover:text-purple-600"
            >
              {link}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-4 md:flex">
          <button
            onClick={() => setActiveSection("cart")}
            className="relative text-gray-700 transition hover:text-purple-600"
            aria-label="Open cart"
          >
            <ShoppingCart size={18} />
            <span className="absolute -right-3 -top-3 flex h-5 min-w-5 items-center justify-center rounded-full bg-purple-600 px-1 text-[10px] font-bold text-white">
              {cartCount}
            </span>
          </button>
          <button className="text-sm font-semibold text-gray-700">Login</button>
          <button className="rounded-full bg-gradient-to-r from-purple-600 to-fuchsia-600 px-5 py-2.5 text-sm font-bold text-white transition hover:scale-105">
            Get Started
          </button>
        </div>

        <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden" aria-label="Toggle menu">
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-gray-100 px-5 py-4 md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a key={link} href={`#${link.toLowerCase()}`} className="text-sm font-semibold text-gray-700">
                {link}
              </a>
            ))}
            <button
              onClick={() => {
                setActiveSection("cart");
                setMenuOpen(false);
              }}
              className="flex w-fit items-center gap-2 rounded-full bg-gray-900 px-4 py-2 text-sm font-semibold text-white"
            >
              <ShoppingCart size={16} /> Cart ({cartCount})
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
