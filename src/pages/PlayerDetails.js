import React from "react";
import Layout from "../layouts/LayoutComponent";
import img1 from "../assets/bgplayer.jpg";
import Carousel from "../ui-components/Carousel/Carousel";
import playerPic from "../assets/mbappe.png";
import CalendarNav from "../components/calendar/CalendarNav";
import MatchListGroupedCopy from "../components/MatchList/MatchListGroupedCopy";

const PlayerDetails = () => {
  const images = [img1];

  return (
    <Layout>
      <div className="relative w-full min-h-screen overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Carousel
            images={images}
            className="absolute inset-0 h-full w-full z-0"
          />
          <div className="absolute inset-0 bg-black/90 z-10 pointer-events-none" />
        </div>

        <div className="absolute top-1/2 right-1/2 w-[300px] h-[300px] -translate-x-1/2 -translate-y-1/2 bg-orange-600/30 rounded-full blur-3xl z-20 pointer-events-none" />

        {/* Contenu principal */}
        <div className="relative z-30 p-8 max-w-6xl mx-auto text-white">
          {/* Infos joueur */}
          <div className="flex justify-between gap-6 items-start bg-white/5 p-6 rounded-md">
            <div className="flex gap-6 items-center">
              <img
                src={playerPic}
                alt="Kylian Mbappe"
                className="w-32 h-32 rounded-md object-cover border border-orange-600"
              />
              <div>
                <h1 className="text-2xl font-bold">Kylian Mbappe</h1>
                <p className="text-sm text-gray-300">
                  Poste :{" "}
                  <span className="text-orange-500">
                    Attaquant - Avant-centre
                  </span>{" "}
                  / Numéro de maillot : <span className="text-white">#9</span>
                  <br />
                  Lieu de naissance : Paris - France / Age : 26 ans
                  <br />
                  Taille : 178cm / Poids : 73 kg
                </p>
              </div>
            </div>

            <div className="right-1 bottom-1 -pl-15">
              <p className="text-sm text-gray-400">Equipe du club :</p>
              <p>
                <span className="text-orange-500">Real Madrid</span>
                <br />
                National Team : <span className="text-orange-500">France</span>
              </p>
            </div>
          </div>

          <div className="flex justify-end m-4">
            <button className="mt-4 bg-orange-600 text-white px-4 py-2 rounded hover:bg-orange-700">
              Acheter le joueur
            </button>
          </div>

          {/* Tabs */}
          <div className="mt-6 flex gap-4 border-b border-gray-700">
            <button className="pb-2 border-b-2 border-orange-500 text-orange-500 font-semibold">
              Matchs
            </button>
            <button className="pb-2 text-gray-400">Statistique</button>
          </div>

          <div className="bg-white/10 rounded-sm py-8 px-2 items-center justify-center m-4 space-y-4">
            <CalendarNav />
            <MatchListGroupedCopy />
          </div>

          <div className="mt-10">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-white text-lg font-semibold">
                Autres joueurs de la même équipe
              </h3>
              <button className="text-orange-500 text-sm underline">
                Voir tous les membres de l'équipe
              </button>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default PlayerDetails;
