import ExaminationCard from '../components/ExamCard';
// Correction la plus probable
import { useFetchData } from "../hooks/useFetchData"; // Sans accolades
function PageExamens() {

  const { loading, error, data } = useFetchData("/examen/patient", [], true);
  

  return (
    <div className='flex flex-wrap gap-8 justify-center p-8'>
      {loading && <p>Chargement...</p>}
      {error && <p>Erreur : {error}</p>}
      {data && data.data.length > 0 ? (
        data.data.map((exam) => (
          <ExaminationCard key={exam._id} data={exam} />
        ))
      ) : (
        <p>Aucun examen trouvé.</p>
      )}
    </div>
  );
}

export default PageExamens;
