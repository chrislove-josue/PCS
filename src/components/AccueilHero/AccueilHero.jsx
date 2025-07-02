import React from 'react'
import Carousel from '../../ui-components/Carousel/Carousel'
import Carousel_text from '../../ui-components/Carousel_text/Carousel_text'
import NextMatchCard from '../NextMatchCard/NextMatchCard'

const AccueilHero = () => {
  return (
    <div className="container relative w-full h-screen mx-auto overflow-hidden">
      {/* Background Carousel */}
      <Carousel />

      {/* Content Container */}
      <div className="absolute inset-0 z-10">
        <div className="container h-full px-4 mx-auto md:mx-6 lg:mx-8">
          <div className="flex flex-col items-center justify-between h-full py-12 lg:flex-row ">
            {/* Left Side - Carousel Text */}
            <div className="flex flex-col items-center w-full mb-8 lg:w-1/2 lg:mb-0 lg:items-start sm:w-4/5">
              <Carousel_text 
                subtitle="BIENVENU SUR"
                title="PREMIER CLASS SOCCER"
                content="Rejoignez-nous pour vivre des moments inoubliables, révéler votre talent et faire partie d'une communauté passionnée."
                buttonText="INSCRIVEZ-VOUS"
                className="flex flex-col items-center lg:items-start"
                subtitleClass="text-stone-300 text-2xl md:text-4xl mb-4 text-center"
                titleClass="text-white text-4xl md:text-7xl font-bold mb-1 text-center lg:text-left w-full"
                contentClass="text-white text-base md:text-lg mb-8 text-center lg:text-left w-full"
                buttonClass="bg-[#FF4500] text-white px-8 font-semibold py-3 rounded hover:bg-[#FF5722] transition-colors self-center lg:self-start"
              />
            </div>

            {/* Right Side - Next Match Card */}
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