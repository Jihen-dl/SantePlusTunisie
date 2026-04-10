import React from 'react';
import doctor from '../../assests/doctor.png';
import doctor1 from '../../assests/1.jpg';

const Accueil = () => {
  return (
    <>
      {/* Bannière */}
      <div className="mt-20 flex flex-col-reverse lg:flex-row items-center justify-between px-6 lg:px-24 bg-gradient-to-tr from-blue-200 via-blue-600 to-blue-200 rounded-xl py-12">
        
        {/* Texte */}
        <div className="max-w-xl text-center lg:text-left">
          <h1 className="text-3xl sm:text-2xl font-bold text-bleu-600 underline mb-7">
            Bienvenue dans nos Centres d’Imagerie Médicale <br/>
              à travers toute la Tunisie.<br/>
          </h1>
          <p className="text-xl text-blue-100 font-medium leading-relaxed mb-6">
            Révélez la meilleure version de vous-même.<br/>
            La solution santé la plus innovante, où que vous soyez.<br/>
            Offrez à votre corps l’attention qu’il mérite !
          </p>
          <a
            href="/se_connecter"
            className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-white bg-blue-700 rounded-lg hover:bg-blue-500 transition "
          >
            Rendez-vous
            <svg
              className="w-4 h-4 ml-2"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 14 10"
            >
              <path
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M1 5h12m0 0L9 1m4 4L9 9"
              />
            </svg>
          </a>
        </div>

        {/* Image */}
        <div className="mb-10 lg:mb-0">
          <img
            src={doctor}
            alt="Doctor"
            className="w-72 sm:w-96 rounded-xl shadow-lg"
          />
        </div>
      </div>

      {/* Section Services */}
      <section className="relative py-20 overflow-hidden bg-white mt-16">
        <div className="absolute inset-0 bg-[radial-gradient(#f5f5f5_1px,transparent_1px)] bg-[length:16px_16px] opacity-10"></div>

        <div className="relative z-10 max-w-7xl mx-auto px-6">
          <div className="mb-16 text-center">
            <span className="font-semibold tracking-wide text-blue-800 uppercase">
              Nos Services
            </span>
            <h2 className="mt-4 mb-6 text-4xl font-bold text-gray-900">
              Technologie de Pointe
            </h2>
            <p className="max-w-2xl mx-auto text-lg text-gray-600">
              Des équipements dernier cri pour des diagnostics précis et fiables
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              { icon: '🩺', title: 'Scanner', desc: 'Imagerie haute résolution pour une précision diagnostique optimale' },
              { icon: '💓', title: 'Cardiaque', desc: 'Évaluation complète de la fonction cardiaque et vasculaire' },
              { icon: '🧠', title: 'Neurologique', desc: 'Exploration avancée du système nerveux central' },
            ].map((service, index) => (
              <div
                key={index}
                className="p-8 bg-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300"
              >
                <div className="flex items-center justify-center w-16 h-16 mb-6 text-3xl bg-red-50 rounded-xl">
                  {service.icon}
                </div>
                <h3 className="mb-4 text-2xl font-bold text-gray-900">
                  {service.title}
                </h3>
                <p className="leading-relaxed text-gray-600">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section Pourquoi nous choisir */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col gap-12 lg:flex-row lg:items-center">
            <div className="lg:w-1/2">
              <div className="p-8 bg-blue-900 rounded-2xl shadow-2xl transform -rotate-2">
                <img
                  src={doctor1}
                  alt="Technology"
                  className="w-full h-auto rounded-xl transform rotate-2"
                />
              </div>
            </div>

            <div className="lg:w-1/2">
              <span className="font-semibold tracking-wide text-blue-800 uppercase">
                Pourquoi nous choisir
              </span>
              <h2 className="mt-4 mb-8 text-4xl font-bold text-gray-900">
                Une Expérience Patient Exceptionnelle
              </h2>

              <div className="space-y-8">
                {[
                  { title: 'Résultats Rapides', desc: 'Rendus des résultats sous 24h avec interprétation experte' },
                  { title: 'Équipe Experts', desc: "Radiologues certifiés avec plus de 15 ans d'expérience" },
                  { title: 'Environnement Sécurisé', desc: 'Systèmes de désinfection avancés et espaces privés' },
                ].map((feature, index) => (
                  <div key={index} className="flex items-start gap-4">
                    <div className="flex items-center justify-center w-12 h-12 text-blue-800 bg-blue-100 rounded-lg">
                      <svg
                        className="w-6 h-6"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth="2"
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">
                        {feature.title}
                      </h3>
                      <p className="mt-1 text-gray-600">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section Appel à l'action */}
      <section className="relative py-20 bg-gray-900">
        <div className="absolute inset-0 opacity-10 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgZmlsbD0iI2ZmZiI+PC9yZWN0Pjx0ZXh0IHg9IjUwJSIgeT0iNTAlIiBkb21pbmFudC1iYXNlbGluZT0ibWlkZGxlIiB0ZXh0LWFuY2hvcj0ibWlkZGxlIiBmb250LXNpemU9IjIwcHgiIGZpbGw9IiNGRjAwMDAiPkNNSU08L3RleHQ+PC9zdmc+')]"></div>

        <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
          <h2 className="mb-6 text-4xl font-bold text-white">Prêt pour Votre Examen ?</h2>
          <p className="mb-8 text-lg text-gray-200">
            Prenez rendez-vous en ligne maintenant et bénéficiez d'une consultation prioritaire
          </p>
          <a
            href="/se_connecter"
            className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-blue-900 rounded-lg shadow-lg hover:bg-blue-700 hover:scale-105 transition-transform duration-300"
          >
            Réserver Maintenant
            <svg
              className="w-4 h-4 ml-3"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
          </a>
        </div>
      </section>

      {/* Statistiques */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
            {[
              { number: '15K+', label: 'Patients Satisfaits' },
              { number: '24h', label: 'Résultats Rapides' },
              { number: '99%', label: 'Précision Diagnostique' },
              { number: '10+', label: "Années d'Expérience" },
            ].map((stat, index) => (
              <div key={index} className="p-6">
                <div className="mb-2 text-5xl font-bold text-blue-800">{stat.number}</div>
                <div className="text-sm tracking-wide text-gray-600 uppercase">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Accueil;
