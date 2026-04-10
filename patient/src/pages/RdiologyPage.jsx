import RadiologyReportCard from "../components/RadiologyReportCard";
import { useAuthContext } from "../hooks/useAuthContext";
import { useFetchData } from "../hooks/useFetchData";

function RadiologyPage() {
  const {auth} = useAuthContext();
  if(!auth) {
    return <div className="text-center text-red-500">Vous devez être connecté pour accéder à cette page.</div>;
  }
  const { loading, error, data } = useFetchData("/rdg/patient/"+auth.user._id, [], true);
  return (
    <div className='flex flex-wrap gap-y-10 gap-x-5'>
        {loading && <p>Chargement...</p>}
        {error && <p>Erreur : {error}</p>}
        {data && data.data.length > 0 ? (
            data.data.map((exam) => (
                <RadiologyReportCard key={exam._id} data={exam} />
            ))
        ) : (
            <p>Aucun examen trouvé.</p>
        )}
    </div>
  );
}

export default RadiologyPage;
