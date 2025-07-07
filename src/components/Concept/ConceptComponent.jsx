import React, { useState } from "react";
import Carousel from "../../ui-components/Carousel/Carousel";
import PcsConcept from "./PcsConcept";

const ConceptComponent = () => {
  const [showIntro, setShowIntro] = useState(false);

  if (showIntro) {
    return (
      <>
        <section className="relative w-full h-screen md:h-[450px]">
          {/* Carousel */}
          <Carousel className="h-[450px]" />

          {/* Overlay sombre */}
          <div className="absolute inset-0 bg-black bg-opacity-60 z-10" />

          {/* Texte avec barre à gauche */}
          <div className="absolute inset-0 z-20 flex items-center justify-start px-6">
            <div className="flex items-center">
              {/* Barre verticale à gauche */}
              <div className="w-2 h-40 bg-orange-400 rounded-full shadow-[0_0_15px_6px_rgba(255,140,0,0.8)] mr-6" />

              {/* Texte principal */}
              <div className="text-white uppercase text-left drop-shadow-xl">
                <h1 className="text-4xl sm:text-6xl font-extrabold leading-tight title">
                  PREMIER CLASS SOCCER,
                </h1>
                <h2 className="mt-4 text-xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold tracking-wide">
                  LE CHAMPIONNAT
                </h2>
              </div>
            </div>
          </div>
        </section>

        <section>
          <PcsConcept />
        </section>
      </>
    );
  }

  return (
    <section
      className="bg-transparent p-6 container mx-auto"
      style={{
        backgroundImage: "url(/assets/images/public/conceptimg.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-12">
        {/* Texte gauche */}
        <div className="flex items-center sm:h-[500px] sm:col-span-3">
          <div className="bg-white w-2 h-full mr-4 sm:mr-6 rounded-lg shadow-[0_0_15px_10px_rgba(255,140,0,0.7)]" />

          <div className="text-white uppercase justify-center ml-4">
            <div className="text-4xl mb-2 title sm:mb-3">
              <span className="text-custom-orange">Bienvenue dans</span>
              <span className="text-white ml-2">premier class soccer</span>
            </div>

            <div className="text-5xl title font-bold sm:text-6xl lg:text-7xl mb-2 sm:mb-3 whitespace-nowrap">
              Entrez dans un <span className="text-custom-orange">nouveau</span>
            </div>
            <div className="text-2xl title font-bold sm:text-6xl lg:text-7xl mb-2 sm:mb-3 whitespace-nowrap">
              <span className="text-custom-orange">championnat</span> et bien
            </div>
            <div className="text-xl title font-bold sm:text-5xl lg:text-7xl mb-2 sm:mb-3 whitespace-nowrap">
              plus encore
            </div>

            <button
              onClick={() => setShowIntro(true)}
              className="bg-white title font-bold text-custom-orange w-[150px] sm:w-[180px] py-2 px-6 mt-4 sm:mt-6"
              aria-label="Entrer dans le championnat Premier Class Soccer"
            >
              Entrez
            </button>
          </div>
        </div>

        {/* Image droite */}
        <div className="sm:h-[500px]  sm:col-span-2">
          <img
            src="/assets/images/public/mbappe.png"
            alt="Image Concept"
            className="w-full h-full object-cover rounded-lg"
          />
        </div>
      </div>
    </section>
  );
};

export default ConceptComponent;
