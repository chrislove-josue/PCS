import React from 'react';

const StepsSection = () => {
  return (
    <div className="flex flex-col bg-gradient-to-b from-[#fdf6f3] to-white p-6 md:p-12 rounded-lg shadow-lg w-full md:pl-24 lg:pl-32 xl:pl-48">
      {/* Titre principal */}
      <h1 className="font-smooch text-[40px] md:text-[64px] font-bold leading-[40px] md:leading-[60px] text-left max-w-4xl">
        Vos Débuts en 3 Étapes Simples
      </h1>

      {/* Sous-titre avec espacements réglés */}
      <h2 className="font-smooch text-[18px] md:text-[20px] font-semibold leading-[28px] md:leading-[30px] text-left max-w-4xl mt-4 md:mt-16">
        Vos Débuts en 3 Étapes Simples :
      </h2>

      {/* Conteneur des étapes */}
      <div className="max-w-4xl text-black mt-6 md:mt-8">
        {/* Étape 1 */}
        <div className="mb-6 md:mb-8">
          <h3 className="text-xl md:text-2xl font-semibold mb-4">Étape 1 :</h3>
          <p className="font-smooch text-[16px] md:text-[20px] font-semibold leading-[24px] md:leading-[30px]">
            Rencontrez un représentant de Premier Class Soccer pour discuter de votre projet et découvrir les opportunités offertes.
          </p>
        </div>

        {/* Étape 2 */}
        <div className="mb-6 md:mb-8">
          <h3 className="text-xl md:text-2xl font-semibold mb-4">Étape 2 :</h3>
          <p className="font-smooch text-[16px] md:text-[20px] font-semibold leading-[24px] md:leading-[30px]">
            Rejoignez-nous en contactant un membre de notre équipe pour guider toutes les étapes administratives et organisationnelles.
          </p>
        </div>

        {/* Étape 3 */}
        <div className="mb-6 md:mb-8">
          <h3 className="text-xl md:text-2xl font-semibold mb-4">Étape 3 :</h3>
          <p className="font-smooch text-[16px] md:text-[20px] font-semibold leading-[24px] md:leading-[30px]">
            Débutez votre intégration avec une formation complète et commencez à participer activement aux compétitions dès le premier mois.
          </p>
        </div>

        {/* Message final */}
        <p className="font-smooch text-[16px] md:text-[20px] font-semibold leading-[24px] md:leading-[30px] mt-6 md:mt-8">
          Transformez votre passion pour le sport en une carrière réussie avec Premier Class Soccer !
          Ce texte est conçu pour attirer et informer différents profils intéressés par le projet, en mettant en avant les opportunités spécifiques à chaque groupe cible.
        </p>
      </div>
    </div>
  );
};

export default StepsSection;