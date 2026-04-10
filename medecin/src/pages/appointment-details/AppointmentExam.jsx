import { format } from "date-fns";

function AppointmentExam({ examen }) {
    console.log("oooooooooooooooo",examen)
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return format(new Date(dateString), "PPP p"); // Format: Apr 29, 2025, 6:07 PM
  };

  const handleDownloadPDF = () => {
    window.print();
  };

  return (
    <div className="bg-white dark:bg-darkmode-600 mt-5 shadow-md rounded-lg overflow-hidden w-full">
      {/* Print Styles */}
      <style jsx>{`
        @media print {
          body * {
            visibility: hidden;
          }
          
          .print-container, .print-container * {
            visibility: visible;
          }
          
          .print-container {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            background: white !important;
            box-shadow: none !important;
            border-radius: 0 !important;
            margin: 0 !important;
            padding: 20px !important;
          }
          
          .print-hide {
            display: none !important;
          }
          
          .print-header {
            background: #3b82f6 !important;
            color: white !important;
            padding: 20px !important;
            margin-bottom: 20px !important;
            border-radius: 8px !important;
          }
          
          .print-section {
            background: #f8fafc !important;
            border: 1px solid #e2e8f0 !important;
            padding: 15px !important;
            margin-bottom: 15px !important;
            border-radius: 8px !important;
            page-break-inside: avoid;
          }
          
          .print-grid {
            display: flex !important;
            flex-wrap: wrap !important;
            gap: 20px !important;
            margin-bottom: 15px !important;
          }
          
          .print-grid > div {
            flex: 1 !important;
            min-width: 250px !important;
          }
          
          .print-table {
            width: 100% !important;
            border-collapse: collapse !important;
            margin-top: 10px !important;
          }
          
          .print-table th,
          .print-table td {
            border: 1px solid #d1d5db !important;
            padding: 8px !important;
            text-align: left !important;
          }
          
          .print-table th {
            background: #f3f4f6 !important;
            font-weight: bold !important;
          }
          
          .print-tag {
            display: inline-block !important;
            background: #e5e7eb !important;
            padding: 4px 8px !important;
            border-radius: 12px !important;
            font-size: 12px !important;
            margin: 2px !important;
            border: 1px solid #d1d5db !important;
          }
          
          .print-warning {
            background: #fef3c7 !important;
            border-left: 4px solid #f59e0b !important;
            padding: 15px !important;
            margin-bottom: 15px !important;
          }
          
          h1, h2, h3 {
            color: #1f2937 !important;
            margin-bottom: 10px !important;
          }
          
          .print-image {
            max-width: 60px !important;
            max-height: 60px !important;
            border-radius: 4px !important;
          }
        }
      `}</style>

      <div className="print-container">
        {/* Download Button - Hidden in print */}
        <div className="print-hide mb-4 flex justify-end">
          <button
            onClick={handleDownloadPDF}
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-colors"
          >
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-5 w-5" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
              />
            </svg>
            Télécharger PDF
          </button>
        </div>

        {/* Header */}
        <div className="bg-primary text-white p-4 flex justify-between items-center print-header">
          <div className="flex items-center space-x-2">
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              className="h-6 w-6" 
              fill="none" 
              viewBox="0 0 24 24" 
              stroke="currentColor"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
              />
            </svg>
            <h2 className="text-lg font-bold">Examen médical</h2>
          </div>
          <span className="text-sm bg-white/20 px-3 py-1 rounded-full">
            {formatDate(examen?.dateExamen)}
          </span>
        </div>
        
        {/* Content */}
        <div className="p-5">
          {/* Patient & Doctor Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 print-grid">
            {/* Patient Info */}
            <div className="bg-light/30 dark:bg-darkmode-400/30 p-4 rounded-lg print-section">
              <h3 className=" text-blue-500 font-bold text-lg mb-3 flex items-center ">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-5 w-5 mr-2" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" 
                  />
                </svg>
                Informations sur les patients
              </h3>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Nom</p>
                  <p className="font-medium">{`${examen.patientId.firstName} ${examen.patientId.lastName}`}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Âge/Sexe</p>
                  <p className="font-medium">{`${examen.patientId.age} / ${examen.patientId.sex === 'male' ? 'M' : 'F'}`}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Téléphone</p>
                  <p className="font-medium">{examen.patientId.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Email</p>
                  <p className="font-medium truncate">{examen.patientId.email}</p>
                </div>
              </div>
            </div>
            
            {/* Doctor Info */}
            <div className="bg-light/30 dark:bg-darkmode-400/30 p-4 rounded-lg print-section">
              <h3 className="text-purple-500 font-bold text-lg mb-3 flex items-center">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-5 w-5 mr-2" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M16 4v12l-4-2-4 2V4M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" 
                  />
                </svg>
                Informations sur le médecin
              </h3>
              <div className="grid grid-cols-2 gap-2">
                  <div className="flex gap-3 items-center">
                  <div className="w-8 h-8 rounded-full overflow-hidden">
                  <img
                    className="w-full h-full object-cover print-image"
                    src={`${import.meta.env.VITE_UPLOADS_DIR || ''}${examen.doctorId.img}`}
                    alt={examen.doctorId.name}
                  />
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Nom</p>
                  <p className="font-medium">{`Dr. ${examen.doctorId.firstName} ${examen.doctorId.lastName}`}</p>
                </div>
                  </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Specialisation</p>
                  <p className="font-medium capitalize">{examen.doctorId.specialization}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Experience</p>
                  <p className="font-medium">{`${examen.doctorId.experience} années`}</p>
                </div>
                <div>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Contact</p>
                  <p className="font-medium">{examen.doctorId.contactNumber}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Medical Center Info */}
          <div className="bg-light/30 dark:bg-darkmode-400/30 p-4 rounded-lg mb-6 print-section">
            <h3 className="text-green-500 font-bold text-lg mb-3 flex items-center">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-5 w-5 mr-2" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" 
                />
              </svg>
              Centre médical
            </h3>
            <div className="flex flex-col sm:flex-row sm:justify-between gap-4">
              <div className="flex gap-5 items-center">
                  <div className="w-16 h-16 rounded-md overflow-hidden">
                  <img
                    className="w-full h-full object-cover print-image"
                    src={`${import.meta.env.VITE_UPLOADS_DIR || ''}${examen.center.img}`}
                    alt={examen.center.name}
                  />
                </div>

              <div>
                <p className="text-lg font-medium">{examen.center.name}</p>
                <p className="text-gray-500 dark:text-gray-400">{examen.center.address}</p>
                <p className="text-gray-500 dark:text-gray-400">{examen.center.governorate}</p>
              </div>
              </div>
              <div>
                <p className="text-gray-500 dark:text-gray-400 flex items-center">
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-4 w-4 mr-1" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" 
                    />
                  </svg>
                  {examen.center.phone}
                </p>
                <p className="text-gray-500 dark:text-gray-400 flex items-center">
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-4 w-4 mr-1" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" 
                    />
                  </svg>
                  {examen.center.email}
                </p>
                <p className="text-gray-500 dark:text-gray-400 flex items-center">
                  <svg 
                    xmlns="http://www.w3.org/2000/svg" 
                    className="h-4 w-4 mr-1" 
                    fill="none" 
                    viewBox="0 0 24 24" 
                    stroke="currentColor"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" 
                    />
                  </svg>
                  {`${examen.center.openTime} - ${examen.center.closingTime}`}
                </p>
              </div>
            </div>
          </div>

          {/* Clinical Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 print-grid">
            {/* Symptoms */}
            <div className="bg-light/30 dark:bg-darkmode-400/30 p-4 rounded-lg print-section">
              <h3 className="text-blue-500 font-bold text-lg mb-3 flex items-center">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-5 w-5 mr-2" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" 
                  />
                </svg>
                Symptômes
              </h3>
              <div className="flex flex-wrap gap-2">
                {examen.symptoms && examen.symptoms.map((symptom, index) => (
                  <span 
                    key={index} 
                    className="bg-secondary/30 dark:bg-darkmode-300 px-3 py-1 rounded-full text-sm print-tag"
                  >
                    {symptom}
                  </span>
                ))}
              </div>
            </div>
            
            {/* Diagnosis */}
            <div className="bg-light/30 dark:bg-darkmode-400/30 p-4 rounded-lg print-section">
              <h3 className="text-blue-500 font-bold text-lg mb-3 flex items-center">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-5 w-5 mr-2" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" 
                  />
                </svg>
                Diagnostique
              </h3>
              <p className="text-gray-700 dark:text-gray-300">{examen.diagnosis || "No diagnosis provided"}</p>
            </div>
          </div>

          {/* Radiology */}
          {examen.needsRadiology && (
            <div className="bg-warning/10 border-l-4 border-warning p-4 rounded-lg mb-6 print-warning">
              <h3 className="text-warning font-bold text-lg mb-2 flex items-center">
                <svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-5 w-5 mr-2" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth={2} 
                    d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" 
                  />
                </svg>
                Radiologie requise
              </h3>
              <div className="flex flex-wrap gap-2">
                {examen.radiologyTypes && examen.radiologyTypes.map((type, index) => (
                  <span 
                    key={index} 
                    className="bg-warning/20 px-3 py-1 rounded-full text-sm print-tag"
                  >
                    {type}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Prescriptions */}
          <div className="bg-light/30 dark:bg-darkmode-400/30 p-4 rounded-lg mb-6 print-section">
            <h3 className="text-purple-500 font-bold text-lg mb-3 flex items-center">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-5 w-5 mr-2" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" 
                />
              </svg>
              Ordonnances
            </h3>
            {examen.prescriptions && examen.prescriptions.length > 0 && examen.prescriptions[0].medication ? (
              <div className="overflow-x-auto">
                <table className="min-w-full print-table">
                  <thead>
                    <tr className="bg-secondary/20 dark:bg-darkmode-300">
                      <th className="px-4 py-2 text-left text-sm font-medium">Médicament</th>
                      <th className="px-4 py-2 text-left text-sm font-medium">Dosage</th>
                      <th className="px-4 py-2 text-left text-sm font-medium">Durée</th>
                    </tr>
                  </thead>
                  <tbody>
                    {examen.prescriptions.map((prescription, index) => (
                      <tr key={index} className="border-b dark:border-darkmode-300">
                        <td className="px-4 py-3">{prescription.medication || "N/A"}</td>
                        <td className="px-4 py-3">{prescription.dosage || "N/A"}</td>
                        <td className="px-4 py-3">{prescription.duration || "N/A"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-gray-500 dark:text-gray-400">Aucune ordonnance fournie</p>
            )}
          </div>

          {/* Notes */}
          <div className="bg-light/30 dark:bg-darkmode-400/30 p-4 rounded-lg print-section">
            <h3 className="text-green-500 font-bold text-lg mb-3 flex items-center">
              <svg 
                xmlns="http://www.w3.org/2000/svg" 
                className="h-5 w-5 mr-2" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor"
              >
                <path 
                  strokeLinecap="round" 
                  strokeLinejoin="round" 
                  strokeWidth={2} 
                  d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" 
                />
              </svg>
              Notes complémentaires
            </h3>
            <p className="text-gray-700 dark:text-gray-300 whitespace-pre-line">{examen.notes || "No additional notes"}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AppointmentExam;