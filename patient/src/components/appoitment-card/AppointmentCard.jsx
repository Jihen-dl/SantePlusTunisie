import { MapPin, Calendar } from "lucide-react";
import { FaCircleCheck } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { formatAppointmentDate } from "../../utils/functions";
import apiService from "../../api/ApiService";
import { toast, ToastContainer } from "react-toastify";

function AppointmentCard({ data,setSuccess }) {
  
  const statusColorMap = {
    pending: "text-yellow-500",
    confirmed: "text-green-600",
    cancelled: "text-red-500",
    completed: "text-blue-500",
    ongoing: "text-purple-500",
    missed: "text-red-500 line-through",
    requested: "text-orange-500",
  };
  const statusMessageMap = {
    pending: "Veuillez attendre la confirmation.",
    confirmed: "Veuillez arriver 10 minutes avant votre rendez-vous.",
    cancelled: "Aucune action supplémentaire n'est requise.",
    completed: "",
    ongoing: "Votre rendez-vous est actuellement en cours.",
    missed: "Veuillez nous contacter pour reprogrammer.",
    requested: "Veuillez attendre une réponse de la clinique.",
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
  return (
<div className="bg-white border border-blue-500 text-blue-600 rounded-xl shadow-lg py-6 px-10 hover:scale-105 transform transition-transform duration-300">




      {/* Bannière de confirmation */}
      {data.status === "confirmed" && (
        <div className="flex items-center mb-6">
          <FaCircleCheck className="text-green-500 mr-2" />
          <span className="text-green-500 font-medium">
            Votre rendez-vous est confirmé
          </span>
        </div>
      )}

      {/* Titre du rendez-vous */}
      <h1 className="text-xl font-bold text-blue-900 mb-4">
        Rendez-vous programmé
      </h1>

      {/* Informations sur la personne */}
      <div className=" flex items-center mb-6">
        <div className="w-10 h-10 rounded-full bg-gray-300 mr-3 overflow-hidden flex-shrink-0">
          <img
            src={import.meta.env.VITE_UPLOADS_DIR + data.doctor.img}
            alt={data.doctor.name}
            className="w-full h-full object-cover"
          />
        </div>
        <span className="text-gray-600">
          avec {data.doctor.firstName} {data.doctor.lastName}
        </span>
      </div>
      <p className="!mb-6">
        votre rendez-vous avec {data.doctor.firstName} {data.doctor.lastName} est{" "}
        <i>
          <strong className={statusColorMap[data.status] || "text-black"}>
            {data.status}
          </strong>
        </i>
        . {statusMessageMap[data.status] || ""} {data.status === "completed" && (<span>consultez votre <Link to="/exams" className="text-blue-500">rapport</Link></span>)}
      </p>

      {/* Lieu */}
      <div className="flex gap-5 items-center">
        <div className="center__img w-10 h-10 rounded-md overflow-hidden">
          <img
            className="w-full h-full object-cover"
            src={import.meta.env.VITE_UPLOADS_DIR + data.center.img}
            alt={"center"}
          />
        </div>
        <div className="">
          <h2 className="font-bold text-gray-800 mb-1">{data.center.name}</h2>
          <div className="flex items-center text-xs text-blue-500">
            <MapPin size={18} className="mr-1" />
            <span>{data.center.address}</span>
          </div>
        </div>
      </div>

      {/* Date & Heure */}
      <div className="bg-gray-50 py-4 rounded-lg mb-6 flex items-start">
        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center mr-4 flex-shrink-0">
          <Calendar className="text-blue-500" size={20} />
        </div>
        <div>
          <div className="text-gray-500 text-sm mb-1">DATE & HEURE</div>
          <div className="text-gray-800 text-xs">
            {formatAppointmentDate(data.appointmentDate, data.duration)}
          </div>
        </div>
      </div>

      {/* Boutons de reprogrammation */}
      {(data.status === "pending" ||
        data.status === "confirmed" ||
        data.status === "requested") && (
        <div className="flex gap-5 mt-auto justify-between">
          <button onClick={()=>handleCancelAppointment(data._id)} className="text-white bg-red-500 border border-red-500 rounded-md py-2 px-4 text-center">
            Annuler
          </button>
        </div>
      )}
    </div>
  );
}

export default AppointmentCard;
