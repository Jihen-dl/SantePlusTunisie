import {
  User,
  UserRound,
  Clock,
  MapPin,
  Stethoscope,
  Pill,
  NotebookPen,
  XCircle,
  CheckCircle,
  Download,
} from "lucide-react";

export default function ExaminationCard({ data }) {
  if (!data) return <p className="text-center text-red-500 font-semibold">Données indisponibles</p>;

  const downloadPDF = () => {
    // Create a new window with the examination data formatted for printing
    const printWindow = window.open('', '_blank');
    const printContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <title>Résultat d'examen - ${data.patientId?.firstName} ${data.patientId?.lastName}</title>
          <meta charset="utf-8">
          <style>
            body {
              font-family: Arial, sans-serif;
              margin: 20px;
              color: #333;
              line-height: 1.6;
            }
            .header {
              text-align: center;
              border-bottom: 2px solid #3b82f6;
              padding-bottom: 20px;
              margin-bottom: 30px;
            }
            .title {
              font-size: 24px;
              font-weight: bold;
              color: #374151;
              margin-bottom: 10px;
            }
            .date {
              color: #6b7280;
              font-size: 14px;
            }
            .section {
              margin-bottom: 25px;
              page-break-inside: avoid;
            }
            .section-title {
              font-size: 16px;
              font-weight: bold;
              color: #1e40af;
              margin-bottom: 10px;
              border-bottom: 1px solid #e5e7eb;
              padding-bottom: 5px;
            }
            .info-grid {
              display: grid;
              grid-template-columns: 1fr 1fr;
              gap: 20px;
              margin-bottom: 20px;
            }
            .info-box {
              border: 1px solid #d1d5db;
              padding: 15px;
              border-radius: 8px;
              background-color: #f9fafb;
            }
            .info-label {
              font-weight: bold;
              color: #059669;
              margin-bottom: 5px;
            }
            .symptoms, .radiology-types {
              display: flex;
              flex-wrap: wrap;
              gap: 5px;
              margin-top: 10px;
            }
            .tag {
              background-color: #fee2e2;
              color: #991b1b;
              padding: 4px 12px;
              border-radius: 20px;
              font-size: 12px;
              border: 1px solid #fecaca;
            }
            .radiology-tag {
              background-color: #f3e8ff;
              color: #7c3aed;
              border-color: #e9d5ff;
            }
            .diagnosis-box {
              background-color: #fffbeb;
              border: 1px solid #fed7aa;
              padding: 15px;
              border-radius: 8px;
              margin-top: 10px;
            }
            .prescription {
              background-color: #eff6ff;
              border: 1px solid #bfdbfe;
              padding: 15px;
              border-radius: 8px;
              margin-bottom: 10px;
            }
            .notes-box {
              background-color: #f9fafb;
              border: 1px solid #d1d5db;
              padding: 15px;
              border-radius: 8px;
              font-style: italic;
              margin-top: 10px;
            }
            .status {
              display: flex;
              align-items: center;
              margin: 10px 0;
            }
            .status-icon {
              margin-right: 8px;
              font-weight: bold;
            }
            .yes { color: #059669; }
            .no { color: #dc2626; }
            @media print {
              body { margin: 0; }
              .header { page-break-after: avoid; }
            }
          </style>
        </head>
        <body>
          <div class="header">
            <div class="title">Résultat d'examen</div>
            <div class="date">Date: ${data.dateExamen}</div>
          </div>

          <div class="info-grid">
            <div class="info-box">
              <div class="info-label">Patient</div>
              <div>${data.patientId?.firstName} ${data.patientId?.lastName}</div>
              <div style="font-size: 12px; color: #6b7280;">ID: ${data.patientId?._id}</div>
            </div>
            <div class="info-box">
              <div class="info-label">Médecin</div>
              <div>${data.doctorId?.firstName} ${data.doctorId?.lastName}</div>
              <div style="font-size: 12px; color: #6b7280;">${data.doctorId?.specialization}</div>
            </div>
          </div>

          <div class="section">
            <div class="section-title">Centre médical</div>
            <div class="info-box">
              <div>${data.center?.name}</div>
              <div style="font-size: 14px; color: #6b7280;">${data.center?.address}</div>
            </div>
          </div>

          <div class="section">
            <div class="section-title">Informations cliniques</div>
            
            <div style="margin-bottom: 15px;">
              <div style="font-size: 12px; color: #6b7280; margin-bottom: 5px;">SYMPTÔMES</div>
              <div class="symptoms">
                ${data.symptoms?.map(symptom => `<span class="tag">${symptom}</span>`).join('') || 'Aucun symptôme renseigné'}
              </div>
            </div>

            <div style="margin-bottom: 15px;">
              <div style="font-size: 12px; color: #6b7280; margin-bottom: 5px;">DIAGNOSTIC</div>
              <div class="diagnosis-box">${data.diagnosis}</div>
            </div>

            <div style="margin-bottom: 15px;">
              <div style="font-size: 12px; color: #6b7280; margin-bottom: 5px;">RADIOLOGIE NÉCESSAIRE</div>
              <div class="status">
                <span class="status-icon ${data.needsRadiology ? 'yes' : 'no'}">
                  ${data.needsRadiology ? '✓' : '✗'}
                </span>
                <span>${data.needsRadiology ? 'Oui' : 'Non'}</span>
              </div>
              ${data.needsRadiology && data.radiologyTypes?.length ? `
                <div class="symptoms" style="margin-left: 24px;">
                  ${data.radiologyTypes.map(type => `<span class="tag radiology-tag">${type}</span>`).join('')}
                </div>
              ` : ''}
            </div>
          </div>

          <div class="section">
            <div class="section-title">Prescriptions</div>
            ${data.prescriptions?.map(prescription => `
              <div class="prescription">
                <div style="font-weight: bold;">${prescription.medication} - ${prescription.dosage}</div>
                <div style="font-size: 14px; color: #6b7280;">${prescription.duration}</div>
              </div>
            `).join('') || '<div>Aucune prescription</div>'}
          </div>

          <div class="section">
            <div class="section-title">Notes du médecin</div>
            <div class="notes-box">${data.notes || 'Aucune note'}</div>
          </div>
        </body>
      </html>
    `;
    
    printWindow.document.write(printContent);
    printWindow.document.close();
    
    // Wait for content to load then trigger print
    printWindow.onload = () => {
      setTimeout(() => {
        printWindow.print();
        printWindow.close();
      }, 500);
    };
  };

  return (
    <div className="mt-7 max-w-3xl bg-white rounded-xl shadow-lg p-6 mb-10 border border-blue-400">
      {/* En-tête */}
      <div className="border-b pb-4 mb-4 ">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-600 mb-2">Résultat d'examen</h1>
            <div className="flex items-center text-gray-500">
              <Clock size={16} className="mr-1" />
              <span className="text-sm">{data.dateExamen}</span>
            </div>
          </div>
          <button
            onClick={downloadPDF}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors duration-200 shadow-md hover:shadow-lg"
          >
            <Download size={16} />
            <span className="text-sm font-medium">Télécharger PDF</span>
          </button>
        </div>
      </div>

      {/* Informations sur le patient et le médecin */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-6">
        {/* Informations patient */}
        <div className="bg-blue-50 p-6 rounded-lg shadow-md">
          <div className="flex items-center mb-3">
            <UserRound size={20} className="text-green-600 mr-3" />
            <h2 className="text-lg font-bold text-green-700">Patient</h2>
          </div>
          <p className="text-gray-700 text-lg">{data.patientId?.firstName} {data.patientId?.lastName}</p>
          <p className="text-gray-500 text-sm">ID : {data.patientId?._id}</p>
        </div>

        {/* Informations médecin */}
        <div className="bg-green-50 p-6 rounded-lg shadow-md">
          <div className="flex items-center mb-3">
            <User size={20} className="text-green-600 mr-3" />
            <h2 className="text-lg font-bold text-green-700">Médecin</h2>
          </div>
          <p className="text-gray-700 text-lg">{data.doctorId?.firstName} {data.doctorId?.lastName}</p>
          <p className="text-gray-500 text-sm">{data.doctorId?.specialization}</p>
        </div>
      </div>

      {/* Centre médical */}
      <div className="mb-6">
        <div className="flex items-center mb-3">
          <MapPin size={18} className="text-blue-700 mr-2" />
          <h2 className="text-lg font-bold text-blue-700">Centre médical</h2>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg shadow-sm">
          <p className="text-gray-700">{data.center?.name}</p>
          <p className="text-gray-500 text-sm">{data.center?.address}</p>
        </div>
      </div>

      {/* Informations cliniques */}
      <div className="mb-6">
        <div className="flex items-center mb-3">
          <Stethoscope size={18} className="text-blue-600 mr-2" />
          <h2 className="text-lg font-bold text-blue-700">Informations cliniques</h2>
        </div>

        {/* Symptômes */}
        <div className="mb-4">
          <h3 className="text-sm text-gray-500 mb-2">SYMPTÔMES</h3>
          <div className="flex flex-wrap gap-2">
            {data.symptoms?.map((symptom, index) => (
              <span key={index} className="bg-red-50 text-red-700 px-3 py-1 rounded-full text-sm">
                {symptom}
              </span>
            ))}
          </div>
        </div>

        {/* Diagnostic */}
        <div className="mb-4">
          <h3 className="text-sm text-gray-500 mb-2">DIAGNOSTIC</h3>
          <div className="bg-yellow-50 p-4 rounded-lg shadow-sm">
            <p className="text-gray-800 font-medium">{data.diagnosis}</p>
          </div>
        </div>

        {/* Radiologie */}
        <div className="mb-4">
          <h3 className="text-sm text-gray-500 mb-2">RADIOLOGIE NÉCESSAIRE</h3>
          <div className="flex items-center mb-3">
            {data.needsRadiology ? (
              <CheckCircle size={18} className="text-green-600 mr-2" />
            ) : (
              <XCircle size={18} className="text-red-600 mr-2" />
            )}
            <span className="text-gray-700">{data.needsRadiology ? "Oui" : "Non"}</span>
          </div>

          {data.needsRadiology && (
            <div className="flex flex-wrap gap-2 ml-6">
              {data.radiologyTypes?.map((type, index) => (
                <span key={index} className="bg-purple-50 text-purple-700 px-3 py-1 rounded-full text-sm">
                  {type}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Prescriptions */}
      <div className="mb-6">
        <div className="flex items-center mb-3">
          <Pill size={18} className="text-blue-600 mr-2" />
          <h2 className="text-lg font-bold text-blue-700">Prescriptions</h2>
        </div>

        <div className="space-y-3">
          {data.prescriptions?.map((prescription, index) => (
            <div key={index} className="bg-blue-50 p-4 rounded-lg shadow-sm">
              <p className="font-medium text-gray-800">
                {prescription.medication} - {prescription.dosage}
              </p>
              <p className="text-gray-600 text-sm">{prescription.duration}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Notes du médecin */}
      <div>
        <div className="flex items-center mb-3">
          <NotebookPen size={18} className="text-blue-600 mr-2" />
          <h2 className="text-lg font-bold text-blue-700">Notes du médecin</h2>
        </div>
        <div className="bg-gray-50 p-4 rounded-lg shadow-sm italic text-gray-700">{data.notes}</div>
      </div>
    </div>
  );
}