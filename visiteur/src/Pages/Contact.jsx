import React from "react";
import { Link } from "react-router-dom";
import doctorImage from "../assests/ser.jpg";
import doctor1 from "../assests/doctor1.jpg";
import doctor2 from "../assests/doctor2.jpg";
import doctor3 from "../assests/doctor3.jpg";
import doctor from "../assests/doctor.png";

function Contact() {
  return (
    <div className="w-full font-sans text-gray-800">
      {/* Bannière */}
      <div
        className="relative bg-cover bg-center h-[550px] flex items-center justify-center text-white animate-fade-in"
        style={{ backgroundImage: `url(${doctorImage})` }}
      >
        <div className="absolute inset-0 bg-blue-900 opacity-70"></div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">Contactez-nous</h1>
          <p className="text-lg">
            <Link to="/" className="text-cyan-400 font-semibold hover:underline">Accueil</Link> &raquo; Contact
          </p>
        </div>
        <a
          href="tel:+21612345678"
          className="absolute right-4 md:right-6 bottom-6 md:bottom-10 bg-white text-blue-900 px-4 py-2 md:px-6 md:py-2 rounded-full flex items-center space-x-2 shadow-lg hover:scale-105 transition-transform duration-300"
        >
          <div className="w-8 h-8 md:w-10 md:h-10 flex items-center justify-center rounded-full bg-cyan-400 text-white text-lg md:text-xl">
            📞
          </div>
          <span className="text-base md:text-lg font-semibold">+216 12 345 678</span>
        </a>
      </div>

      {/* Section principale */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-16 grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {/* Gauche */}
        <div className="px-2">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 text-blue-900">
            Prenez contact avec nous<br /> pour vos besoins médicaux
          </h2>
          <p className="mb-6 text-gray-600">
            Contactez-nous pour du support, des retours, ou pour prendre un rendez-vous. Remplissez le formulaire et nous vous répondrons rapidement pour confirmer votre visite avec nos professionnels de santé.
          </p>

          <div className="flex flex-col sm:flex-row items-center bg-gray-100 rounded-full py-4 px-6 mb-6">
            <div className="flex -space-x-3 mb-3 sm:mb-0">
              <img className="w-10 h-10 rounded-full border-2 border-white" src={doctor1} alt="Médecin 1" />
              <img className="w-10 h-10 rounded-full border-2 border-white" src={doctor2} alt="Médecin 2" />
              <img className="w-10 h-10 rounded-full border-2 border-white" src={doctor3} alt="Médecin 3" />
              <img className="w-10 h-10 rounded-full border-2 border-white" src={doctor} alt="Médecin" />
            </div>
            <div className="sm:ml-6 text-lg font-medium text-blue-900 text-center sm:text-left">
              <Link to="/Medecin" className="hover:text-blue-700">Discutez avec Médecins</Link>
            </div>
            <div className="hidden sm:block ml-auto text-2xl">↗️</div>
          </div>

          <div className="flex justify-center md:justify-start items-center mb-6 text-yellow-500 text-xl">
            <span className="mr-2">⭐</span> <strong>(4.8)</strong> 12k+ avis sur Google
          </div>

          {/* Grid 4 éléments (2 en haut, 2 en bas) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
            <div className="bg-blue-50 p-4 md:p-6 rounded-xl transform transition-all hover:scale-[1.02] hover:shadow-lg hover:bg-blue-100">
              <h4 className="text-blue-900 font-bold mb-2">Adresse</h4>
              <p className="text-sm md:text-base">Rue des Médecins, Centre Médical<br />Tunis, Tunisie 1002</p>
            </div>
            <div className="bg-blue-50 p-4 md:p-6 rounded-xl transform transition-all hover:scale-[1.02] hover:shadow-lg hover:bg-blue-100">
              <h4 className="text-blue-900 font-bold mb-2">Téléphone</h4>
              <a href="tel:+21612345678" className="text-blue-800 hover:underline text-sm md:text-base">+216 12 345 678</a>
            </div>
            <div className="bg-blue-50 p-4 md:p-6 rounded-xl transform transition-all hover:scale-[1.02] hover:shadow-lg hover:bg-blue-100">
              <h4 className="text-blue-900 font-bold mb-2">Email</h4>
              <a href="mailto:contact@cliniquetunisie.tn" className="text-blue-800 hover:underline text-sm md:text-base">contact@cliniquetunisie.tn</a>
            </div>
            <div className="bg-blue-50 p-4 md:p-6 rounded-xl transform transition-all hover:scale-[1.02] hover:shadow-lg hover:bg-blue-100">
              <h4 className="text-blue-900 font-bold mb-2">Heures d'ouverture</h4>
              <p className="text-sm md:text-base">Lundi - Vendredi : 08h00 - 20h00<br />Samdi : 08h:00 - 17h:00 <br />Dimanche : Fermé</p>
            </div>
          </div>
        </div>

        {/* Formulaire ajusté */}
        <div className="bg-white shadow-lg p-6 md:p-8 rounded-2xl w-full mx-auto">
          <h3 className="text-2xl font-bold text-blue-900 mb-4">Entrer en contact</h3>
          <p className="mb-6 text-gray-600">Vous pouvez nous joindre à tout moment</p>
          <form className="space-y-4 md:space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              <input 
                type="text" 
                placeholder="Prénom" 
                className="border border-gray-200 p-3 md:p-4 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-500" 
              />
              <input 
                type="text" 
                placeholder="Nom" 
                className="border border-gray-200 p-3 md:p-4 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-500" 
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
              <input 
                type="email" 
                placeholder="Email" 
                className="border border-gray-200 p-3 md:p-4 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-500" 
              />
              <input 
                type="tel" 
                placeholder="Téléphone" 
                className="border border-gray-200 p-3 md:p-4 rounded-md w-full focus:outline-none focus:ring-2 focus:ring-blue-500" 
              />
            </div>
            <textarea 
              placeholder="Message" 
              className="w-full border border-gray-200 p-3 md:p-4 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500" 
              rows="9"
            ></textarea>
            <button 
              type="submit" 
              className="w-full bg-blue-800 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition-colors duration-300"
            >
              Envoyer le message
            </button>
          </form>
        </div>
      </div>

      {/* Carte de localisation avec espace */}
      <div className="w-full h-[300px] md:h-[400px] mb-12 md:mb-16 px-4 sm:px-6">
        <iframe
          title="Emplacement Clinique"
          className="w-full h-full border-0 rounded-xl shadow-lg"
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3237.187063601625!2d10.186180875821768!3d36.806494972253095!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1302c92f17b7863f%3A0x9d0554e7f3a709ef!2sTunis%2C%20Tunisie!5e0!3m2!1sfr!2stn!4v1681010100000!5m2!1sfr!2stn"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </div>
    </div>
  );
}

export default Contact;