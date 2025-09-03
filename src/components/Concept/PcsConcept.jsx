import React from "react";
import target from "../../assets/target.png";
import { Link } from "react-router-dom";
import RulesSection from "./RulesSection";
import ObjectifsComponent from "./ObjectifsComponent";

function PcsConcept() {
  const cards = [
    {
      id: 1,
      title: "Équipe",
      description: "Inscrire une équipe",
      link: "/equipe",
    },
    {
      id: 2,
      title: "Joueurs",
      description: "Inscrire un joueur",
      link: "/joueurs",
    },
    {
      id: 3,
      title: "Terrain",
      description: "Référencer un terrain",
      link: "/terrain",
    },
    {
      id: 4,
      title: "Arbitre",
      description: "Devenir arbitre",
      link: "/arbitre",
    },
    {
      id: 5,
      title: "Match/Tournoi",
      description: "Créer un tournoi",
      link: "/tournoi",
    },
    {
      id: 6,
      title: "Partenaire",
      description: "Devenir un partenaire",
      link: "/partenaire",
    },
    {
      id: 7,
      title: "Événement",
      description: "Annoncer un événement",
      link: "/evenement",
    },
  ];

  return (
    <section>
      <section className="bg-[#2e2e2e] text-white  py-12">
        <div className="max-w-6xl px-4 mx-auto mb-16 space-y-16 md:px-6 lg:px-8">
          {/* Mission */}
          <div className="p-6 border border-orange-500 rounded-lg">
            <img
              src={target}
              alt="target Icon"
              className="w-10 h-10 mb-4"
              style={{ filter: "brightness(0) invert(1)" }}
            />
            <h3 className="mb-2 text-lg font-semibold text-orange-400 uppercase">
              Mission
            </h3>
            <p className="text-base leading-relaxed md:text-lg">
              Notre mission est de révéler les talents cachés et de fournir aux
              joueurs amateurs les moyens de se développer dans leur carrière
              footballistique. Nous croyons que chaque joueur mérite une chance
              de briller, et Premier Class Soccer est l’endroit idéal pour faire
              ses preuves.
            </p>
          </div>
        </div>

        {/* Objectifs avec image + carousel */}
        <section className="my-12 bg-black ">
          <ObjectifsComponent />
        </section>

        <section className="max-w-6xl px-4 mx-auto my-20 text-white sm:px-6 lg:px-8">
          <div className="pl-4 my-6 mb-6 border-l-4 border-orange-600">
            <h2 className="text-2xl font-bold md:text-3xl lg:text-4xl title">
              S'inscrire
            </h2>
          </div>

          {/* Cartes d’inscription */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-4 ">
            {cards.map((card) => (
              <div
                key={card.id}
                className="flex flex-col justify-between p-6 transition duration-300 bg-black rounded-l-lg shadow-md"
                style={{ borderLeft: "4px solid #FF4500" }}
              >
                <div>
                  <div className="flex items-center mb-3">
                    <img
                      src={target}
                      alt="target Icon"
                      className="mr-3 text-3xl"
                      style={{ filter: "brightness(0) invert(1)" }}
                    />
                    <h4 className="text-xl font-bold">{card.title}</h4>
                  </div>
                  {/* <p className="mb-4 text-sm text-left text-gray-300">{card.description}</p> */}
                </div>
                <div className="mt-4 text-left">
                  <Link to={card.link}>
                    <button className="px-4 py-2 text-white transition duration-200 bg-orange-600 text-md title hover:bg-orange-700">
                      S'inscrire
                    </button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </section>
      </section>

      <section>
        <div className="max-w-6xl pt-10 mx-auto">
          <RulesSection />
        </div>
      </section>
    </section>
  );
}

export default PcsConcept;
