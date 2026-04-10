import { Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import SeConnecter from "./Pages/se_connecter";
import Accueil from "./Pages/Accueil/Accueil";
import NavBar from "./Component/Header/NavBar";
import Service from "./Pages/Service";
import Cardiologist from "./Pages/cardiologist";
import Radiologie from "./Pages/radiologie";
import Scanner from "./Pages/Scanner";
import Contact from "./Pages/Contact";
import Footer from "./Component/Footer/Footer";
import Inscrire from "./Pages/inscrire";
import RendezVous from "./Pages/RendezVous";
import Medecins from "./Pages/Medecin/doctor";
import DoctorDetail from "./Pages/Medecin/DoctorDetail";



function App() {
  const location = useLocation();

  const hideNavAndFooterRoutes = [
    '/se_connecter', 
    '/inscrire'
  ];

  const shouldShowNavAndFooter = !hideNavAndFooterRoutes
    .some(path => location.pathname.toLowerCase() === path.toLowerCase());

  return (
    <div className="App">
      {shouldShowNavAndFooter && <NavBar />}

      <div className="main">
        <Routes>
          {/* Route racine corrigée */}
          <Route path="/" element={<Accueil />} />
          
          {/* Routes publiques */}
          <Route path="/acceuil" element={<Accueil />} />
          <Route path="/inscrire" element={<Inscrire />} />
          <Route path="/service" element={<Service />} />
          <Route path="/cardiologie" element={<Cardiologist />} />
          <Route path="/radiologie" element={<Radiologie />} />
          <Route path="/scanner" element={<Scanner />} />
          <Route path="/rendezvous" element={<RendezVous />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/medecins" element={<Medecins />} />
          <Route path="/se_connecter" element={<SeConnecter />} />
          <Route path="/medecins/:id" element={<DoctorDetail />} />

          {/* Route 404 */}
          <Route path="*" element={<div>Page non trouvée</div>} />
        </Routes>
      </div>

      {shouldShowNavAndFooter && <Footer />}
    </div>
  );
}

export default App;