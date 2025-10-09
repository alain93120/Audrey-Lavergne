import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Clock, User, Mail, Phone, Send } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import emailjs from '@emailjs/browser';

const Home = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    time: '',
    service: '',
    message: ''
  });
  
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Configuration EmailJS
      // TODO: Remplacer par vos vraies clés EmailJS
      const serviceID = process.env.REACT_APP_EMAILJS_SERVICE_ID || 'YOUR_SERVICE_ID';
      const templateID = process.env.REACT_APP_EMAILJS_TEMPLATE_ID || 'YOUR_TEMPLATE_ID';
      const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY || 'YOUR_PUBLIC_KEY';

      // Préparer les données pour le template EmailJS
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        phone: formData.phone,
        appointment_date: formData.date,
        appointment_time: formData.time,
        service_type: formData.service,
        message: formData.message,
        to_email: 'audreylavergne247@gmail.com'
      };

      // Envoyer l'email via EmailJS
      await emailjs.send(serviceID, templateID, templateParams, publicKey);

      alert('✅ Votre demande de rendez-vous a été envoyée avec succès! Audrey vous contactera sous 24-48h.');
      
      // Réinitialiser le formulaire
      setFormData({
        name: '',
        email: '',
        phone: '',
        date: '',
        time: '',
        service: '',
        message: ''
      });
    } catch (error) {
      console.error('Erreur lors de l\'envoi:', error);
      alert('❌ Une erreur est survenue. Veuillez réessayer ou contacter directement par email: audreylavergne247@gmail.com');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Simple Navigation */}
      <nav className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-500 shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6">
          <div className="flex justify-between items-center py-4">
            <Link to="/" className="text-white text-xl md:text-2xl font-bold hover:opacity-80 transition-opacity">
              Audrey Lavergne
            </Link>
            <div className="flex gap-3 sm:gap-6">
              <Link to="/" className="text-white hover:text-indigo-100 font-medium transition-colors text-sm sm:text-base">Accueil</Link>
              <Link to="/audrey-lavergne" className="text-white hover:text-indigo-100 font-medium transition-colors text-sm sm:text-base">À propos</Link>
              <Link to="/reiki" className="text-white hover:text-indigo-100 font-medium transition-colors text-sm sm:text-base">Reiki</Link>
              <Link to="/tarifs" className="text-white hover:text-indigo-100 font-medium transition-colors text-sm sm:text-base hidden sm:inline">Tarifs</Link>
              <Link to="/coordonnees" className="text-white hover:text-indigo-100 font-medium transition-colors text-sm sm:text-base">Contact</Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <div className="bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50 py-8 sm:py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 mb-4 sm:mb-6">
            Bienvenue
          </h1>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 mb-4 sm:mb-6 md:mb-8 leading-relaxed max-w-3xl mx-auto px-4">
            Grâce aux techniques de soins que l'on m'a enseigné, et aux outils de développement personnel que j'emploie, j'ai évolué. Aujourd'hui, je suis arrivée à une transition dans ma vie : je souhaite transmettre mes connaissances.
          </p>
          <p className="text-sm sm:text-base md:text-lg text-gray-600 mb-8 sm:mb-12 max-w-2xl mx-auto px-4">
            Je cherche en permanence à évoluer pour me perfectionner et me spécialiser ; aujourd'hui je pratique et j'enseigne le REIKI USUI.
          </p>
        </div>
      </div>

      {/* Appointment Section */}
      <div className="container mx-auto px-4 sm:px-6 py-8 sm:py-12 md:py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 sm:mb-12">
            <Calendar className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 text-indigo-600" />
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-4">Prendre Rendez-vous</h2>
            <p className="text-sm sm:text-base md:text-lg text-gray-600 px-4">
              Réservez votre séance de Reiki ou consultation en remplissant le formulaire ci-dessous
            </p>
          </div>

          <div className="bg-white p-4 sm:p-6 md:p-8 lg:p-12 rounded-2xl shadow-2xl border border-gray-100">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name */}
              <div>
                <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                  <User size={20} />
                  Nom complet *
                </label>
                <Input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Votre nom"
                  required
                  className="w-full"
                />
              </div>

              {/* Email and Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                    <Mail size={20} />
                    Email *
                  </label>
                  <Input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="votre@email.com"
                    required
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                    <Phone size={20} />
                    Téléphone *
                  </label>
                  <Input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="06 12 34 56 78"
                    required
                    className="w-full"
                  />
                </div>
              </div>

              {/* Date and Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                    <Calendar size={20} />
                    Date souhaitée *
                  </label>
                  <Input
                    type="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full"
                  />
                </div>
                <div>
                  <label className="flex items-center gap-2 text-gray-700 font-medium mb-2">
                    <Clock size={20} />
                    Heure souhaitée *
                  </label>
                  <Input
                    type="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    required
                    className="w-full"
                  />
                </div>
              </div>

              {/* Service */}
              <div>
                <label className="text-gray-700 font-medium mb-2 block">
                  Type de service *
                </label>
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500 bg-white"
                >
                  <option value="">Sélectionnez un service</option>
                  <option value="reiki">Séance de Reiki</option>
                  <option value="formation">Formation Reiki</option>
                  <option value="entreprise">Formation Entreprise</option>
                  <option value="atelier">Atelier Particulier</option>
                  <option value="consultation">Consultation</option>
                </select>
              </div>

              {/* Message */}
              <div>
                <label className="text-gray-700 font-medium mb-2 block">
                  Message (optionnel)
                </label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Décrivez brièvement votre demande ou vos attentes..."
                  rows={4}
                  className="w-full"
                />
              </div>

              {/* Submit Button */}
              <Button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white py-6 text-lg font-semibold flex items-center justify-center gap-2 transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    Envoi en cours...
                  </>
                ) : (
                  <>
                    <Send size={20} />
                    Envoyer ma demande
                  </>
                )}
              </Button>

              <p className="text-sm text-gray-600 text-center mt-4">
                Je vous répondrai sous 24-48 heures pour confirmer votre rendez-vous
              </p>
            </form>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="bg-gradient-to-b from-gray-50 to-white py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">Mes Services</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Formations */}
            <Link to="/formations-entreprises" className="group">
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <div className="w-16 h-16 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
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
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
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
              <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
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

export default Home;