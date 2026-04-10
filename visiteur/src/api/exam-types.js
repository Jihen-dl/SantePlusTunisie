import axios from "axios";
import { useEffect, useState } from "react";

const ExamTypeSelect = () => {
  const [examTypes, setExamTypes] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchExamTypes = async () => {
      try {
        const response = await axios.get("/api/exam-types");
        setExamTypes(response.data);
      } catch (err) {
        setError("Erreur lors du chargement des types d'examen");
      }
    };
    fetchExamTypes();
  }, []);

  return (
    <div>
      {error && <p>{error}</p>}
      <select>
        <option value="">Sélectionner un type d'examen</option>
        {examTypes.map((exam) => (
          <option key={exam._id} value={exam._id}>
            {exam.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ExamTypeSelect;
