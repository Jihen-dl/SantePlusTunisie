import React, { useState, useEffect } from 'react';
import { FaUser, FaPhone, FaEnvelope, FaVenusMars, FaBriefcaseMedical } from 'react-icons/fa';
import { MdBloodtype, MdMonitorHeart, MdOutlineWaterDrop, MdOutlineFitnessCenter } from 'react-icons/md';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import axios from 'axios';
import Modal from '../components/Modal/EditRdvModal';
import { useAuthContext } from "../hooks/useAuthContext";
import { useFetchData } from "../hooks/useFetchData";
import { toast, ToastContainer } from 'react-toastify';
import apiService from '../api/ApiService';

const InfoItem = ({ icon, label, value }) => (
  <div className="flex items-center gap-3 text-white">
    <div className="text-xl text-white">{icon}</div>
    <div>
      <div className="text-lg font-bold">{label}</div>
      <div className="text-sm font-medium">{value}</div>
    </div>
  </div>
);

const DashboardPatient = () => {
  const {auth} = useAuthContext();
  if(!auth) {
    return <div className="text-center text-red-500">Vous devez être connecté pour accéder à cette page.</div>;
  }
  const [success, setSuccess] = useState(false);
  const {data} = useFetchData("/appointment/user",[success],true);
  const {data:rdv} = useFetchData("/rdv/user",[success],true);
  console.log("zekl,d",data);
  const [isModalOpen, setModalOpen] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState(null);
  const [appointments, setAppointments] = useState([
    { id: 1, doctor: 'Dr. Khaled', date: '2025-05-10', time: '10:00', status: 'Prévu' },
    { id: 2, doctor: 'Dr. Sara', date: '2025-05-12', time: '14:30', status: 'Prévu' },
    { id: 3, doctor: 'Dr. Nabil', date: '2025-05-15', time: '09:00', status: 'Prévu' },
  ]);
  const [rapports, setRapports] = useState([]);

  





  const handleOpenModal = (appointment) => {
    setSelectedAppointment(appointment);
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setSelectedAppointment(null);
  };

  const handleModifyAppointment = (updatedAppointment) => {
    const updatedAppointments = appointments.map((appointment) =>
      appointment.id === updatedAppointment.id ? updatedAppointment : appointment
    );
    setAppointments(updatedAppointments);
    handleCloseModal();
  };

  const handleDownloadPDF = (url, filename) => {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
  };

  const handleCancelAppointment = async(id) => {
    try {
      await apiService.put("appointment/cancel", id, { status: "cancelled" }, true);
      setSuccess(Date.now());
      toast.success("Votre rendez-vous a été annulé avec succès.");
      
    } catch (error) {
      toast.error("Une erreur s'est produite lors de l'annulation du rendez-vous.");
      console.log(error);
    }

  };
  const handleRDAppointment = async(id) => {
    try {
      await apiService.put("rdv/cancel", id, { status: "cancelled" }, true);
      setSuccess(Date.now());
      toast.success("Votre rendez-vous a été annulé avec succès.");
      
    } catch (error) {
      toast.error("Une erreur s'est produite lors de l'annulation du rendez-vous.");
      console.log(error);
    }

  };

  return (
    <div className="p-6  bg-gray-100 min-h-screen">
      <ToastContainer />

      {/* Informations personnelles */}
      <div className="mt-10 bg-blue-800 p-6 rounded-2xl shadow-lg mb-8">
        <h2 className="text-xl font-bold mb-4 text-white">Informations personnelles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 ">
          <InfoItem icon={<FaUser />} label="Nom" value={auth.user.firstName} />
          <InfoItem icon={<FaVenusMars />} label="Genre" value={auth.user.sex} />
          <InfoItem icon={<FaPhone />} label="Téléphone" value={auth.user.phone} />
          <InfoItem icon={<FaEnvelope />} label="Email" value={auth.user.email} />
        </div>
      </div>

      <h1 className="text-3xl font-bold mb-6 text-gray-900">Planning de votre journée</h1>


      {/* Rendez-vous */}
      <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Mes Rendez-vous</h2>
        <table className="w-full text-sm text-left mt-4 border border-gray-200 rounded-lg overflow-hidden">
          <thead className="bg-gray-100 text-blue-700 text-lg">
            <tr>
              <th className="px-4 py-2">#</th>
              <th className="px-4 py-2">Médecin</th>
              <th className="px-4 py-2">Date</th>
              <th className="px-4 py-2">Durée</th>
              <th className="px-4 py-2">Status</th>
              <th className="px-4 py-2">Actions</th>
            </tr>
          </thead>
          {data && (
            <tbody className="divide-y divide-gray-200">
              {data.data.map((appointment, index) => (
                <tr key={appointment._id} className="hover:bg-gray-50 transition">
                  <td className="px-4 py-3">{index + 1}</td>
                  <td className="px-4 py-3 font-medium">
                    {appointment.doctor.firstName} {appointment.doctor.lastName}
                  </td>
                  <td className="px-4 py-3">{appointment.appointmentDate}</td>
                  <td className="px-4 py-3">{appointment.duration}</td>
                  <td className="px-4 py-3">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        appointment.status === "confirmed"
                          ? "bg-green-100 text-green-600"
                          : appointment.status === "pending"
                          ? "bg-yellow-100 text-yellow-600"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {appointment.status}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    {appointment.status !== "cancelled" && (
                      <button
                        onClick={() => handleCancelAppointment(appointment._id)}
                        className="bg-red-500 text-white px-4 py-1 rounded-full hover:bg-red-600 text-xs"
                      >
                        Annuler
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          )}
        </table>

      </div>
      <div className="bg-white p-6 rounded-2xl shadow-lg mb-8">
        <h2 className="text-2xl font-bold text-gray-900">Mes Rendez-vous avec radiologues</h2>
        <table className="w-full text-sm mt-4 border border-gray-200 shadow-sm rounded-lg overflow-hidden">
  <thead className="bg-gray-100 text-blue-700 text-lg">
    <tr>
      <th className="px-4 py-3 text-left">#</th>
      <th className="px-4 py-3 text-left">Médecin</th>
      <th className="px-4 py-3 text-center">Date</th>
      <th className="px-4 py-3 ">Durée</th>
      <th className="px-4 py-3 text-left">Status</th>
      <th className="px-4 py-3 text-left">Actions</th>
    </tr>
  </thead>
  {rdv && (
    <tbody className="bg-white divide-y divide-gray-200">
      {rdv.data.map((appointment, index) => (
        <tr key={appointment._id} className="hover:bg-gray-50 transition-colors">
          <td className="px-4 py-3">{index + 1}</td>
          <td className="px-4 py-3">
            {appointment.doctor.firstName} {appointment.doctor.lastName}
          </td>
          <td className="px-4 py-3 text-center">{appointment.appointmentDate}</td>
          <td className="px-4 py-3 text-center">{appointment.duration}</td>
          <td className="px-4 py-3">
            <span className={`px-2 py-1 rounded-full text-xs font-medium 
              ${appointment.status === "confirmed" ? "bg-green-100 text-green-700" : 
                appointment.status === "pending" ? "bg-yellow-100 text-yellow-700" : 
                "bg-red-100 text-red-700"}`}>
              {appointment.status}
            </span>
          </td>
          <td className="px-4 py-3">
            {appointment.status !== "cancelled" && (
              <button
                onClick={() => handleRDAppointment(appointment._id)}
                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
              >
                Annuler
              </button>
            )}
          </td>
        </tr>
      ))}
    </tbody>
  )}
</table>

      </div>

      {/* Modal de modification de rendez-vous */}
      {isModalOpen && selectedAppointment && (
        <Modal
          handleClose={handleCloseModal}
          text={`Modifier le rendez-vous avec ${selectedAppointment.doctor}`}
          handleConfirm={() => handleModifyAppointment(selectedAppointment)}
          type="dropIn"
          loading={false}
        >
          <div className="space-y-4">
            <input
              type="date"
              className="w-full p-2 border rounded"
              value={selectedAppointment.date}
              onChange={(e) => setSelectedAppointment({ ...selectedAppointment, date: e.target.value })}
            />
            <input
              type="time"
              className="w-full p-2 border rounded"
              value={selectedAppointment.time}
              onChange={(e) => setSelectedAppointment({ ...selectedAppointment, time: e.target.value })}
            />
          </div>
        </Modal>
      )}

 
    </div>
  );
};

export default DashboardPatient;
