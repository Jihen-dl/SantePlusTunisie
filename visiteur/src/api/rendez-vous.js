import axios from "axios";
import { useEffect, useState } from "react";

const RendezVousList = () => {
  const [rendezVous, setRendezVous] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchRendezVous = async () => {
      try {
        const response = await axios.get("/api/rendez-vous");
        setRendezVous(response.data);
      } catch (err) {
        setError("Erreur lors du chargement des rendez-vous");
      }
    };
    fetchRendezVous();
  }, []);

  return (
    <div>
      {error && <p>{error}</p>}
      <ul>
        {rendezVous.map((rendezvous) => (
          <li key={rendezvous._id}>
            {rendezvous.fullName} - {rendezvous.date} {rendezvous.time}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default RendezVousList;
