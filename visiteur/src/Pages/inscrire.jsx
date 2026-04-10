import React, { useState } from 'react'; 
import { Link, useNavigate } from 'react-router-dom'; 
import registerImage from '../../src/assests/lg2.jpg'; 
import bgImage from '../../src/assests/bg.jpg'; 
import axios from 'axios';

function Inscrire() { 
  const [typeUtilisateur, setTypeUtilisateur] = useState('patient'); 
  const [formData, setFormData] = useState({ 
    prenom: "", 
    nom: "", 
    motDePasse: "", 
    confirmerMotDePasse: "", 
    telephone: "", 
    email: "", 
    dateNaissance: "", 
    specialite: "" 
  });

  const [loading, setLoading] = useState(false); 
  const [error, setError] = useState(null); 
  const [success, setSuccess] = useState(false); 
  const navigate = useNavigate();

  const specialites = [
    "Radiologie", "Radiologie interventionnelle", "Neuroradiologie",
    "Radiologie pédiatrique", "Imagerie mammaire", "Cardio-radiologie",
    "Radiologie musculo-squelettique", "Radiologie thoracique", "Radiologie abdominale", "Radiologie oncologique"
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const changerTypeUtilisateur = (type) => {
    setTypeUtilisateur(type);
    setFormData({
      prenom: "", nom: "", motDePasse: "", confirmerMotDePasse: "",
      telephone: "", email: "", dateNaissance: "", specialite: ""
    });
    setError(null);
    setSuccess(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    if (formData.motDePasse !== formData.confirmerMotDePasse) {
      setError("Les mots de passe ne correspondent pas");
      return;
    }

    const userData = {
      firstName: formData.prenom,
      lastName: formData.nom,
      password: formData.motDePasse,
      role: typeUtilisateur.toUpperCase(),
      ...(typeUtilisateur === 'patient' && { phone: formData.telephone, birthDate: formData.dateNaissance }),
      ...(typeUtilisateur !== 'patient' && { email: formData.email }),
      ...(typeUtilisateur === 'medecin' && { specialty: formData.specialite })
    };

    setLoading(true);
    try {
      const response = await axios.post('http://localhost:3000/api/auth/register', userData);
      if (response.data.success) {
        setSuccess(true);
        setTimeout(() => {
          navigate('/se_connecter');
        }, 2000);
      } else {
        setError(response.data.message || "Erreur lors de l'inscription");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Erreur serveur. Veuillez réessayer plus tard.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div 
      className="min-h-screen bg-cover bg-center p-4 flex items-center justify-center"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      <div className="relative z-10 bg-white/90 backdrop-blur-md rounded-2xl shadow-2xl w-full max-w-4xl flex flex-col md:flex-row transition duration-300 hover:shadow-[0_0_60px_rgba(0,0,255,0.25)]">
        {/* Partie Image */}
        <div className="hidden md:block md:w-2/2 p-4">
          <img
            src={registerImage}
            alt="Illustration d'inscription"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>

        {/* Partie Formulaire */}
        <div className="flex flex-col justify-center w-full p-6 md:w-2/2 md:p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-800">
              Créer un compte{" "}
              <span className="text-blue-900">
                {typeUtilisateur === 'patient' ? 'Patient' : typeUtilisateur === 'medecin' ? 'Médecin' : 'Admin'}
              </span>
            </h2>
            <p className="text-gray-600 mt-2">Commençons par remplir ces informations</p>
          </div>

          {error && <div className="mb-4 p-3 bg-red-100 text-red-700 rounded-md">{error}</div>}
          {success && <div className="mb-4 p-3 bg-green-100 text-green-700 rounded-md">Inscription réussie! Redirection en cours...</div>}

          <div className="flex mb-6 border-b border-gray-200">
            {['patient', 'medecin', 'admin'].map(type => (
              <button
                key={type}
                type="button"
                onClick={() => changerTypeUtilisateur(type)}
                className={`flex-1 py-2 font-medium ${typeUtilisateur === type ? 'text-blue-900 border-b-2 border-blue-900' : 'text-gray-500'}`}
              >
                {type.charAt(0).toUpperCase() + type.slice(1)}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="grid grid-cols-2 gap-4">
              {['prenom', 'nom'].map((field, i) => (
                <div key={i}>
                  <label htmlFor={field} className="block text-sm font-medium text-gray-700">
                    {field === 'prenom' ? 'Prénom' : 'Nom'}
                  </label>
                  <input
                    id={field}
                    name={field}
                    type="text"
                    value={formData[field]}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
                    required
                  />
                </div>
              ))}
            </div>

            {typeUtilisateur === 'patient' ? (
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="telephone" className="block text-sm font-medium text-gray-700">Téléphone</label>
                    <input
                      id="telephone"
                      name="telephone"
                      type="tel"
                      value={formData.telephone}
                      onChange={handleInputChange}
                      placeholder="+216 12 345 678"
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
                      required
                      pattern="\+?[0-9\s]{8,}"
                    />
                  </div>
                  <div>
                    <label htmlFor="dateNaissance" className="block text-sm font-medium text-gray-700">Date de naissance</label>
                    <input
                      id="dateNaissance"
                      name="dateNaissance"
                      type="date"
                      value={formData.dateNaissance}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
                      required
                    />
                  </div>
                </div>
              </>
            ) : (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email {typeUtilisateur === 'medecin' ? 'professionnel' : ''}</label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="exemple@domain.com"
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
                    required
                  />
                </div>
              </div>
            )}

            {typeUtilisateur === 'medecin' && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label htmlFor="specialite" className="block text-sm font-medium text-gray-700">Spécialité</label>
                  <select
                    id="specialite"
                    name="specialite"
                    value={formData.specialite}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
                    required
                  >
                    <option value="">Sélectionnez une spécialité</option>
                    {specialites.map((specialite, index) => (
                      <option key={index} value={specialite}>{specialite}</option>
                    ))}
                  </select>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-4">
              {['motDePasse', 'confirmerMotDePasse'].map((field, i) => (
                <div key={i}>
                  <label htmlFor={field} className="block text-sm font-medium text-gray-700">
                    {field === 'motDePasse' ? 'Mot de passe' : 'Confirmer le mot de passe'}
                  </label>
                  <input
                    id={field}
                    name={field}
                    type="password"
                    value={formData[field]}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-900"
                    required
                  />
                </div>
              ))}
            </div>

            <div className="mt-4 flex justify-center">
              <button
                type="submit"
                className="bg-blue-900 text-white px-20 py-2 rounded-md shadow-md hover:bg-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-900"
                disabled={loading}
              >
                {loading ? 'Chargement...' : 'S\'inscrire'}
              </button>
            </div>
          </form>

          <div className="text-center mt-6">
            <p className="text-sm">
              Déjà un compte ? <Link to="/se_connecter" className="text-blue-900">Se connecter</Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Inscrire;
