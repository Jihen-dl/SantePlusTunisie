import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import loginImage from '../../src/assests/lg1.png'; 
import backgroundImage from '../../src/assests/bg3.png'; 
const { VITE_PATIENT, VITE_ADMIN, VITE_MEDECIN } = import.meta.env;

function SeConnecter() {
  const [userType, setUserType] = useState('patient');
  const [formData, setFormData] = useState({
    identifiant: "",
    password: ""
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleUserTypeChange = (type) => {
    setUserType(type);
    setFormData({ identifiant: "", password: "" });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Tentative de connexion:", { userType, ...formData });

    // Simuler la récupération des données après connexion (à remplacer par API réelle)
    const userData = { userType, ...formData, id: "12345" };
    const token = "mock-jwt-token"; // Token simulé, à remplacer par celui de l'API

    // Stocker dans localStorage
    localStorage.setItem("token", token);
    localStorage.setItem("user", JSON.stringify(userData));

    // Rediriger vers l'espace spécifique
    if (userData.userType === 'admin') {
      navigate('/dashboard'); // Page de tableau de bord pour admin
    } else if (userData.userType === 'medecin') {
      navigate('/espace-medecin'); // Espace spécifique pour médecin
    } else if (userData.userType === 'patient') {
      navigate('/espace-patient'); // Espace pour patient
    }
  };

  const getRoleContent = () => {
    switch(userType) {
      case 'admin':
        return (
          <div className="text-center p-6 bg-gradient-to-r from-red-50 to-red-100 rounded-lg border border-red-200">
            <div className="text-4xl mb-3">🛡️</div>
            <h3 className="text-xl font-semibold text-red-800 mb-2">Espace Administrateur</h3>
            <p className="text-red-600 mb-4">Gérez le système et supervisez toutes les activités</p>
            <a 
              href={VITE_ADMIN}
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition duration-300 font-medium"
            >
              Accéder au Panneau de Contrôle →
            </a>
          </div>
        );
      
      case 'medecin':
        return (
          <div className="text-center p-6 bg-gradient-to-r from-green-50 to-green-100 rounded-lg border border-green-200">
            <div className="text-4xl mb-3">👨‍⚕️</div>
            <h3 className="text-xl font-semibold text-green-800 mb-2">Espace Médecin</h3>
            <p className="text-green-600 mb-4">Consultez vos patients et gérez les rendez-vous</p>
            <a 
              href={VITE_MEDECIN} 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition duration-300 font-medium"
            >
              Accéder à l'Espace Médical →
            </a>
          </div>
        );
      
      case 'patient':
        return (
          <div className="text-center p-6 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg border border-blue-200">
            <div className="text-4xl mb-3">🏥</div>
            <h3 className="text-xl font-semibold text-blue-800 mb-2">Espace Patient</h3>
            <p className="text-blue-600 mb-4">Consultez vos résultats et prenez rendez-vous</p>
            <a 
              href={VITE_PATIENT}
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-300 font-medium"
            >
              Accéder à Mon Espace →
            </a>
          </div>
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen p-4 bg-center bg-cover" style={{ backgroundImage: `url(${backgroundImage})` }}>
      <div className="flex flex-col w-full max-w-3xl bg-white bg-opacity-90 rounded-lg shadow-2xl md:flex-row transform transition duration-500 hover:scale-[1.01] hover:shadow-blue-200">
        <div className="hidden md:block md:w-2/2 p-4">
          <img src={loginImage} alt="Connexion à IRM Center" className="w-full h-full object-cover rounded-lg" />
        </div>

        <div className="flex flex-col justify-center w-full p-7 md:w-2/2 md:p-8">
          <div className="mb-8 text-center">
            <h2 className="text-3xl font-bold text-gray-800">Bonjour ! <span className="text-blue-900">Bienvenue</span> 🎉</h2>
            <p className="mt-2 text-gray-600">Connectez-vous à votre compte</p>
          </div>

          <div className="flex mb-6 border-b border-gray-200">
            {['patient', 'medecin', 'admin'].map(type => (
              <button
                key={type}
                type="button"
                onClick={() => handleUserTypeChange(type)}
                className={`flex-1 py-2 font-medium capitalize ${userType === type ? 'text-blue-900 border-b-2 border-blue-900' : 'text-gray-500'}`}
                aria-label={`Choisir le rôle ${type}`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="space-y-6">
            {getRoleContent()}
          </div>
        </div>
      </div>
    </div>
  );
}

export default SeConnecter;