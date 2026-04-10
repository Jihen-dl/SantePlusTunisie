import React from 'react'
import image1 from '../../src/assests/image1.png'
import image2 from '../../src/assests/image2.png'
import image3 from '../../src/assests/image3.jpg'
import image4 from '../../src/assests/image4.jpg'
import image5 from '../../src/assests/image5.png'
import image6 from '../../src/assests/image6.jpg'

function Cardiologist() {
    return (
        <div className="flex justify-center">
            <div className="mt-33 bg-white border border-gray-200 rounded-lg shadow-sm w-full max-w-screen-lg p-8 hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-800 dark:hover:bg-gray-700">
                <h5 className="mb-4 text-3xl font-bold tracking-tight text-gray-900 dark:text-white text-center">
                    Unite de Soins Intensifs de Cardiologie (USIC)
                </h5>
                <br />
                {/* Ajout des images sous forme de galerie */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    <img src={image1} alt="" className="rounded-lg shadow-md" />
                    <img src={image2} alt="" className="rounded-lg shadow-md" />
                    <img src={image3} alt="" className="rounded-lg shadow-md" />
                    <img src={image4} alt="" className="rounded-lg shadow-md" />
                    <img src={image5} alt="" className="rounded-lg shadow-md" />
                    <img src={image6} alt="" className="rounded-lg shadow-md" />
                </div>
                <br />
                <h6 className="mb-2 text-xl font-bold tracking-tight text-gray-900 dark:text-white">🔴 Rôle et Objectifs de l’USIC :</h6>
                <p className="mb-4 text-lg text-gray-700 dark:text-gray-400">
                    L’USIC est une unité Centre IRM Monastir conçue pour stabiliser, surveiller et traiter les patients souffrant de pathologies cardiaques graves. Son but principal est d’assurer une prise en charge rapide et efficace des patients en situation critique, en réduisant les risques de complications.
                </p>
                
                <h6 className="mb-2 text-xl font-bold tracking-tight text-gray-900 dark:text-white">🩺 Les Pathologies prises en charge :</h6>
                <ul className="mb-4 text-lg text-gray-700 dark:text-gray-400 space-y-2">
                    <li>✅ Infarctus du myocarde (crise cardiaque)</li>
                    <li>✅ Insuffisance cardiaque aiguë</li>
                    <li>✅ Arythmies sévères (tachycardie, fibrillation ventriculaire...)</li>
                    <li>✅ Embolie pulmonaire massive</li>
                    <li>✅ Choc cardiogénique</li>
                    <li>✅ Dissections aortiques</li>
                </ul>

                <h6 className="mb-2 text-xl font-bold tracking-tight text-gray-900 dark:text-white">⚙️ Équipements et Technologie :</h6>
                <ul className="mb-4 text-lg text-gray-700 dark:text-gray-400 space-y-2">
                    <li>🔹 Moniteurs multiparamétriques pour suivre le rythme cardiaque, la pression artérielle, l’oxygénation...</li>
                    <li>🔹 Défibrillateurs pour traiter les arrêts cardiaques.</li>
                    <li>🔹 Ventilation assistée pour les patients en détresse respiratoire.</li>
                    <li>🔹 Pompes à perfusion pour administrer des médicaments vitaux (antiarythmiques, vasopresseurs…).</li>
                    <li>🔹 Cathétérisme cardiaque d’urgence pour déboucher les artères en cas d’infarctus.</li>
                </ul>

                <h6 className="mb-2 text-xl font-bold tracking-tight text-gray-900 dark:text-white">👨‍⚕️ L’équipe Médicale :</h6>
                <ul className="mb-4 text-lg text-gray-700 dark:text-gray-400 space-y-2">
                    <li>👩‍⚕️ Cardiologues spécialisés en soins intensifs.</li>
                    <li>👨‍⚕️ Infirmiers spécialisés en réanimation et cardiologie.</li>
                    <li>👨‍⚕️ Réanimateurs pour gérer les situations critiques.</li>
                    <li>👨‍⚕️ Kinésithérapeutes pour la réadaptation cardiaque précoce.</li>
                    <li>👩‍⚕️ Psychologues et diététiciens pour un suivi global du patient.</li>
                </ul>
            </div>
        </div>
    )
}

export default Cardiologist
