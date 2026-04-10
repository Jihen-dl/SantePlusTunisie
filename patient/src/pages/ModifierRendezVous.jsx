import React, { useEffect, useState } from 'react';
import { useParams, useHistory } from 'react-router-dom';
import axios from 'axios';

const ModifierRendezVous = () => {
  const { id } = useParams();
  const [rendezvous, setRendezvous] = useState(null);
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const history = useHistory();

  useEffect(() => {
    // Récupérer les détails du rendez-vous à modifier
    axios.get(`/api/rendezvous/${id}`)
      .then(response => {
        setRendezvous(response.data);
        setDate(response.data.date);
        setDescription(response.data.description);
      })
      .catch(error => console.error('Erreur lors de la récupération du rendez-vous', error));
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedRdv = { date, description };
    axios.put(`/api/rendezvous/${id}`, updatedRdv)
      .then(() => {
        alert('Rendez-vous mis à jour');
        history.push('/mes-rendezvous'); // Redirige l'utilisateur vers la liste des rendez-vous
      })
      .catch(error => console.error('Erreur lors de la mise à jour', error));
  };

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">Modifier le rendez-vous</h1>

      {rendezvous ? (
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-lg">
          <div className="mb-4">
            <label className="block text-gray-700">Date</label>
            <input
              type="datetime-local"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1 p-2 w-full border border-gray-300 rounded-md"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-gray-700">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="mt-1 p-2 w-full border border-gray-300 rounded-md"
              required
            />
          </div>
          <button
            type="submit"
            className="bg-blue-500 text-white py-2 px-4 rounded-md"
          >
            Sauvegarder les modifications
          </button>
        </form>
      ) : (
        <p>Chargement...</p>
      )}
    </div>
  );
};

export default ModifierRendezVous;
