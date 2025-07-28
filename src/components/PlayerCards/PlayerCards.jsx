import React, { useState } from "react";
import { playersData } from "../DataFront";
import TransfertsSearch from "../TransfertsSearch/TransfertsSearch";
import ModalOffre from "./ModalOffre";
import SearchPanel from "../SearchPanel/SearchPanel";
import DetailsPlayer from "./DetailsPlayer";
import Carousel from "../../ui-components/Carousel/Carousel";

// Composant de détails intégré
// Composant de détails intégré
const PlayerDetail = ({ onBack, player }) => {
  return (
    <div className="relative w-full min-h-screen  text-white p-6">
      <div className="absolute inset-0 z-0">
        {/* Assure-toi que Carousel a une hauteur */}
        <Carousel className="w-full h-full opacity-25" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">
        <button
          onClick={onBack}
          className="bg-[#FF4500] text-white px-4 py-2 mb-6 rounded hover:bg-orange-600 transition"
        >
          ← Retour à la liste
        </button>

        <div className="flex flex-col md:flex-row items-center gap-8">
          <DetailsPlayer player={player} />
        </div>
      </div>
    </div>
  );
};



const PlayerCards = ({ data = playersData }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  const handleOpenModal = (player) => {
    setSelectedPlayer(player);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedPlayer(null);
  };

  const handleShowDetails = (player) => {
    setSelectedPlayer(player);
    setShowDetails(true);
  };

  const gradientStyle = {
    background: `linear-gradient(90deg, #FF4500 -50%, #292420 40%, #292420 100%)`,
    minHeight: "100vh",
  };

  // Affichage détails du joueur
  if (showDetails && selectedPlayer) {
    return (
      <div className="w-full" style={gradientStyle}>
        <PlayerDetail
          player={selectedPlayer}
          onBack={() => {
            setShowDetails(false);
            setSelectedPlayer(null);
          }}
        />
      </div>
    );
  }

  // Si aucun joueur
  if (data.length === 0) {
    return (
      <div className="w-full min-h-screen flex justify-center items-center" style={gradientStyle}>
        <p className="text-center text-lg text-gray-500">Aucun joueur disponible.</p>
      </div>
    );
  }

  return (
    <section>
            <SearchPanel/>

        <div className="flex flex-col w-full" style={gradientStyle}>
      <div className="mx-auto max-w-6xl w-full px-2">
        {/* Zone de recherche */}
        <div className="flex flex-col md:flex-row items-start justify-between gap-4 pt-8 px-4">
          <h1 className="text-white font-semibold title text-4xl">Acheter un joueur</h1>
          <TransfertsSearch />
        </div>

        {/* Grille des cartes */}
        <div className="py-12 grid gap-6 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 place-items-center">
          {data.map((player) => (
            <div
              key={player.id}
              className="bg-black text-white overflow-hidden border-2 border-[#FF4500] flex w-[350px] h-[240px]"
            >
              <div className="relative">
                <img
                  src={player.image}
                  alt={player.name}
                  className="object-cover h-full w-[140px]"
                />
              </div>
              <div className="p-3 flex-1 flex flex-col justify-between">
                <div>
                  <h2 className="text-lg font-bold">{player.name}</h2>
                  <p className="text-orange-500 text-sm">{player.role}</p>
                  <p className="text-orange-500 font-bold mt-1">{player.value}</p>
                  <p className="mt-2 text-sm text-gray-300 line-clamp-4">{player.description}</p>
                </div>
                <div className="flex gap-2 mt-4 flex-wrap">
                  <button
                    className="bg-white text-black px-2 py-1 text-[10px]"
                    onClick={() => handleShowDetails(player)}
                  >
                    Voir détails
                  </button>
                  <button
                    className="bg-[#FF4500] text-white px-2 py-1 text-[10px]"
                    onClick={() => handleOpenModal(player)}
                  >
                    Faire une offre
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Modal d'offre */}
        <ModalOffre
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          player={selectedPlayer}
        />
      </div>
    </div>
    </section>
  );
};

export default PlayerCards;
