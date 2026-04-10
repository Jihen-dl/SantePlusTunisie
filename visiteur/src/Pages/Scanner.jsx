import React from 'react'
import Scanner1 from '../../src/assests/Scanner.jpg'
import scanner_1 from '../../src/assests/scanner_1.jpg'
import scanner_2 from '../../src/assests/scanner_2.png'
import scanner_3 from '../../src/assests/scanner_3.png'
import scanner_4 from '../../src/assests/scanner_4.png'
import scanner_5 from '../../src/assests/scanner_5.png'
import scanner_6 from '../../src/assests/scanner_6.png'

function Scanner() {
    return (
        <div className="w-full min-h-screen bg-gray-100 flex flex-col items-center">
            {/* Image avec titre dessus */}
            <div className="relative mt-35 w-full h-96">
                <img src={Scanner1} alt="Centre de Radiologie" className="w-full h-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center  bg-opacity-50">
                    <h1 className="text-4xl font-bold text-gray-900 text-center">
                        Scanner Médical (Tomodensitométrie - TDM)
                    </h1>
                </div>
            </div>
            
            {/* Texte en dessous */}
            <div className="max-w-6xl bg-white shadow-lg p-6 mt-6 rounded-lg">
                <p className="text-lg text-gray-700 font-semibold">
                    Le scanner, ou tomodensitométrie (TDM), est une technique d’imagerie médicale avancée qui utilise des rayons X pour obtenir des images en coupe du corps humain. Il permet de visualiser avec précision les organes, les os et les tissus mous, facilitant ainsi le diagnostic et le suivi de nombreuses pathologies.
                </p>
                <br />
                <h3 className="text-2xl font-semibold text-gray-900 mb-4">🩺 Les Pathologies Détectées par Scanner :</h3>
                    <ul className="text-lg text-gray-700 space-y-2">
                        <li>✅ Traumatisme crânien et AVC</li>
                        <li>✅ Pathologies pulmonaires (infections, tumeurs, embolie pulmonaire…)</li>
                        <li>✅ Maladies cardiovasculaires (anévrismes, sténoses artérielles…)</li>
                        <li>✅ Cancers et métastases</li>
                        <li>✅ Examens abdominaux (appendicite, calculs rénaux, tumeurs…)</li>
                        <li>✅ Exploration des articulations et de la colonne vertébrale</li>
                    </ul>
                <br />
                {/* Ajout des images sous forme de galerie */}
                                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                                            <img src={scanner_1} alt="Image" className="rounded-lg shadow-md" />
                                            <img src={scanner_2} alt="Image" className="rounded-lg shadow-md" />
                                            <img src={scanner_3} alt="Image" className="rounded-lg shadow-md" />
                                            <img src={scanner_4} alt="Image" className="rounded-lg shadow-md" />
                                            <img src={scanner_5} alt="Image" className="rounded-lg shadow-md" />
                                            <img src={scanner_6} alt="Image" className="rounded-lg shadow-md" />
                                </div>
            </div>
        </div>
    );
}

export default Scanner
