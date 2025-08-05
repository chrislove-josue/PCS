import React from 'react';
import DeveloperCard from './DeveloperCard';

const DeveloperSection = () => {
  return (
    <div className="flex flex-col bg-gradient-to-b from-[#2e2e2e] to-[#1e1e1e] p-12 shadow-lg w-full">
       
      <div className="w-full max-w-6xl mx-auto mb-8  px-4">
        <div className="flex items-center mb-4">
          <div className="w-2 h-10 bg-[#FF4500] mr-4"></div> 
          <h2 className="text-white text-3xl font-semibold">
            Pour Les Agents De Développement
          </h2>
        </div>

        <p className="text-gray-300 text-lg">
          Si vous êtes un professionnel du développement avec une passion pour le sport, Premier Class Soccer vous invite à :
        </p>
      </div>

      <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-6xl mx-auto  px-4">
        
        <div className="flex flex-col space-y-6 w-full md:w-1/2">
          <DeveloperCard text="Une Part des Bénéfices générés par les compétitions et les transactions." />
          <DeveloperCard text="Avoir un Impact Réel sur la structuration et la réussite du projet." />
          <DeveloperCard text="Utiliser des Outils Digitaux Avancés pour optimiser la gestion et l'organisation des événements sportifs." />
        </div>

        <div className="relative md:w-1/2 flex justify-center mt-6 md:mt-0">
          <img
            src="/assets/images/public/french_mr.jpg"
            alt="Developer"
            className="shadow-lg w-[90%] md:w-auto md:max-w-xs lg:max-w-sm xl:max-w-md transform translate-x-6"
          />
        </div>
      </div>

    </div>
  );
};

export default DeveloperSection;
