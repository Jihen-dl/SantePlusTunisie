import axios from "axios";
 
const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

// Création d'une instance d'Axios
const API = axios.create({
  baseURL: API_BASE_URL,
});

// Intercepteur pour ajouter automatiquement le token
API.interceptors.request.use((req) => {
  const storedAuth = localStorage.getItem("auth");
  if (storedAuth) {
    const parsedAuth = JSON.parse(storedAuth);
    if (parsedAuth.token) {
      req.headers.Authorization = `Bearer ${parsedAuth.token}`;
    }
  }
  return req;
});


const apiService = {
  post: async (path, data = true) => {
    try {
      const response = await API.post(`/${path}`, data);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message || "Erreur POST";
    }
  },

  put: async (path, id, data) => {
    try {
      const response = await API.put(`/${path}/${id}`, data);
      return response.data;
    } catch (error) {
      throw error.response?.data || "Erreur PUT";
    }
  },

  delete: async (path, id) => {
    try {
      const response = await API.delete(`/${path}/${id}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || "Erreur DELETE";
    }
  },

  get: async (path) => {
    try {
      const response = await API.get(`/${path}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || "Erreur GET";
    }
  },
};

export default apiService;
