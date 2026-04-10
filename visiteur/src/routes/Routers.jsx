import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Accueil from '../Pages/Accueil/Accueil';
import Medecins from '../Pages/Medecin/Medecins';
import MedecinDetails from '../Pages/Medecin/DoctorDetail';
import Contact from '../Pages/Contact';
import Services from '../Pages/Services';
import SeConnecter from '../Pages/se_connecter';
import VerifierRendezVous from '../Pages/Vérifier mon rendez-vous';
import ConfirmationRendezVous from '../Pages/ConfirmationRendezVous';

const Routers = () => {
  return (
    <Routes>
      <Route path="/" element={<Accueil />} /> {/* Correction ici */}
      <Route path="/medecins" element={<Medecins />} />
      <Route path="/medecins/:id" element={<MedecinDetails />} /> {/* Chemin cohérent */}
      
      <Route path="/contact" element={<Contact />} />
      <Route path="/services" element={<Services />} />
      <Route path="/se-connecter" element={<SeConnecter />} /> {/* Format URL standard */}
      <Route path="/verifier-rendez-vous" element={<VerifierRendezVous />} /> {/* Plus clair */}
      <Route path="/confirmation-rendez-vous" element={<ConfirmationRendezVous />} />
      
      {/* Route pour les URLs non trouvées */}
      <Route path="*" element={<div>Page non trouvée</div>} />
    </Routes>
  );
};

export default Routers;