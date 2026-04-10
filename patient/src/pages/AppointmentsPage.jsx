import { useState } from "react";
import AppointmentCard from "../components/appoitment-card/AppointmentCard";

import { useFetchData } from "../hooks/useFetchData"; // ou sans accolades si export par défaut
import { ToastContainer } from "react-toastify";

function AppointmentsPage() {
    const [success, setSuccess] = useState(false);
    const { loading, error, data } = useFetchData("/appointment/user", [success], true);
    
    return (
        <div className="p-4 mt-10">
            <ToastContainer />
            <h1 className="text-3xl font-bold mb-6 text-red-500">Mes Rendez-vous</h1>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {loading && (
                    <div className="col-span-full text-center py-8">
                        <p>Chargement des rendez-vous...</p>
                    </div>
                )}
                
                {error && (
                    <div className="col-span-full text-red-500 text-center py-8">
                        <p>Erreur : {error}</p>
                    </div>
                )}
                
                {data?.data?.length > 0 ? (
                    data.data.map((appointment) => (
                        <AppointmentCard 
                            key={appointment.id} 
                            data={appointment}
                            setSuccess={setSuccess}
                            className="hover:shadow-lg transition-shadow"
                        />
                    ))
                ) : (
                    !loading && !error && (
                        <div className="col-span-full text-center py-8">
                            <p>Aucun rendez-vous trouvé.</p>
                        </div>
                    )
                )}
            </div>
        </div>
    );
}

export default AppointmentsPage;