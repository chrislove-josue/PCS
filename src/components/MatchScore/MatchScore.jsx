import React from 'react';
import carosel2 from '../../assets/carosel2.jpg'
import { Link } from 'react-router-dom';

const MatchScore = () => {
  return (
    <div className="relative w-full h-96 bg-[#3D3D3D]">
      {/* Background Image avec double overlay pour un effet plus sombre */}
      <div className="absolute inset-0 z-0">
        <img
          src={carosel2}
          alt="Match background"
          className="object-cover w-full h-full"
        />
        {/* Premier overlay noir avec forte opacité */}
        <div className="absolute inset-0 bg-black opacity-70"></div>
        {/* Second overlay avec dégradé pour plus de profondeur */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
      </div>

      {/* Contenu */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-white">
      <div className="flex flex-col items-center justify-center space-y-6">
  {/* Bloc centré uniquement sur drapeaux + score */}
  <div className="flex flex-col items-center space-y-4">
    <div className="flex items-center justify-center mx-auto space-x-4 w-fit md:mr-20 lg:mr-28">
      {/* Argentine */}
      <div className="flex items-center">
        <span className="mr-4 text-2xl md:text-5xl title">Argentina</span>
        <div className="w-8 h-8 overflow-hidden rounded-full md:w-24 md:h-24">
          <img
            src="https://flagcdn.com/ar.svg"
            alt="Argentine flag"
            className="object-cover w-full h-full"
          />
        </div>
      </div>

      {/* Score */}
      <div className="text-2xl md:text-5xl font-bold px-4 md:px-6 py-2 md:py-3 bg-[#FF4500]/15 rounded-[15px]">
        1 - 2
      </div>

      {/* Italie */}
      <div className="flex items-center">
        <div className="w-8 h-8 overflow-hidden rounded-full md:w-24 md:h-24">
          <img
            src="https://flagcdn.com/it.svg"
            alt="Italy flag"
            className="object-cover w-full h-full"
          />
        </div>
        <span className="ml-4 text-2xl md:text-4xl title">Italy</span>
      </div>
    </div>

    {/* Date */}
    <p className="text-center text-[#FF4500] lg:pt-6 lg:pb-12 py-6 subtitle">
      23 septembre 2024 / chicago bulls arena
    </p>

  
      <Link to="/resultsList" className="flex flex-shrink-0 px-3 py-2 mb-2 transition-colors lg:mb-0 ">
                      <span className="block py-2 text-base text-center text-white px-6 font-medium hover:bg-[#742002]  bg-[#FF4500] whitespace-nowrap">
                        VOIR LES DETAILS
                      </span>
                    </Link>
  </div>
</div>


      </div>
    </div>
  );
};

export default MatchScore;