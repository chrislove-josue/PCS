import React from 'react'
import Carousel from '../../ui-components/Carousel/Carousel'
import Carousel_text from '../../ui-components/Carousel_text/Carousel_text'
import NextMatchCard from '../NextMatchCard/NextMatchCard'

const AccueilHero = () => {
  return (
    <div className="relative w-full z-0 overflow-hidden">
      {/* Carousel plein écran en arrière-plan */}
      <div className="absolute inset-0 z-0">
        <Carousel />
      </div>

      {/* Contenu par-dessus le carousel */}
      <div className="relative z-20 max-w-6xl mx-auto">
        <div className="container h-screen px-4 mx-auto md:mx-6 lg:mx-8 flex flex-col justify-center">
          <div className="flex flex-col items-center justify-between h-full py-8 lg:flex-row">
            {/* Texte à gauche */}
            <div className="flex flex-col items-center w-full mb-8 lg:w-1/2 lg:mb-0 lg:items-start sm:w-4/5">
              <Carousel_text 
                subtitle="BIENVENU SUR"
                title={
                  <img
                  src="/assets/images/homePageHero.svg"
                  alt="Premier Class Soccer"
                  className="w-full h-auto"
                />
                }
                content="Rejoignez-nous pour vivre des moments inoubliables, révéler votre talent et faire partie d'une communauté passionnée."
                buttonText="INSCRIVEZ-VOUS"
                className="flex flex-col px-2 items-start"
                subtitleClass="text-stone-300 text-4xl mb-4 "
                titleClass="my-1 -ml-4"
                contentClass="text-white  subtitle mb-8  text-left w-full"
                buttonClass="bg-[#FF4500] text-white px-8 font-semibold py-3 rounded hover:bg-[#FF5722] transition-colors self-center self-start"
              />
            </div>

            {/* Carte du prochain match à droite */}
            <div className="w-full lg:w-auto">
              <div className="lg:absolute lg:right-8 lg:top-1/2 lg:-translate-y-1/2">
                <NextMatchCard />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccueilHero;
