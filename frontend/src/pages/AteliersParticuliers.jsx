import React from 'react';
import { Heart, Users, Sparkles } from 'lucide-react';
import Navigation from '../components/Navigation';

const AteliersParticuliers = () => {
  const ateliers = [
    {
      icon: <Heart size={32} />,
      title: 'Séances de Reiki',
      description: 'Séances individuelles pour harmoniser votre énergie et favoriser le bien-être',
      details: ['Durée: 1h', 'Sur rendez-vous', 'Adaptées à vos besoins']
    },
    {
      icon: <Users size={32} />,
      title: 'Ateliers de Groupe',
      description: 'Ateliers collectifs de développement personnel et de bien-être',
      details: ['Groupes de 4-8 personnes', 'Durée: 2-3h', 'Thèmes variés']
    },
    {
      icon: <Sparkles size={32} />,
      title: 'Initiations Reiki',
      description: 'Apprenez les techniques du Reiki Usui et devenez praticien',
      details: ['Formation complète', 'Niveaux 1, 2 et Maître', 'Certification']
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navigation />
      
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Ateliers pour les Particuliers</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Des séances personnalisées pour votre développement personnel et votre bien-être.
          </p>
        </div>

        {/* Ateliers Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {ateliers.map((atelier, index) => (
            <div key={index} className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-6 shadow-md text-[#5a2d5a]">
                {atelier.icon}
              </div>
              <h3 className="text-xl font-semibold text-gray-800 mb-3">{atelier.title}</h3>
              <p className="text-gray-600 text-[15px] mb-4">{atelier.description}</p>
              <ul className="space-y-2">
                {atelier.details.map((detail, idx) => (
                  <li key={idx} className="text-gray-700 text-sm flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-[#5a2d5a] rounded-full"></span>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Info Section */}
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-12 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Modalités Pratiques</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Séances Individuelles</h3>
              <p className="text-gray-600 text-[15px] leading-relaxed">
                Les séances individuelles sont adaptées à vos besoins spécifiques. Nous prenons le temps d'établir un bilan et de définir ensemble vos objectifs.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3">Ateliers Collectifs</h3>
              <p className="text-gray-600 text-[15px] leading-relaxed">
                Les ateliers de groupe permettent de partager une expérience commune dans une atmosphère bienveillante et soutenante.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-12 bg-gradient-to-br from-blue-50 to-indigo-50 p-12 rounded-lg shadow-md text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Réservez votre séance</h2>
          <p className="text-gray-600 mb-6">Contactez-moi pour organiser une séance de découverte</p>
          <a
            href="mailto:audreylavergne247@gmail.com"
            className="inline-block bg-[#5a2d5a] text-white px-8 py-3 rounded-lg hover:bg-[#6b3d6b] transition-colors duration-300 shadow-md hover:shadow-lg"
          >
            Prendre Rendez-vous
          </a>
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

export default AteliersParticuliers;