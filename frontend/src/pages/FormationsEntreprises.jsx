import React from 'react';
import { CheckCircle } from 'lucide-react';
import Navigation from '../components/Navigation';

const FormationsEntreprises = () => {
  const formations = [
    {
      title: 'Gestion du Stress',
      description: 'Techniques pour gérer le stress au travail et améliorer le bien-être des équipes',
      duration: '2 jours'
    },
    {
      title: 'Communication en Entreprise',
      description: 'Améliorer la communication interpersonnelle et la collaboration',
      duration: '3 jours'
    },
    {
      title: 'Leadership et Bien-être',
      description: 'Développer un leadership bienveillant et efficace',
      duration: '2 jours'
    },
    {
      title: 'Équilibre Vie Professionnelle/Personnelle',
      description: 'Stratégies pour un équilibre harmonieux',
      duration: '1 jour'
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navigation />
      
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Formations pour les Entreprises</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Depuis 2023, je propose des modules de formations alliant Bien-être et Compétences au sein des Entreprises.
          </p>
        </div>

        {/* Formations Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
          {formations.map((formation, index) => (
            <div key={index} className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-lg shadow-md hover:shadow-xl transition-all duration-300">
              <div className="flex items-start gap-4 mb-4">
                <CheckCircle className="text-[#5a2d5a] flex-shrink-0 mt-1" size={24} />
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{formation.title}</h3>
                  <p className="text-gray-600 text-[15px] mb-3">{formation.description}</p>
                  <span className="inline-block bg-[#5a2d5a] text-white px-4 py-1 rounded-full text-sm">
                    Durée: {formation.duration}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-12 rounded-lg shadow-md text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Intéressé par une formation sur mesure ?</h2>
          <p className="text-gray-600 mb-6">Contactez-moi pour discuter de vos besoins spécifiques</p>
          <a
            href="mailto:audreylavergne247@gmail.com"
            className="inline-block bg-[#5a2d5a] text-white px-8 py-3 rounded-lg hover:bg-[#6b3d6b] transition-colors duration-300 shadow-md hover:shadow-lg"
          >
            Me Contacter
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

export default FormationsEntreprises;