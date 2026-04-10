import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Center from '../../Component/center/Center';

const DoctorList = () => {
  const [centers, setCenters] = useState([]);
  const API_URL = import.meta.env.VITE_API_URL; 
  useEffect(() => {
    const fetchCenters = async () => {
      try {
        const response = await axios.get(`${API_URL}/center`);
        if (response.data.success) {
          setCenters(response.data.data);
        } else {
          console.error('Failed to fetch centers');
        }
      } catch (error) {
        console.error('Error fetching centers:', error);
      }
    };

    fetchCenters();
  }, []);

  return (
    <div className="flex flex-wrap mt-44 gap-4 justify-center">
      {centers.map((center) => (
        <Center key={center._id} data={center} />
      ))}
    </div>
  );
};

export default DoctorList;
