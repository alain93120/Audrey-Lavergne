import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'A propos', path: '/' },
    { name: 'Audrey Lavergne', path: '/audrey-lavergne' },
    { name: 'Formations pour les Entreprises', path: '/formations-entreprises' },
    { name: 'Ateliers pour les Particuliers', path: '/ateliers-particuliers' },
    { name: 'Reiki', path: '/reiki' },
    { name: 'Coordonnées', path: '/coordonnees' }
  ];

  return (
    <header className="relative">
      {/* Hero Image with Search */}
      <div className="w-full h-[180px] overflow-hidden relative">
        <img
          src="https://images.unsplash.com/photo-1701637342612-1884de71474b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwxfHxwZWFjZWZ1bCUyMGZvcmVzdCUyMHN1bmxpZ2h0fGVufDB8fHx8MTc1OTUwNTE0MXww&ixlib=rb-4.1.0&q=85"
          alt="Peaceful forest"
          className="w-full h-full object-cover"
        />
        {/* Search Box */}
        <div className="absolute top-4 right-6 hidden md:flex items-center gap-2 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-md shadow-md">
          <Search size={18} className="text-gray-500" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent border-none outline-none text-sm text-gray-700 w-32"
          />
        </div>
      </div>

      {/* Navigation */}
      <nav className="bg-[#d4c4b0] border-t border-b border-[#b8a898]">
        {/* Desktop Navigation */}
        <div className="hidden lg:flex justify-center items-center px-6 py-4">
          {navItems.map((item, index) => (
            <Link
              key={index}
              to={item.path}
              className={
                `px-6 py-2 text-[15px] font-medium transition-colors duration-200 ${
                  location.pathname === item.path
                    ? 'text-[#5a2d5a]'
                    : 'text-[#6b3d6b] hover:text-[#5a2d5a]'
                }`
              }
            >
              {item.name}
            </Link>
          ))}
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden">
          <div className="flex justify-between items-center px-6 py-4">
            <span className="text-[#5a2d5a] font-semibold text-lg">Menu</span>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-[#5a2d5a] p-2"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
          {isMenuOpen && (
            <div className="bg-[#d4c4b0] border-t border-[#b8a898] pb-4">
              {navItems.map((item, index) => (
                <Link
                  key={index}
                  to={item.path}
                  onClick={() => setIsMenuOpen(false)}
                  className={
                    `block px-6 py-3 text-[15px] font-medium transition-colors duration-200 ${
                      location.pathname === item.path
                        ? 'text-[#5a2d5a] bg-[#c9b9a5]'
                        : 'text-[#6b3d6b] hover:text-[#5a2d5a] hover:bg-[#c9b9a5]'
                    }`
                  }
                >
                  {item.name}
                </Link>
              ))}
            </div>
          )}
        </div>
      </nav>
    </header>
  );
};

export default Header;