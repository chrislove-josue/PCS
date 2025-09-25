import React from 'react';

// Exemples d'images (à remplacer par vos vraies images locales ou URLs)
const steps = [
  {
    id: 1,
    image: '/assets/images/public/etape1.png',
    text: "Rencontrez un représentant de Premier Class Soccer pour discuter de votre projet et découvrir les opportunités offertes.",
  },
  {
    id: 2,
    image: '/assets/images/public/etape2.png',
    text: "Rejoignez-nous en contactant un membre de notre équipe pour guider toutes les étapes administratives et organisationnelles.",
  },
  {
    id: 3,
    image: '/assets/images/public/etape3.png',
    text: "Débutez votre intégration avec une formation complète et commencez à participer activement aux compétitions dès le premier mois.",
  },
];

const StepsSection = () => {
  return (
    <div className="flex flex-col w-full max-w-6xl p-4 pb-16 mx-auto text-left md:p-6 lg:pb-32">
      {/* Titre */}
      <h1 className="max-w-4xl text-2xl font-bold font-smooch md:text-4xl">
        Vos Débuts en 3 Étapes Simples
      </h1>

      <h2 className="max-w-4xl mt-4 text-sm font-semibold font-smooch md:text-lg md:mt-8">
        Pour Nous Rejoindre, Suivez Les Étapes Ci-Après
      </h2>

      {/* Étapes */}
      <div className="grid grid-cols-1 gap-4 mt-10 md:gap-8 md:grid-cols-3">
        {steps.map((step) => (
          <div
            key={step.id}
            className="rounded-lg overflow-hidden shadow-lg border-2 border-orange-400 bg-gradient-to-b from-[#2c2b2b] to-[#3c2e2b]"
          >
            {/* Image */}
            <img
              src={step.image}
              alt={`Étape ${step.id}`}
              className="object-cover w-full"
            />

            {/* Contenu */}
            <div className="px-4 pt-0 pb-6 text-left text-white">
            <div className="flex items-center justify-center w-10 h-10 mb-4 text-lg font-bold text-white bg-orange-500 rounded-full">
                {step.id}
              </div>
              <p className="font-smooch text-[16px] md:text-[18px] font-semibold leading-[26px]">
                {step.text}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StepsSection;
