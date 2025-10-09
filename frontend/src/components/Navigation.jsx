import React from 'react';
import { Link } from 'react-router-dom';

const Navigation = () => {
  return (
    <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 py-4 px-6 shadow-lg">
      <div className="container mx-auto flex justify-between items-center">
        <h1 className="text-2xl font-bold text-white">Audrey Lavergne</h1>
        <div className="hidden md:flex gap-6">
          <Link to="/" className="text-white hover:text-indigo-100 font-medium transition-colors">Accueil</Link>
          <Link to="/audrey-lavergne" className="text-white hover:text-indigo-100 font-medium transition-colors">À propos</Link>
          <Link to="/reiki" className="text-white hover:text-indigo-100 font-medium transition-colors">Reiki</Link>
          <Link to="/tarifs" className="text-white hover:text-indigo-100 font-medium transition-colors">Tarifs</Link>
          <Link to="/coordonnees" className="text-white hover:text-indigo-100 font-medium transition-colors">Contact</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
