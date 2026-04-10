import React from 'react'
import Video from '../../src/assests/Imagerie médicale _ La radiologie.mp4'
import radiologie from '../../src/assests/radio 4.jpg'

function Radiologie() {
    return (
        <div className="flex flex-col items-center p-6 bg-gray-100 min-h-screen w-full">
            <h5 className="mb-4 text-3xl mt-35 font-bold tracking-tight text-gray-900 dark:text-white text-center">
                Centre de Radiologie et d’Imagerie Médicale
            </h5>

            {/* Video Section */}
            <div className="w-full mt-5 max-w-4xl mb-8">
                <div className="relative w-full h-110 bg-white flex items-center justify-center rounded-lg overflow-hidden">
                    <iframe
                        className="w-full h-full"
                        src={Video}
                        title="Radiology Video"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                    ></iframe>
                </div>
            </div>

            {/* Information Section */}
            <div className="w-full max-w-6xl bg-white shadow-md p-6 rounded-lg flex flex-col md:flex-row items-center">
                {/* Texte à gauche */}
                <div className="md:w-1/2 p-4">
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">📌 Rôle et Objectifs du Centre</h2>
                    <p className="text-lg text-gray-700 mb-6">
                        Le Centre de Radiologie et d’Imagerie Médicale est dédié au diagnostic et au suivi des pathologies grâce à des technologies d’imagerie avancées. Il permet une exploration précise des organes et tissus pour détecter d’éventuelles anomalies et guider les traitements médicaux.
                    </p>

                    <h3 className="text-2xl font-semibold text-gray-900 mb-4">🩻 Les Examens Réalisés :</h3>
                    <ul className="text-lg text-gray-700 space-y-2">
                        <li>✅ Radiographie standard (os, poumons, articulations...)</li>
                        <li>✅ Échographie (abdomen, grossesse, doppler vasculaire...)</li>
                        <li>✅ Scanner (tomodensitométrie pour un diagnostic approfondi)</li>
                        <li>✅ IRM (Imagerie par Résonance Magnétique pour les tissus mous, cerveau, colonne vertébrale...)</li>
                        <li>✅ Mammographie (dépistage et suivi du cancer du sein)</li>
                    </ul>
                </div>

                {/* Image à droite */}
                <div className="md:w-1/2 p-4 flex justify-center">
                    <img src={radiologie} alt="Scanner médical" className="rounded-lg shadow-lg w-full md:w-96" />
                </div>
            </div>
        </div>
    )
}

export default Radiologie
