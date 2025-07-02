// JoinTeam.js
import React from 'react';
import Carousel from '../../ui-components/Carousel/Carousel';
import Carousel_text from '../../ui-components/Carousel_text/Carousel_text';
import Button2 from '../../ui-components/Button/Button2';
import BenefitsSection from './BenefitsSection/BenefitsSection';

const JoinTeam = () => {
  return (
    <div className="relative min-h-screen w-full jointeam">
      <Carousel className="max-h-[40vh] md:max-h-[50vh] lg:max-h-[60vh] xl:max-h-[65vh]" />
      
      <div className="flex flex-col items-center justify-center">
        <div
          className="
            absolute
            top-[46%]
            md:top-[48%]
            lg:top-[45%]
            xl:top-1/2
            left-0
            right-0
            transform -translate-y-1/2
            px-4 md:px-8 lg:px-12
            text-left text-white
            z-20
            w-full max-w-6xl mx-auto
          "
        >
          <div className="pt-16 md:pt-8 lg:pt-0 space-y-4 md:space-y-5 lg:space-y-6">
            <Carousel_text
              subtitle="PROPOSER OU TROUVER UN"
              title="COACHS ET ARBITRES"
              content="Si vous êtes passionné par le sport et souhaitez jouer un rôle clé dans la gestion et l'organisation de compétitions, Premier Class Soccer vous offre une opportunité unique. Vous pourrez :"
              subtitleClass="font-semibold text-lg md:text-xl lg:text-2xl text-[#FF4500] tracking-wide"
              titleClass="font-extrabold text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl leading-tight md:leading-tight mt-2 md:mt-3"
              contentClass="text-sm md:text-base lg:text-lg mt-2 md:mt-3 max-w-[90%] md:max-w-full mx-auto"
            />

            <Button2
              text="DEVENIR COACH OU ARBITRE"
              className="
                mt-6 md:mt-5
                bg-[#FF4500]
                px-5 py-2 
                md:px-5 md:py-2
                lg:px-6 lg:py-3
                rounded-lg shadow-md
                hover:bg-[#e03b00]
                transition duration-300
                text-xs md:text-sm lg:text-base
                w-fit mx-auto md:mx-0
              "
            />

            <BenefitsSection />
          </div>
        </div>
      </div>
    </div>
  );
};

export default JoinTeam;