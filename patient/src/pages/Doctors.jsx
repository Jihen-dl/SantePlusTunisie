import { useState, useMemo } from "react";
import Doctor from "../components/Doctor";
// Correction la plus probable
import { useFetchData } from "../hooks/useFetchData"; // Sans accolades
function Medecins() {
  const { loading, error, data } = useFetchData("/doctor");
  const [searchTerm, setSearchTerm] = useState("");

  const filteredDoctors = useMemo(() => {
    if (!data?.data) return [];
    return data.data.filter((doctor) =>
      `${doctor.firstName || ''} ${doctor.lastName || ''}`
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
  }, [data, searchTerm]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <div className="mt-10 flex flex-col gap-10 p-4 ">
      {/* Recherche + Sélection */}
      <div className="flex flex-col md:flex-row items-center gap-5 justify-between">
        {/* Champ de recherche */}
        <div className="field flex input-field items-center w-full md:w-1/3 bg-white h-12 rounded-lg shadow-md">
          <i className="fa-solid fa-magnifying-glass w-10 text-center text-gray-500"></i>
          <input
            type="text"
            className="!border-0 w-full focus:outline-none px-2"
            placeholder="Rechercher un médecin (nom ou prénom)"
            value={searchTerm}
            onChange={handleSearchChange}
          />
        </div>

        {/* Bouton de recherche (optionnel) */}
    
      </div>

      {/* Liste des médecins */}
      <div className="flex flex-wrap gap-6 justify-start">
        {loading && (
          <div className="col-span-full text-center py-10 ">
            <p>Chargement des médecins...</p>
          </div>
        )}
        
        {error && (
          <div className="col-span-full text-center text-red-500 py-10">
            <p>Erreur : {error}</p>
          </div>
        )}

        {!loading && !error && filteredDoctors.length === 0 && (
          <div className="col-span-full text-center py-10">
            <p>Aucun médecin trouvé.</p>
          </div>
        )}

        {filteredDoctors.map((doctor) => (
          <Doctor 
            key={doctor.id} 
            data={doctor} 
            showCenter={true} 
            className="transition-transform hover:scale-105"
          />
        ))}
      </div>
    </div>
  );
}

export default Medecins;