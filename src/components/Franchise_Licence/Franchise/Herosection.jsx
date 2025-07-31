import React from 'react';
import FormComponent from './FormComponent';
import Carousel_text from '../../../ui-components/Carousel_text/Carousel_text';

function HeroSection( {onLicenceClick} ) {
  return (
    <div className="flex flex-col items-start max-w-6xl gap-12 mx-auto md:items-center lg:flex-row">
      
    {/* Partie gauche : Texte + Boutons */}
    <div className="w-full lg:w-1/2">
      <Carousel_text
        subtitle="INSCRIPTION"
        title={
          <>
           <span className="text-white">Devenez</span>
            <span className="text-[#FF4500] px-2">Franchise</span><br />
            <span className="text-white">Officiel Premier Class Soccer</span>
          </>
        }
        content="Développez votre business sportif avec une marque leader et des outils clés en main !"
        className="flex flex-col items-start px-3"
        subtitleClass="text-[#FF4500] text-3xl md:text-4xl title uppercase mb-4 text-left"
        titleClass="text-white text-4xl md:text-6xl lg:text-8xl font-bold title uppercase text-left w-full"
        contentClass="text-white subtitle text-lg mt-2  mb-8 text-left w-full"
        buttonClass="" // on gère les boutons en dehors
      />

      <div className="flex flex-col items-start gap-4 px-3 mt-4 md:flex-row">
        {/* <button className="bg-[#FF4500] text-white px-6 py-3 rounded font-semibold hover:bg-[#ff5a1f] transition-colors">
        Devenir une license
        </button> */}
        <button
            className="bg-[#FF4500] text-white px-6 py-3 rounded font-semibold hover:bg-[#ff5a1f] transition-colors"
            onClick={onLicenceClick}
          >
            Devenir une license
          </button>

        <button className="px-6 py-3 font-semibold text-white transition-colors border border-white rounded hover:bg-white hover:text-black">
        Rejoindre une franchise
        </button>
      </div>
    </div>

    {/* Partie droite : Formulaire */}
    <div className="w-full lg:w-1/2 ">
      <FormComponent />
    </div>
  </div>
  );
}

export default HeroSection;
