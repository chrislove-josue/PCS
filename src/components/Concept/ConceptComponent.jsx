import React, { useState } from "react";
import Carousel from "../../ui-components/Carousel/Carousel";
import PcsConcept from "./PcsConcept";
import TournamentFormat from "./TournamentFormat";
import CompetitionDescription from "./CompetitionDescription";
import ConceptSection from "./ConceptSection";
import Button from "../../ui-components/Button/Button";

const ConceptComponent = () => {
  const [showIntro, setShowIntro] = useState(false);

  if (showIntro) {
    return (
      <>
        <section className="relative w-full h-screen md:h-[450px] ">
          {/* Carousel avec z-0 */}
          <div className="absolute inset-0 z-0">
            <Carousel className="object-cover w-full h-full" />
          </div>

          {/* Overlay sombre au-dessus du carousel */}
          <div className="absolute inset-0 z-10 bg-black bg-opacity-60" />

          {/* Texte avec barre verticale à gauche */}
          <div className="absolute inset-0 z-20 flex items-center justify-start px-6 mx-auto max-w-7xl">
            <div className="flex items-center">
              {/* Barre verticale */}
              <div className="w-2 h-60 bg-white rounded-full shadow-[0_0_15px_10px_rgba(255,140,0,0.8)] mr-6" />

              {/* Texte principal */}
              <div className="text-left text-white uppercase drop-shadow-xl">
                <h1 className="text-4xl font-extrabold sm:text-5xl md:text-8xl title">
                  PREMIER CLASS SOCCER,
                </h1>
                <h2 className="text-4xl font-extrabold sm:text-5xl md:text-8xl title">
                  LE CHAMPIONNAT
                </h2>

                 <Button
                            backgroundColor="bg-[#FF4500]"
                            textColor="text-white"
                            text="télécharger accords et contrats"
                            padding="px-8 py-2"
                            width="w-90"
                            fontSize="text-sm"
                            borderRadius="rounded"
                            className="font-normal uppercase"
                          />
              </div>
            </div>
          </div>
        </section>


        <section >
          <ConceptSection />
          <PcsConcept />
          <TournamentFormat />
          <CompetitionDescription />
        </section>

      </>
    );
  }

  return (
    <section
      className="relative px-4 py-6 overflow-hidden bg-transparent"
      style={{
        backgroundImage: "url(/assets/images/public/conceptimg.png)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex justify-between px-4 pb-24 md:items-center md:px-8">
          {/* Texte gauche */}
          <div className="flex items-center w-full lg:w-3/5 sm:col-span-3">
            <div className="bg-white w-2 h-full md:h-[350px] mr-4 sm:mr-6 rounded-lg shadow-[0_0_15px_10px_rgba(255,140,0,0.9)] opacity-75" />

            <div className="justify-center ml-2 text-white uppercase sm:ml-4">
              {/* Titre principal */}
              <div className="text-2xl break-words sm:text-4xl title">
                <span className="text-custom-orange">Bienvenue dans</span>
                <span className="ml-1 text-white">premier class soccer</span>
              </div>

              {/* Slogans */}
              <div className="text-3xl font-bold break-words sm:text-5xl title lg:text-7xl ">
                Entrez dans un <span className="text-custom-orange">nouveau</span>
              </div>
              <div className="text-xl font-bold break-words title sm:text-4xl lg:text-7xl ">
                <span className="text-custom-orange">championnat</span> et bien
              </div>
              <div className="text-lg font-bold break-words title sm:text-3xl lg:text-7xl ">
                plus encore
              </div>

              {/* Bouton */}
              <button
                onClick={() => setShowIntro(true)}
                className="bg-white title font-bold text-custom-orange w-full max-w-[180px] py-2 px-6 mt-3 md:mt-5"
                aria-label="Entrer dans le championnat Premier Class Soccer"
              >
                Entrez
              </button>
            </div>
          </div>

          {/* Image droite */}
          <div className="w-full lg:w-2/5 sm:col-span-2">
            <img
              src="/assets/images/public/mbappe.png"
              alt="Image Concept"
              className="object-cover w-full h-full opacity-100"
            />
          </div>
        </div>
      </div>
    </section>

  );
};

export default ConceptComponent;
