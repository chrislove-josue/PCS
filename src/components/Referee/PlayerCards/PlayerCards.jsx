import React, { useState } from "react";
import {refereeData } from "../../DataFront";
import TransfertsSearch from "../../TransfertsSearch/TransfertsSearch";
import ModalOffre from "./ModalOffre";
import SearchPanel from "../SearchPanel";
import DetailsPlayer from "./DetailsPlayer";
import Carousel from "../../../ui-components/Carousel/Carousel";

// Composant de détails intégré
const PlayerDetail = ({ player }) => {
  return (
    <div className="relative w-full min-h-screen p-6 text-white">
      <div className="absolute inset-0 z-0">
        {/* Assure-toi que Carousel a une hauteur */}
        <Carousel className="w-full h-full opacity-25" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto">

        <div className="flex flex-col items-center gap-8 md:flex-row">
          <DetailsPlayer player={player} />
        </div>
      </div>
    </div>
  );
};



const PlayerCards = ({ data = refereeData }) => {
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
      <div className="flex items-center justify-center w-full min-h-screen" >
         <div className="absolute inset-0 z-0">
        {/* Assure-toi que Carousel a une hauteur */}
        <Carousel className="w-full h-full opacity-25" />
      </div>
        <p className="text-lg text-center text-gray-500">Aucun joueur disponible.</p>
      </div>
    );
  }

  return (
    <section>
      <SearchPanel />

      <div className="flex flex-col w-full" style={gradientStyle}>
        <div className="w-full max-w-6xl px-2 pb-16 mx-auto lg:pb-32">
          {/* Zone de recherche */}
          <div className="flex flex-col items-start justify-between gap-4 px-4 pt-8 md:flex-row">
            <h1 className="text-4xl font-s emibold text-white title">Trouver un arbitre</h1>
            <TransfertsSearch />
          </div>

          {/* Grille des cartes */}
        <div className="grid grid-cols-1 gap-6 py-12 sm:grid-cols-2 xl:grid-cols-3 place-items-center">
  {data.map((player) => (
    <div
      key={player.id}
      className="bg-[#1f1f1f] text-white border-2 border-[#FF4500] w-[350px] h-[240px] flex"
    >
      <div className="w-[140px] h-full overflow-hidden">
        <img
          src={player.image}
          alt={player.name}
          className="object-cover h-full w-full"
        />
      </div>

      <div className="flex flex-col justify-between p-3 py-2 flex-1">
        <div className="subtitle">
          <h2 className="text-lg font-bold">{player.name}</h2>
          <p className="text-sm text-orange-500">{player.role}</p>
          <p className="text-sm mt-1">Âge : {player.age} ans</p>
          <p className="text-sm">Certification : {player.certification}</p>
          <p className="text-sm">Niveau d’arbitrage : {player.niveau}</p>
          <p className="text-sm">
            Langue(s) : {player.langues.join(", ")}
          </p>
        </div>

        <div className="flex gap-2 mt-2">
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
            Réserver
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
