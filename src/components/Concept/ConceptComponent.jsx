import React, { useState } from "react";
import Carousel from "../../ui-components/Carousel/Carousel";
import PcsConcept from "./PcsConcept";
import TournamentFormat from "./TournamentFormat";
import CompetitionDescription from "./CompetitionDescription";

const ConceptComponent = () => {
  const [showIntro, setShowIntro] = useState(false);

  if (showIntro) {
    return (
      <>
<section className="relative w-full h-screen md:h-[450px]">
  {/* Carousel avec z-0 */}
  <div className="absolute inset-0 z-0">
    <Carousel className="w-full h-full object-cover" />
  </div>

  {/* Overlay sombre au-dessus du carousel */}
  <div className="absolute inset-0 bg-black bg-opacity-60 z-10" />

  {/* Texte avec barre verticale à gauche */}
  <div className="absolute inset-0 z-20 flex items-center justify-start px-6">
    <div className="flex items-center">
      {/* Barre verticale */}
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
          <TournamentFormat />
          <CompetitionDescription />
        </section>

      </>
    );
  }

  return (
<section
  className="relative bg-transparent px-4 py-6 sm:p-6 overflow-hidden"
  style={{
    backgroundImage: "url(/assets/images/public/conceptimg.png)",
    backgroundSize: "cover",
    backgroundPosition: "center",
  }}
>
  <div className="container mx-auto overflow-hidden">
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-12">
      {/* Texte gauche */}
      <div className="flex items-center sm:h-[500px] sm:col-span-3">
        <div className="bg-white w-2 h-full mr-4 sm:mr-6 rounded-lg shadow-[0_0_15px_10px_rgba(255,140,0,0.7)]" />

        <div className="text-white uppercase justify-center ml-2 sm:ml-4">
          {/* Titre principal */}
          <div className="text-2xl sm:text-4xl mb-2 title sm:mb-3 break-words">
            <span className="text-custom-orange">Bienvenue dans</span>
            <span className="text-white ml-1">premier class soccer</span>
          </div>

          {/* Slogans */}
          <div className="text-3xl sm:text-5xl lg:text-6xl font-bold mb-2 sm:mb-3 break-words">
            Entrez dans un <span className="text-custom-orange">nouveau</span>
          </div>
          <div className="text-xl sm:text-4xl lg:text-5xl font-bold mb-2 sm:mb-3 break-words">
            <span className="text-custom-orange">championnat</span> et bien
          </div>
          <div className="text-lg sm:text-3xl lg:text-5xl font-bold mb-2 sm:mb-3 break-words">
            plus encore
          </div>

          {/* Bouton */}
          <button
            onClick={() => setShowIntro(true)}
            className="bg-white title font-bold text-custom-orange w-full max-w-[180px] py-2 px-6 mt-4 sm:mt-6"
            aria-label="Entrer dans le championnat Premier Class Soccer"
          >
            Entrez
          </button>
        </div>
      </div>

      {/* Image droite */}
      <div className="sm:h-[500px] sm:col-span-2">
        <img
          src="/assets/images/public/mbappe.png"
          alt="Image Concept"
          className="w-full h-full object-cover rounded-lg"
        />
      </div>
    </div>
  </div>
</section>

  );
};

export default ConceptComponent;
