import React from 'react';
import carosel2 from '../../assets/carosel2.jpg'
import Button from '../../ui-components/Button/Button';

const MatchScore = () => {
  return (
    <div className="relative w-full h-96 bg-[#3D3D3D]">
      {/* Background Image avec double overlay pour un effet plus sombre */}
      <div className="absolute inset-0 z-0">
        <img
          src={carosel2}
          alt="Match background"
          className="w-full h-full object-cover"
        />
        {/* Premier overlay noir avec forte opacité */}
        <div className="absolute inset-0 bg-black opacity-70"></div>
        {/* Second overlay avec dégradé pour plus de profondeur */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
      </div>
      
      {/* Contenu */}
      <div className="relative z-10 h-full flex flex-col justify-center items-center text-white">
        <div className="flex items-center justify-center space-x-4 mb-4">
          {/* Argentine */}
          <div className="flex items-center">
            <span className="text-2xl md:text-4xl mr-3">Argentina</span>
            <div className="w-8 h-8 md:w-24 md:h-24 rounded-full overflow-hidden">
              <img
                src="https://flagcdn.com/ar.svg"
                alt="Argentine flag"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Score */}
          <div className="text-2xl md:text-4xl font-bold px-4 md:px-6 py-2 md:py-3 bg-[#FF4500]/15 rounded-[15px]">
            1 - 2
          </div>

          {/* Italie */}
          <div className="flex items-center">
            <div className="w-8 h-8 md:w-24 md:h-24 rounded-full overflow-hidden">
              <img
                src="https://flagcdn.com/it.svg"
                alt="Italy flag"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="text-2xl md:text-4xl ml-3">Italy</span>
          </div>
        </div>

        {/* Détails du match */}
        <div className="text-center mt-2 text-[#FF4500] ">
          <p className="text-center">23 septembre 2024 / chicago bulls arena</p>
        </div>

        {/* Bouton */}
        <div className="text-center mt-12">
        <Button
            backgroundColor="bg-[#FF4500]"
            textColor="text-white"
            text="VOIR LES DETAILS"
            padding="px-8 py-2"
          />
        </div>
      </div>
    </div>
  );
};

export default MatchScore;