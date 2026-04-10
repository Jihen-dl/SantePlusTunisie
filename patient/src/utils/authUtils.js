export const getUserDataFromBackend = async () => {
    // Fonction pour récupérer les données utilisateur depuis le backend
    const response = await fetch('/api/user');
    const data = await response.json();
    return data;
  };
  