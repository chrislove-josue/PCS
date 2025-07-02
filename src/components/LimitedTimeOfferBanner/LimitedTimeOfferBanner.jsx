import React from 'react';
import Button from '../../ui-components/Button/Button';
import rectangle from '../../assets/rectangle.png';

const LimitedTimeOfferBanner = () => {
  return (
    <div 
      className="relative px-8 py-16"
      style={{
        background: `linear-gradient(90deg, #FF4500 -90%, #000000 40%, #000000 100%)`, // Dégradé en fond
      }}
    >
      {/* Conteneur de l'image et du contenu */}
      <div className="relative w-full h-[200px] md:h-[120px] flex items-center justify-between px-6 bg-white/80">
        {/* Image */}
        <img 
          src={rectangle} 
          alt="Background" 
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Contenu en superposition */}
        <div className="relative flex flex-col md:flex-row justify-between items-center gap-4 lg:gap-8 lg:px-20">
          <p className="text-xl text-black font-medium md:max-w-[500px] lg:max-w-full">
            Offre limitée dans le temps avec un forfait à vie gratuit de 100 $ supplémentaires
          </p>
          <Button 
            text="EN SAVOIR PLUS"
            backgroundColor="bg-[#FF4500]"
            textColor="text-white"
            padding="px-8 py-4"
          />
        </div>


      </div>
    </div>
  );
};

export default LimitedTimeOfferBanner;
