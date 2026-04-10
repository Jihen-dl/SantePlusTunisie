import { useState } from 'react';
import Center from "../components/center/Center";
import {
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  CircularProgress,
} from '@mui/material';
import { useFetchData } from '../hooks/useFetchData';

const gouvernorats = [
  "Tunis", "Ariana", "Ben Arous", "Manouba", "Nabeul", "Zaghouan", "Bizerte", "Beja",
  "Jendouba", "Kef", "Siliana", "Sousse", "Monastir", "Mahdia", "Sfax", "Kairouan",
  "Kasserine", "Sidi Bouzid", "Gabès", "Médenine", "Tataouine", "Gafsa", "Tozeur", "Kebili"
];

function Centers() {
  const [gouvernoratSelectionne, setGouvernoratSelectionne] = useState('');
  const { data, loading, error } = useFetchData('/center');

  const handleGovernorateChange = (event) => {
    setGouvernoratSelectionne(event.target.value);
  };

  // Filter centers based on selected governorate
  const filteredCenters = data?.data?.filter(center => {
    if (!gouvernoratSelectionne) return true;
    return center.governorate === gouvernoratSelectionne;
  }) || [];

  return (
    <div className="flex flex-col gap-10 p-5">
      {/* Filtre gouvernorat */}
      <FormControl className="bg-white shadow-md rounded-lg" sx={{ width: 300 }}>
        <InputLabel id="governorate-select-label">Gouvernorat</InputLabel>
        <Select
          labelId="governorate-select-label"
          id="governorate-select"
          value={gouvernoratSelectionne}
          label="Gouvernorat"
          onChange={handleGovernorateChange}
          className="rounded-lg"
        >
          <MenuItem value="">Tous les gouvernorats</MenuItem>
          {gouvernorats.map((gov) => (
            <MenuItem key={gov} value={gov}>{gov}</MenuItem>
          ))}
        </Select>
      </FormControl>

      {/* Affichage des centres */}
      <div className="flex flex-wrap gap-6 justify-start">
        {loading && (
          <div className="flex justify-center w-full">
            <CircularProgress />
          </div>
        )}

        {error && (
          <div className="text-red-500 text-center w-full">
            <p>Erreur de chargement : {error}</p>
          </div>
        )}

        {!loading && filteredCenters.length === 0 && (
          <div className="text-center w-full text-gray-600">
            <p>Aucun centre trouvé.</p>
          </div>
        )}

        {filteredCenters.map((center) =>
          center && center.openTime ? (
            <Center key={center._id || center.id} data={center} />
          ) : (
            <div key={center._id || center.id} className="w-full text-center text-gray-500">
              <p>Centre sans informations complètes.</p>
            </div>
          )
        )}
      </div>
    </div>
  );
}

export default Centers;