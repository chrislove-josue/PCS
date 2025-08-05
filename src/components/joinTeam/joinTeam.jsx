// JoinTeam.js
import React from 'react';
import HeroSection from './HeroSection';
import Carousel from '../../ui-components/Carousel/Carousel';
const JoinTeam = () => {
  return (
    <section>
        <section className="bg-black text-white">
          <div className="relative w-full bg-black">
            {/* Carousel arrière-plan */}
            <div className="absolute inset-0 z-0 h-full">
              <Carousel className="w-full h-full opacity-45" />
            </div>
  
            {/* Contenu au-dessus */}
            <div className="relative z-10 max-w-6xl px-4 mx-auto">
              <HeroSection />
  
            </div>
          </div>
  
        </section>
      </section>
  );
};

export default JoinTeam;