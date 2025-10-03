import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const Home = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="container mx-auto px-6 py-16">
        <div className="text-center max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-6">
            Bienvenue
          </h1>
          <p className="text-xl text-gray-600 mb-8 leading-relaxed">
            Grâce aux techniques de soins que l'on m'a enseigné, et aux outils de développement personnel que j'emploie, j'ai évolué. Aujourd'hui, je suis arrivée à une transition dans ma vie : je souhaite transmettre mes connaissances.
          </p>
          <p className="text-lg text-gray-600 mb-12">
            Je cherche en permanence à évoluer pour me perfectionner et me spécialiser ; aujourd'hui je pratique et j'enseigne le REIKI USUI.
          </p>
          <Link
            to="/audrey-lavergne"
            className="inline-flex items-center gap-2 bg-[#5a2d5a] text-white px-8 py-4 rounded-lg hover:bg-[#6b3d6b] transition-colors duration-300 shadow-md hover:shadow-lg"
          >
            Découvrir mon parcours
            <ArrowRight size={20} />
          </Link>
        </div>
      </div>

      {/* Services Grid */}
      <div className="bg-gradient-to-b from-gray-50 to-white py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Mes Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Formations */}
            <Link to="/formations-entreprises" className="group">
              <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl">📚</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Formations pour les Entreprises</h3>
                <p className="text-gray-600 text-[15px]">
                  Modules alliant Bien-être et Compétences
                </p>
              </div>
            </Link>

            {/* Ateliers */}
            <Link to="/ateliers-particuliers" className="group">
              <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl">🧘</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Ateliers pour les Particuliers</h3>
                <p className="text-gray-600 text-[15px]">
                  Séances personnalisées de développement personnel
                </p>
              </div>
            </Link>

            {/* Reiki */}
            <Link to="/reiki" className="group">
              <div className="bg-white p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                <div className="w-16 h-16 bg-gradient-to-br from-pink-100 to-pink-200 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <span className="text-3xl">✨</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Reiki</h3>
                <p className="text-gray-600 text-[15px]">
                  Pratique et enseignement du Reiki Usui
                </p>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[#d4c4b0] py-6 mt-12">
        <div className="container mx-auto px-6 text-center">
          <p className="text-[#5a2d5a] text-sm">
            © 2016 Audrey Lavergne - Tous droits réservés
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;