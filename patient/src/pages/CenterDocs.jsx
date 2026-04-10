import { useParams } from "react-router-dom";
import Calendar from "../components/Calendar";
import Doctor from "../components/Doctor";
import CenterBanner from "../components/doctor-banner/CetnerBanner";
import { useFetchData } from "../hooks/useFetchData";

function CenterDocs() {
  const { id } = useParams();

  // Récupération des médecins du centre
  const { data, loading, error } = useFetchData(`/doctor/centers/${id}`);

  // Récupération des infos du centre
  const {
    data: center,
    loading: loadingCenter,
    error: errorCenter,
  } = useFetchData(`/center/${id}`);

  return (
    <div className="p-4">
      {/* Affichage de la bannière du centre */}
      {loadingCenter && <p>Chargement du centre...</p>}
      {errorCenter && <p className="text-red-600">Erreur : {errorCenter}</p>}
      {center && <CenterBanner center={center.data} />}

      {/* Titre */}
      <h1 className="text-2xl font-bold mt-6 mb-4">
        Médecins associés à ce centre
      </h1>

      {/* Liste des médecins */}
      <div className="flex flex-wrap gap-6 justify-start">
        {loading && <p>Chargement des médecins...</p>}
        {error && <p className="text-red-600">Erreur : {error}</p>}

        {data && data.data.length > 0 ? (
          data.data.map((doctor) => (
            <Doctor key={doctor._id} data={doctor} showCenter={false} />
          ))
        ) : (
          !loading && <p>Aucun médecin trouvé.</p>
        )}
      </div>
    </div>
  );
}

export default CenterDocs;
