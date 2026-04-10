import { useState } from 'react';
import { MapPin, User, X, ZoomIn } from 'lucide-react';

export default function CarteRapportRadiologie({ data }) {
  const [selectedImage, setSelectedImage] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  if (!data) {
    return (
      <div style={{width: "32%"}} className="bg-white rounded-lg shadow-md p-6">
        <p className="text-gray-500">Aucune donnée disponible</p>
      </div>
    );
  }

  // Extract data from the passed object
  const { examen, patient, appointment, radiologist, images, notes } = data;
  
  // Get base URL from environment variable
  const baseUrl = import.meta.env.VITE_UPLOADS_DIR || 'http://localhost:5000/';
  
  // Format the date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Get radiology types as a string
  const radiologyTypes = examen?.radiologyTypes?.join(', ') || 'Non spécifié';

  // Handle image click
  const handleImageClick = (image) => {
    setSelectedImage(image);
    setIsModalOpen(true);
  };

  // Close modal
  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedImage(null);
  };

  console.log("Données du rapport :", data);

  return (
    <>
      <div style={{width: "32%"}} className="bg-white rounded-lg shadow-md p-6">
        {/* Badge de confirmation */}
        <div className="flex items-center mb-5">
          <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center mr-2">
            <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <span className="text-green-500 font-medium">Votre rapport de radiologie est prêt</span>
        </div>

        {/* Titre principal */}
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Rapport de Radiologie
        </h1>
        
        {/* Type d'examen et date */}
        <div className="mb-4">
          <p className="text-gray-600 font-medium">{radiologyTypes}</p>
          <p className="text-sm text-gray-500">
            {appointment?.appointmentDate && formatDate(appointment.appointmentDate)}
          </p>
        </div>

        {/* Patient */}
        <div className="mb-4">
          <p className="text-sm text-gray-500">Patient:</p>
          <p className="font-medium text-gray-800">
            {patient?.firstName} {patient?.lastName}
          </p>
        </div>

        {/* Avec le Radiologue */}
        <div className="flex items-center mb-5">
          <div className="w-10 h-10 rounded-full bg-gray-300 mr-3 flex items-center justify-center text-gray-500">
            <User className="w-6 h-6" />
          </div>
          <span className="text-gray-600">
            avec Dr. {radiologist?.firstName} {radiologist?.lastName}
          </span>
        </div>

        {/* Diagnostic */}
        {examen?.diagnosis && (
          <div className="mb-4">
            <p className="text-sm text-gray-500">Diagnostic:</p>
            <p className="text-gray-800">{examen.diagnosis}</p>
          </div>
        )}

        {/* Images Section */}
        {images && images.length > 0 && (
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <p className="text-sm font-medium text-gray-700">
                Images ({images.length})
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {images.map((image, index) => (
                <div
                  key={image._id || index}
                  className="relative group cursor-pointer rounded-lg overflow-hidden border border-gray-200 hover:border-blue-300 transition-colors"
                  onClick={() => handleImageClick(image)}
                >
                  <img
                    src={`${baseUrl}${image.url}`}
                    alt={image.description || `Image ${index + 1}`}
                    className="w-full h-24 object-cover group-hover:scale-105 transition-transform duration-200"
                    onError={(e) => {
                      e.target.src = '/api/placeholder/150/96';
                    }}
                  />
                  <div className="absolute inset-0 bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-200 flex items-center justify-center">
                    <ZoomIn className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-200" />
                  </div>
                  
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Notes */}
        {notes && (
          <div className="mb-6">
            <p className="text-sm text-gray-500">Notes:</p>
            <p className="text-gray-800 text-sm">{notes}</p>
          </div>
        )}

        {/* Bouton d'action */}
        <button className="w-full text-blue-500 border border-blue-500 rounded-md py-3 px-4 text-center font-medium hover:bg-blue-50 transition-colors">
          Voir le rapport complet
        </button>
      </div>

      {/* Modal for full-size image */}
      {isModalOpen && selectedImage && (
        <div style={{background:"#00000050"}} className="fixed inset-0  z-[10000] flex items-center justify-center p-4">
          <div className="relative bg-white rounded-lg max-w-4xl max-h-full overflow-hidden">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-4 border-b border-gray-200">
              <div>
                <h3 className="text-lg font-semibold text-gray-800">
                  Image de Radiologie
                </h3>
                {selectedImage.description && (
                  <p className="text-sm text-gray-600 mt-1">
                    {selectedImage.description}
                  </p>
                )}
              </div>
              <button
                onClick={closeModal}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors"
              >
                <X className="w-5 h-5 text-gray-500" />
              </button>
            </div>
            
            {/* Modal Body */}
            <div className="p-4">
              <img
                src={`${baseUrl}${selectedImage.url}`}
                alt={selectedImage.description || 'Image de radiologie'}
                className="max-w-full max-h-96 mx-auto object-contain"
                onError={(e) => {
                  e.target.src = '/api/placeholder/800/600';
                }}
              />
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-gray-200 bg-gray-50">
              <div className="flex justify-between items-center text-sm text-gray-600">
                <span>Patient: {patient?.firstName} {patient?.lastName}</span>
                <span>Dr. {radiologist?.firstName} {radiologist?.lastName}</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}