import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';
import Navigation from '../components/Navigation';

const Coordonnees = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navigation />
      
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Coordonnées</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            N'hésitez pas à me contacter pour toute question ou pour prendre rendez-vous.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          {/* Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            {/* Email Card */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md flex-shrink-0">
                  <Mail className="text-[#5a2d5a]" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Email</h3>
                  <a
                    href="mailto:audreylavergne247@gmail.com"
                    className="text-[#5a2d5a] hover:text-[#6b3d6b] transition-colors duration-200 text-[15px] break-all"
                  >
                    audreylavergne247@gmail.com
                  </a>
                </div>
              </div>
            </div>

            {/* Phone Card */}
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-md flex-shrink-0">
                  <Phone className="text-[#5a2d5a]" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">Téléphone</h3>
                  <a
                    href="tel:0677300977"
                    className="text-[#5a2d5a] hover:text-[#6b3d6b] transition-colors duration-200 text-[15px]"
                  >
                    06 77 30 09 77
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Availability Info */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-lg shadow-md mb-12">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Disponibilités</h2>
            <div className="space-y-4 text-gray-700 text-[15px]">
              <p className="text-center">
                Les consultations et formations se font sur rendez-vous uniquement.
              </p>
              <p className="text-center">
                Je réponds généralement sous 24-48 heures.
              </p>
            </div>
          </div>

          {/* Additional Info */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Questions Fréquentes</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Comment se déroule une première séance ?</h3>
                <p className="text-gray-700 text-[15px]">
                  La première séance commence par un entretien pour comprendre vos besoins et attentes. Nous établissons ensemble un plan d'accompagnement adapté.
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Quelle est la durée des séances ?</h3>
                <p className="text-gray-700 text-[15px]">
                  Une séance de Reiki dure généralement 1 heure. Les formations varient selon le niveau (1 à 3 jours).
                </p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Puis-je avoir plus d'informations sur votre lignée Reiki ?</h3>
                <p className="text-gray-700 text-[15px]">
                  Bien sûr ! Contactez-moi par email ou téléphone et je serai ravie de partager avec vous mon parcours et ma lignée Reiki Usui.
                </p>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="mt-12 bg-gradient-to-br from-blue-50 to-indigo-50 p-12 rounded-lg shadow-md text-center">
            <MapPin className="mx-auto mb-4 text-[#5a2d5a]" size={48} />
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Consultations</h2>
            <p className="text-gray-600 text-[15px] mb-6">
              Les séances se déroulent dans un cabinet en région parisienne.<br />
              L'adresse exacte vous sera communiquée lors de la prise de rendez-vous.
            </p>
            <a
              href="mailto:audreylavergne247@gmail.com"
              className="inline-block bg-[#5a2d5a] text-white px-8 py-3 rounded-lg hover:bg-[#6b3d6b] transition-colors duration-300 shadow-md hover:shadow-lg"
            >
              Prendre Rendez-vous
            </a>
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

export default Coordonnees;