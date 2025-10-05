import React from 'react';
import { Mail, Phone } from 'lucide-react';
import Navigation from '../components/Navigation';

const AudreyLavergne = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navigation />
      {/* Main Content */}
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left Column - Text Content */}
          <div className="space-y-6">
            {/* Main Image for Hero Section */}
            <div className="lg:hidden mb-8">
              <img
                src="https://images.unsplash.com/photo-1701637342637-268893cc7463?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwzfHxwZWFjZWZ1bCUyMGZvcmVzdCUyMHN1bmxpZ2h0fGVufDB8fHx8MTc1OTUwNTE0MXww&ixlib=rb-4.1.0&q=85"
                alt="Reiki"
                className="w-full h-[300px] object-cover rounded-lg shadow-md"
              />
            </div>

            {/* Hidden on mobile, shown on desktop */}
            <div className="hidden lg:block">
              <img
                src="https://images.unsplash.com/photo-1701637342637-268893cc7463?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzZ8MHwxfHNlYXJjaHwzfHxwZWFjZWZ1bCUyMGZvcmVzdCUyMHN1bmxpZ2h0fGVufDB8fHx8MTc1OTUwNTE0MXww&ixlib=rb-4.1.0&q=85"
                alt="Reiki"
                className="w-full h-[300px] object-cover rounded-lg shadow-md"
              />
            </div>

            <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-lg shadow-sm">
              <p className="text-gray-700 text-[15px] leading-relaxed mb-4">
                Je suis titulaire d'un master ISMEF intitulé Management et Gestion de l'Education, de la Formation et du Socio-éducatif.
              </p>
              <p className="text-gray-700 text-[15px] leading-relaxed mb-4">
                J'ai enseigné pendant près de 20 ans différents programmes et mis en place, depuis 2023, des modules de formations alliant Bien-être et Compétences au sein des Entreprises.
              </p>
              <p className="text-gray-700 text-[15px] leading-relaxed mb-4">
                J'ai également un Master 2 en Sciences Humaines et Sociales, portant la mention "didactique des Langues", option Français Langue Etrangère.
              </p>
              <p className="text-gray-700 text-[15px] leading-relaxed mb-4">
                Je travaille sur les troubles cognitifs liés à l'apprentissage, comme la dyslexie.
              </p>
              <p className="text-gray-700 text-[15px] leading-relaxed">
                J'ai reçu l'agrément au CNAM pour enseigner le module "Communication".
              </p>
            </div>

            {/* Certificate Image */}
            <div className="flex justify-center">
              <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
                <div className="w-[350px] h-[250px] bg-gradient-to-br from-amber-50 to-orange-50 rounded flex items-center justify-center border-4 border-double border-amber-600">
                  <div className="text-center p-6">
                    <div className="text-amber-700 text-xl font-serif mb-2">RÉPUBLIQUE FRANÇAISE</div>
                    <div className="text-amber-600 text-sm font-serif">Certificat d'Enseignement</div>
                    <div className="mt-4 text-xs text-amber-700">CNAM - Communication</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Profile & Info */}
          <div className="space-y-8">
            {/* Profile Section */}
            <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-lg shadow-sm text-center">
              <div className="flex justify-center mb-6">
                <div className="w-[250px] h-[280px] bg-gradient-to-br from-gray-300 to-gray-400 rounded-lg shadow-lg overflow-hidden border-4 border-white">
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="w-24 h-24 bg-white/30 rounded-full mx-auto mb-4 flex items-center justify-center backdrop-blur-sm">
                        <div className="w-20 h-20 bg-white/50 rounded-full"></div>
                      </div>
                      <div className="text-lg font-medium">Audrey Lavergne</div>
                      <div className="text-sm opacity-90 mt-1">Formatrice & Maître Reiki</div>
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Formatrice depuis 2001</h3>
              <p className="text-gray-600 text-[15px]">différentes disciplines</p>
            </div>

            {/* Reiki Master Section */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-lg shadow-sm text-center">
              <h3 className="text-xl font-semibold text-[#5a2d5a] mb-4">
                Maître REIKI Praticienne et Enseignante depuis 2016
              </h3>
              <div className="flex justify-center my-6">
                <div className="w-20 h-20 bg-white rounded-full shadow-md flex items-center justify-center">
                  <img
                    src="https://images.pexels.com/photos/6931767/pexels-photo-6931767.jpeg"
                    alt="Logo Reiki"
                    className="w-16 h-16 rounded-full object-cover"
                  />
                </div>
              </div>
            </div>

            {/* Contact Section */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-lg shadow-sm">
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Vous avez des questions ?</h3>
              <p className="text-gray-700 text-[15px] mb-4">Vous voulez connaître ma lignée ?</p>
              <p className="text-gray-700 text-[15px] mb-6">Vous voulez organiser une séance de découverte ?</p>
              <p className="text-gray-700 text-[15px] mb-6 font-medium">N'hésitez pas à me contacter :</p>
              
              <div className="space-y-4">
                <a
                  href="mailto:audreylavergne247@gmail.com"
                  className="flex items-center gap-3 text-[#5a2d5a] hover:text-[#6b3d6b] transition-colors duration-200"
                >
                  <Mail size={20} />
                  <span className="text-[15px]">audreylavergne247@gmail.com</span>
                </a>
                <a
                  href="tel:0677300977"
                  className="flex items-center gap-3 text-[#5a2d5a] hover:text-[#6b3d6b] transition-colors duration-200"
                >
                  <Phone size={20} />
                  <span className="text-[15px]">06 77 30 09 77</span>
                </a>
              </div>
            </div>

            {/* Additional Certificate */}
            <div className="flex justify-center">
              <div className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
                <div className="w-[320px] h-[240px] bg-gradient-to-br from-blue-50 to-indigo-50 rounded flex items-center justify-center border-2 border-blue-300">
                  <div className="text-center p-4">
                    <div className="text-blue-700 text-lg font-serif mb-2">Certifications</div>
                    <div className="text-blue-600 text-xs font-serif">Formation & Enseignement</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-gray-800 to-gray-900 py-8 mt-12">
        <div className="container mx-auto px-6 text-center">
          <p className="text-gray-300 text-sm">
            © 2016 Audrey Lavergne - Tous droits réservés
          </p>
        </div>
      </footer>
    </div>
  );
};

export default AudreyLavergne;