import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "Home", active: true },
  { label: "Institutes" },
  { label: "Companies" },
  { label: "Products & Services" },
  { label: "Reviews" },
  { label: "Community" },
  { label: "For Recruiters" },
  { label: "Pricing" },
  { label: "About Us" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header
      data-testid="header"
      className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-16">
        {/* Logo */}
        <div className="flex items-center gap-2 shrink-0" data-testid="header-logo">
          <div className="w-9 h-9 bg-[#F05A28] rounded-lg flex items-center justify-center">
            <span className="text-white font-black text-lg">R</span>
          </div>
          <span className="text-xl font-bold text-gray-900 tracking-tight">Rewyoo</span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden xl:flex items-center gap-1" data-testid="header-nav">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href="#"
              className={`px-3 py-2 text-sm font-medium rounded-lg transition-colors ${
                link.active
                  ? "text-[#F05A28]"
                  : "text-gray-600 hover:text-gray-900 hover:bg-gray-50"
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden xl:flex items-center gap-3 shrink-0">
          <button
            data-testid="header-login-btn"
            className="px-5 py-2 text-sm font-semibold text-gray-700 border border-gray-200 rounded-full hover:bg-gray-50 transition-colors"
          >
            Log In
          </button>
          <button
            data-testid="header-get-started-btn"
            className="px-5 py-2 text-sm font-semibold text-white bg-[#F05A28] rounded-full hover:bg-[#D94B1F] transition-colors"
          >
            Get Started
          </button>
        </div>

        {/* Mobile toggle */}
        <button
          className="xl:hidden p-2 text-gray-600"
          onClick={() => setMobileOpen(!mobileOpen)}
          data-testid="header-mobile-toggle"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="xl:hidden border-t border-gray-100 bg-white px-4 pb-4">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href="#"
              className={`block px-3 py-2.5 text-sm font-medium rounded-lg ${
                link.active ? "text-[#F05A28]" : "text-gray-600"
              }`}
            >
              {link.label}
            </a>
          ))}
          <div className="flex gap-3 mt-3 pt-3 border-t border-gray-100">
            <button className="flex-1 px-4 py-2.5 text-sm font-semibold text-gray-700 border border-gray-200 rounded-full">
              Log In
            </button>
            <button className="flex-1 px-4 py-2.5 text-sm font-semibold text-white bg-[#F05A28] rounded-full">
              Get Started
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
