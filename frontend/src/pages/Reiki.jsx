import React from 'react';
import Navigation from '../components/Navigation';

const Reiki = () => {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navigation />
      
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Le Reiki Usui</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Une pratique ancestrale de guérison énergétique pour l'harmonisation du corps et de l'esprit.
          </p>
        </div>

        {/* Main Image */}
        <div className="mb-12 flex justify-center">
          <img
            src="https://customer-assets.emergentagent.com/job_lavergne-showcase/artifacts/enyavkuj_image.png"
            alt="Certificat Maîtrise de Reiki - Audrey Lavergne"
            className="w-full max-w-2xl h-auto rounded-2xl shadow-2xl border-4 border-white"
          />
        </div>

        {/* Content */}
        <div className="max-w-4xl mx-auto space-y-8">
          {/* What is Reiki */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Qu'est-ce que le Reiki ?</h2>
            <p className="text-gray-700 text-[15px] leading-relaxed mb-4">
              Le Reiki est une technique de soins énergétiques d'origine japonaise. Le mot Reiki se compose de deux kanjis : "Rei" qui signifie l'énergie universelle et "Ki" qui représente l'énergie vitale.
            </p>
            <p className="text-gray-700 text-[15px] leading-relaxed">
              Cette pratique holistique vise à harmoniser les énergies du corps, favorisant ainsi le bien-être physique, mental et émotionnel.
            </p>
          </div>

          {/* Benefits */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Les Bienfaits du Reiki</h2>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-[#5a2d5a] rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-700 text-[15px]">Réduction du stress et de l'anxiété</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-[#5a2d5a] rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-700 text-[15px]">Amélioration du sommeil et de la relaxation</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-[#5a2d5a] rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-700 text-[15px]">Renforcement du système immunitaire</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-[#5a2d5a] rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-700 text-[15px]">Soulagement des douleurs physiques et émotionnelles</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-[#5a2d5a] rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-700 text-[15px]">Développement de la conscience de soi</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-[#5a2d5a] rounded-full mt-2 flex-shrink-0"></span>
                <span className="text-gray-700 text-[15px]">Équilibre émotionnel et mental</span>
              </li>
            </ul>
          </div>

          {/* My Practice */}
          <div className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Ma Pratique</h2>
            <p className="text-gray-700 text-[15px] leading-relaxed mb-4">
              Maître Reiki praticienne et enseignante depuis 2016, je pratique et enseigne le Reiki Usui dans le respect de la tradition.
            </p>
            <p className="text-gray-700 text-[15px] leading-relaxed mb-4">
              Je propose des séances individuelles ainsi que des formations pour tous les niveaux, du débutant au praticien souhaitant devenir Maître Reiki.
            </p>
            <p className="text-gray-700 text-[15px] leading-relaxed">
              Ma pratique intègre également mes connaissances en développement personnel et en communication, pour un accompagnement complet et bienveillant.
            </p>
          </div>

          {/* Levels */}
          <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-8 rounded-lg shadow-md">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Les Niveaux de Formation</h2>
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Niveau 1 - Shoden</h3>
                <p className="text-gray-700 text-[15px]">Initiation aux bases du Reiki, auto-traitement et traitement d'autrui</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Niveau 2 - Okuden</h3>
                <p className="text-gray-700 text-[15px]">Apprentissage des symboles, traitement à distance et approfondissement</p>
              </div>
              <div>
                <h3 className="text-lg font-semibold text-gray-800 mb-2">Niveau 3 - Shinpiden (Maître)</h3>
                <p className="text-gray-700 text-[15px]">Maîtrise complète et capacité d'enseigner le Reiki</p>
              </div>
            </div>
          </div>

          {/* CTA Section */}
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-12 rounded-lg shadow-md text-center">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Vous souhaitez en savoir plus ?</h2>
            <p className="text-gray-600 mb-6">Contactez-moi pour connaître ma lignée ou organiser une séance de découverte</p>
            <a
              href="mailto:audreylavergne247@gmail.com"
              className="inline-block bg-[#5a2d5a] text-white px-8 py-3 rounded-lg hover:bg-[#6b3d6b] transition-colors duration-300 shadow-md hover:shadow-lg"
            >
              Me Contacter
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

export default Reiki;