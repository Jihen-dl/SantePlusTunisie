import React from 'react';
import cardiologist from '../../src/assests/cardiologist.jpg'; // Correction du chemin (assests -> assets)
import radiologie from '../../src/assests/radiologie.jpg';
import Scanner from '../../src/assests/Scanner.jpg';

function Service() {
    return (
        <div className="container mx-auto px-4 py-8  mt-20 ">
            {/* Première carte - USIC */}
            <div className="my-10">
                <div className="flex flex-col md:flex-row bg-white border border-gray-200 rounded-lg shadow hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700">
                    <div className="p-8 md:w-1/2">
                        <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">
                            Unité de Soins Intensifs de Cardiologie (USIC)
                        </h2>
                        <p className="mb-6 text-lg text-gray-700 dark:text-gray-400">
                            Une Unité de Soins Intensifs de Cardiologie est un service Centre IRM spécialisé qui prend en charge les patients souffrant de maladies cardiovasculaires graves nécessitant une surveillance.
                        </p>
                        <ul className="mb-6 space-y-2">
                            <li>📌 Surveillance continue : Monitoring cardiaque 24h/24</li>
                            <li>📌 Prise en charge des urgences cardiaques</li>
                            <li>📌 Équipe médicale spécialisée</li>
                        </ul>
                        <a href="/PlusDetails1" className="inline-flex items-center px-5 py-3 text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors duration-200">
                            Plus de détails
                            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </a>
                    </div>
                    <div className="md:w-1/2">
                        <img className="w-full h-full object-cover rounded-r-lg" src={cardiologist} alt="Unité de cardiologie" />
                    </div>
                </div>
            </div>

            {/* Deuxième carte - Radiologie */}
            <div className="my-10">
                <div className="flex flex-col md:flex-row bg-white border border-gray-200 rounded-lg shadow hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700">
                    <div className="md:w-1/2 order-2 md:order-1">
                        <img className="w-full h-full object-cover rounded-l-lg" src={radiologie} alt="Centre de radiologie" />
                    </div>
                    <div className="p-8 md:w-1/2 order-1 md:order-2">
                        <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">
                            Centre de Radiologie et d'Imagerie Médicale
                        </h2>
                        <p className="mb-6 text-lg text-gray-700 dark:text-gray-400">
                            Le Centre de Radiologie et d'Imagerie Médicale est dédié au diagnostic et au suivi des pathologies grâce à des technologies d'imagerie avancées.
                        </p>
                        <a href="/PlusDetails2" className="inline-flex items-center px-5 py-3 text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors duration-200">
                            Plus de détails
                            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </a>
                    </div>
                </div>
            </div>

            {/* Troisième carte - Scanner */}
            <div className="my-10">
                <div className="flex flex-col md:flex-row bg-white border border-gray-200 rounded-lg shadow hover:bg-gray-50 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700">
                    <div className="p-8 md:w-1/2">
                        <h2 className="mb-4 text-3xl font-bold text-gray-900 dark:text-white">
                            Scanner Médical (Tomodensitométrie - TDM)
                        </h2>
                        <p className="mb-6 text-lg text-gray-700 dark:text-gray-400">
                            Le scanner permet de visualiser avec précision les organes, les os et les tissus mous, facilitant ainsi le diagnostic et le suivi de nombreuses pathologies.
                        </p>
                        <a href="/PlusDetails3" className="inline-flex items-center px-5 py-3 text-white bg-blue-800 hover:bg-blue-900 rounded-lg transition-colors duration-200">
                            Plus de détails
                            <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                            </svg>
                        </a>
                    </div>
                    <div className="md:w-1/2">
                        <img className="w-full h-full object-cover rounded-r-lg" src={Scanner} alt="Scanner médical" />
                    </div>
                </div>
            </div>
        </div>
    );
}

export default Service;