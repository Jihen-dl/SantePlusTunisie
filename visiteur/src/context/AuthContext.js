import React, { createContext, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/exam-types";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [patient, setPatient] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const verifyToken = async () => {
      if (token) {
        try {
          api.defaults.headers.common["Authorization"] = `Bearer ${token}`;
          const res = await api.get("/api/patients/profile");
          setPatient(res.data);
          setIsAuthenticated(true);
        } catch (err) {
          logout();
        }
      }
      setLoading(false);
    };

    verifyToken();
  }, [token]);

  const login = async (email, password) => {
    try {
      const res = await api.post("/api/patients/login", { email, password });
      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
      setIsAuthenticated(true);
      navigate("/patient/dashboard");
    } catch (err) {
      throw err.response.data.message || "Login failed";
    }
  };

  const register = async (patientData) => {
    try {
      const res = await api.post("/api/patients/register", patientData);
      localStorage.setItem("token", res.data.token);
      setToken(res.data.token);
      setIsAuthenticated(true);
      navigate("/patient/dashboard");
    } catch (err) {
      throw err.response.data.message || "Registration failed";
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
    setPatient(null);
    setIsAuthenticated(false);
    delete api.defaults.headers.common["Authorization"];
    navigate("/login");
  };

  return (
    <AuthContext.Provider
      value={{
        patient,
        isAuthenticated,
        loading,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
