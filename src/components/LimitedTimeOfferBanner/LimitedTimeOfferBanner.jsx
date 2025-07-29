import React from 'react';
import Button from '../../ui-components/Button/Button';
import rectangle from '../../assets/rectangle.png';

const LimitedTimeOfferBanner = () => {
  return (
    <div 
      className="relative px-8 py-16" >
      {/* Conteneur de l'image et du contenu */}
      <div className="relative w-full h-[200px] md:h-[120px] flex items-center justify-between mx-auto bg-white/80">
        {/* Image */}
        <img 
          src={rectangle} 
          alt="Background" 
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Contenu en superposition */}
        <div className="relative flex flex-col md:flex-row justify-between items-center gap-4 lg:gap-8 lg:px-16">
          <p className="text-xl subtitle text-black font-bold md:max-w-[600px] lg:max-w-full">
            Offre limitée dans le temps avec un forfait à vie gratuit de 100 $ supplémentaires
          </p>
          <Button 
            text="EN SAVOIR PLUS"
            backgroundColor="bg-[#FF4500] title text-2xl"
            textColor="text-white"
            padding="px-6 py-2"
          />
        </div>


      </div>
    </div>
  );
};

export default LimitedTimeOfferBanner;
