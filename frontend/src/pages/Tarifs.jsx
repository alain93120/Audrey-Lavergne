import React from 'react';
import { Check, Clock, Users, Home, Sparkles } from 'lucide-react';
import Navigation from '../components/Navigation';

const Tarifs = () => {
  const formationsReiki = [
    {
      niveau: '1er Degré',
      duree: '2 jours',
      tarif: '190 €',
      note: '(sauf tarif étudiant)'
    },
    {
      niveau: '2ᵉ Degré',
      duree: '2 jours',
      tarif: '290 €',
      note: ''
    },
    {
      niveau: 'Approfondissement',
      duree: '1 jour',
      tarif: '100 €',
      note: ''
    },
    {
      niveau: '3ᵉ Degré A',
      duree: '2 jours',
      tarif: '390 €',
      note: ''
    },
    {
      niveau: '3ᵉ Degré B (Enseignant·e)',
      duree: '4 jours',
      tarif: '1900 €',
      note: ''
    }
  ];

  const seancesIndividuelles = [
    {
      type: 'Soin complet au cabinet',
      duree: '1 h',
      tarif: '60 €',
      icon: <Home size={24} />
    },
    {
      type: 'Soin complet à domicile',
      duree: '1 h',
      tarif: '65 €',
      icon: <Users size={24} />
    },
    {
      type: 'Rééquilibrage des chakras',
      duree: '15 min',
      tarif: '20 €',
      icon: <Sparkles size={24} />
    },
    {
      type: 'Séance découverte',
      duree: '15 min + échanges',
      tarif: 'Gratuite / tarif préférentiel',
      icon: <Check size={24} />
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navigation />

      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">Tarifs & Séances</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez nos formations Reiki et séances individuelles adaptées à vos besoins
          </p>
        </div>

        {/* Images des espaces */}
        <div className="mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <div className="rounded-xl overflow-hidden shadow-2xl border-4 border-white transform hover:scale-105 transition-transform duration-300">
              <img
                src="https://customer-assets.emergentagent.com/job_lavergne-showcase/artifacts/uh5wtvuj_image.png"
                alt="Espace de soin Reiki"
                className="w-full h-[350px] lg:h-[450px] object-cover"
              />
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-4 text-center">
                <p className="text-white font-semibold text-lg">Espace de Soin</p>
              </div>
            </div>
            <div className="rounded-xl overflow-hidden shadow-2xl border-4 border-white transform hover:scale-105 transition-transform duration-300">
              <img
                src="https://customer-assets.emergentagent.com/job_lavergne-showcase/artifacts/fcrh4o2k_image.png"
                alt="Séance Reiki"
                className="w-full h-[350px] lg:h-[450px] object-cover"
              />
              <div className="bg-gradient-to-r from-purple-600 to-pink-500 p-4 text-center">
                <p className="text-white font-semibold text-lg">Séance de Reiki</p>
              </div>
            </div>
          </div>
        </div>

        {/* Formations Reiki */}
        <section className="mb-16">
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-8 rounded-xl shadow-lg mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-3">
              <span className="text-3xl">📚</span>
              Formations Reiki
            </h2>
            <p className="text-gray-600">
              Formez-vous au Reiki Usui avec une Maître enseignante certifiée depuis 2016
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-xl shadow-lg overflow-hidden">
              <thead className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white">
                <tr>
                  <th className="px-6 py-4 text-left text-lg font-semibold">Niveau</th>
                  <th className="px-6 py-4 text-center text-lg font-semibold">
                    <Clock className="inline mr-2" size={20} />
                    Durée
                  </th>
                  <th className="px-6 py-4 text-right text-lg font-semibold">Tarif</th>
                </tr>
              </thead>
              <tbody>
                {formationsReiki.map((formation, index) => (
                  <tr
                    key={index}
                    className={`border-b hover:bg-gray-50 transition-colors ${
                      index % 2 === 0 ? 'bg-white' : 'bg-gray-50'
                    }`}
                  >
                    <td className="px-6 py-4">
                      <div className="font-semibold text-gray-800">{formation.niveau}</div>
                      {formation.note && (
                        <div className="text-sm text-gray-500 mt-1">{formation.note}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 text-center text-gray-700">{formation.duree}</td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-xl font-bold text-indigo-600">{formation.tarif}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 bg-blue-50 border-l-4 border-blue-500 p-4 rounded">
            <p className="text-sm text-gray-700">
              <strong>Note :</strong> Les formations incluent le matériel pédagogique, les certificats et un suivi post-formation.
            </p>
          </div>
        </section>

        {/* Séances individuelles */}
        <section className="mb-16">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-8 rounded-xl shadow-lg mb-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-3">
              <span className="text-3xl">🌸</span>
              Séances individuelles
            </h2>
            <p className="text-gray-600">
              Profitez de séances personnalisées adaptées à vos besoins spécifiques
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {seancesIndividuelles.map((seance, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 border border-gray-100"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-full flex items-center justify-center flex-shrink-0 text-indigo-600">
                    {seance.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-800 mb-2">{seance.type}</h3>
                    <div className="flex items-center gap-2 text-gray-600 text-sm mb-2">
                      <Clock size={16} />
                      <span>{seance.duree}</span>
                    </div>
                    <div className="text-2xl font-bold text-indigo-600">{seance.tarif}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-gradient-to-r from-amber-50 to-orange-50 border-l-4 border-amber-500 p-6 rounded-lg">
            <h3 className="font-semibold text-gray-800 mb-2 flex items-center gap-2">
              <Sparkles className="text-amber-600" size={20} />
              Séance découverte gratuite
            </h3>
            <p className="text-gray-700 text-sm mb-3">
              Vous hésitez ? Je propose une séance découverte gratuite de 15 minutes pour vous permettre de découvrir les bienfaits du Reiki.
            </p>
            <p className="text-gray-700 text-sm">
              Cette séance inclut un temps d'échange pour répondre à toutes vos questions sur le Reiki et mes pratiques.
            </p>
          </div>
        </section>

        {/* Informations pratiques */}
        <section className="bg-gradient-to-br from-gray-50 to-gray-100 p-8 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Informations pratiques</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <Check className="text-green-600" size={20} />
                Modalités de paiement
              </h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0"></span>
                  Espèces
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0"></span>
                  Chèque
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full mt-2 flex-shrink-0"></span>
                  Virement bancaire
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <Check className="text-green-600" size={20} />
                Annulation
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Toute séance annulée moins de 48h à l'avance sera due. Les formations annulées moins de 15 jours avant le début donnent lieu à une retenue de 50% du montant.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <Check className="text-green-600" size={20} />
                Tarif étudiant
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Un tarif préférentiel est appliqué pour les étudiants sur présentation d'un justificatif pour le 1er Degré de Reiki.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <Check className="text-green-600" size={20} />
                Lieu des séances
              </h3>
              <p className="text-gray-700 text-sm leading-relaxed">
                Cabinet situé en région parisienne. Possibilité de séances à domicile (supplément de 5€).
              </p>
            </div>
          </div>
        </section>

        {/* CTA */}
        <div className="mt-12 bg-gradient-to-r from-indigo-600 to-purple-600 p-8 md:p-12 rounded-xl shadow-2xl text-center text-white">
          <h2 className="text-3xl font-bold mb-4">Prêt·e à commencer votre parcours ?</h2>
          <p className="text-lg mb-6 opacity-90">
            Contactez-moi pour réserver votre séance découverte ou vous inscrire à une formation
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="mailto:audreylavergne247@gmail.com"
              className="inline-block bg-white text-indigo-600 px-8 py-3 rounded-lg hover:bg-gray-100 transition-colors duration-300 shadow-lg hover:shadow-xl font-semibold"
            >
              📧 Envoyer un email
            </a>
            <a
              href="tel:0677300977"
              className="inline-block bg-white/10 backdrop-blur-sm text-white border-2 border-white px-8 py-3 rounded-lg hover:bg-white/20 transition-colors duration-300 font-semibold"
            >
              📞 06 77 30 09 77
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

export default Tarifs;
