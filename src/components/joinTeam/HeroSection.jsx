import React from 'react';
import FormComponent from './FormComponent';
import Carousel_text from '../../ui-components/Carousel_text/Carousel_text';

function HeroSection() {

  return (
    <div className="flex flex-col items-start max-w-6xl gap-12 mx-auto md:items-center lg:flex-row">

      {/* Partie gauche : Texte + Boutons */}
      <div className="w-full lg:w-1/2">
      <Carousel_text
          subtitle="INSCRIPTION"
          title={
            <>
              rejoignez le <br />
              
              <span className="text-[#FF4500]">tournoi</span> <span>premier</span><br />
              <span className="">class soccer</span>
            </>
          }
          content="Si vous êtes passionné par le sport et souhaitez jouer un rôle clé dans la gestion et l’organisation de compétitions Premier Class Soccer vous offre une opportunité unique ."
          className="flex flex-col px-3 items-start"
          subtitleClass="text-[#FF4500] text-3xl md:text-4xl title uppercase mb-4 text-left"
          titleClass="text-white text-4xl uppercase md:text-6xl lg:text-8xl font-bold title leading-tight text-left w-full"
          contentClass="text-white subtitle font-serif mb-8 text-left w-full"
          buttonClass="" // on gère les boutons en dehors
        />

        <div className="flex flex-col items-start gap-4 px-3 mt-4 md:flex-row">
          <button
            className="bg-[#FF4500] text-white px-6 py-3 rounded font-semibold hover:bg-[#ff5a1f] transition-colors"
           
          >
            Voir les annonces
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
