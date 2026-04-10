import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const DoctorDetail = () => {
  const { id } = useParams();
  const [doctor, setDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchDoctorDetail = async () => {
      try {
        const response = await axios.get(`http://localhost:3091/api/doctor/${id}`);
        
        if (!response.data) {
          throw new Error('Aucune donnée disponible');
        }
        
        setDoctor(response.data);
        setError(null);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDoctorDetail();
  }, [id]);

  if (loading) {
    return (
      <div className="loading-container">
        <p>Chargement des détails du médecin...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <p style={{ color: 'red' }}>Erreur : {error}</p>
      </div>
    );
  }

  return (
    <div className="doctor-detail-container">
      <h2>Détails du Médecin</h2>
      {doctor ? (
        <div className="doctor-info">
          <img
            src={`http://localhost:3091/picture/doctors/${doctor.picture}`}
            alt={`Dr. ${doctor.name}`}
            className="doctor-image"
          />
          <div className="doctor-details">
            <h3>{doctor.name}</h3>
            <p><strong>Spécialité:</strong> {doctor.specialty}</p>
            <p><strong>Lieu:</strong> {doctor.location}</p>
            <p><strong>Description:</strong> {doctor.description}</p>
            <p><strong>Expérience:</strong> {doctor.experience}</p>
            {doctor.availability && (
              <p><strong>Disponibilité:</strong> {doctor.availability}</p>
            )}
          </div>
        </div>
      ) : (
        <p>Aucun détail trouvé pour ce médecin.</p>
      )}
    </div>
  );
};

export default DoctorDetail;