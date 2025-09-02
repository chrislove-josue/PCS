import React from 'react'
import Carousel from '../../ui-components/Carousel/Carousel'
import Carousel_text from '../../ui-components/Carousel_text/Carousel_text'
import NextMatchCard from '../NextMatchCard/NextMatchCard'

const AccueilHero = () => {
  return (
    <div className="relative z-0 w-full overflow-hidden">
      {/* Carousel plein écran en arrière-plan */}
      <div className="absolute inset-0 z-0">
        <Carousel />
      </div>

      {/* Contenu par-dessus le carousel */}
      <div className="relative z-20 mx-auto max-w-9xl">
      <div className="container h-auto md:h-[60vh] lg:h-screen px-4 mx-auto xl:px-8 flex flex-col justify-center">
      <div className="flex flex-col items-center justify-between h-full -py-8 md:flex-row">
            {/* Texte à gauche */}
            <div className="flex flex-col w-full md:w-1/2 mb-4 md:mb-0 md:items-start sm:w-4/5">
              {/* <Carousel_text 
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
                className="flex flex-col items-start px-2"
                subtitleClass="text-stone-300 text-4xl mb-4 "
                titleClass="my-1 -ml-4"
                contentClass="text-white  subtitle mb-8  text-left w-full"
                buttonClass="bg-[#FF4500] text-white px-8 font-semibold py-3 rounded hover:bg-[#FF5722] transition-colors self-start"
              /> */}

              <Carousel_text
                subtitle="BIENVENU SUR"
                title="PREMIER CLASS SOCCER"
                content="Rejoignez-nous pour vivre des moments inoubliables, révéler votre talent et faire partie d'une communauté passionnée."
                buttonText="INSCRIVEZ-VOUS"
                className="flex flex-col items-start px-2"

                subtitleClass="text-stone-300 text-left text-2xl lg:text-4xl md:mb-4"

                titleClass="text-white lg:my-2 -ml-1 text-6xl title lg:text-[110px] font-extrabold uppercase lg:leading-[6.5rem] mb-1 text-left w-full drop-shadow-[0_0_10px_rgba(0,128,255,0.9)]"

                contentClass="text-white  subtitle mb-8  text-left w-full"

                buttonClass="bg-[#FF4500] text-white px-8 font-semibold py-3 rounded hover:bg-[#FF5722] transition-colors self-start"
              />

            </div>

            {/* Carte du prochain match à droite */}
            <div className="w-full md:w-auto">
              <div className="lg:absolute  md:w-1/2 lg:right-1 lg:top-1/2 lg:-translate-y-1/2">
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
