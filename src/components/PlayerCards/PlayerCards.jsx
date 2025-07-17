import React from "react";
import { playersData } from "../DataFront";
import TransfertsSearch from "../TransfertsSearch/TransfertsSearch";
import Button from "../../ui-components/Button/Button";
import { useNavigate } from "react-router-dom"; // Importer useNavigate

const PlayerCards = ({ data = playersData }) => {
  const navigate = useNavigate(); // Initialiser la fonction de navigation

  // Fonction qui gère la redirection au clic sur le bouton
  const handleSearchClick = () => {
    navigate("/search-panel"); // Redirige vers la page SearchPanel
  };

  if (data.length === 0) {
    return <p className="text-center text-lg text-gray-500">Aucun joueur disponible.</p>;
  }

  const gradientStyle = {
    background: `linear-gradient(90deg, #FF4500 -50%, #292420 40%, #292420 100%)`
  };

  return (
    <div className="flex flex-col w-full">
      {/* TransfertsSearch avec le même background */}
      <div
        className="w-full p-12 flex flex-col sm:flex-row justify-end items-center gap-4"
        style={gradientStyle}
      >
        <TransfertsSearch />
        
        <Button
          text="Recherche précise"
          backgroundColor="bg-[#FF4500]"
          textColor="text-white"
          padding="px-8 py-2.5"
          onClick={handleSearchClick} // Ajouter l'action au clic
        />
      </div>

      {/* Grille des cartes */}
      <div
        className="pt-8 grid gap-2 grid-cols-1 md:grid-cols-2 md:p-2 md:gap-2 lg:grid-cols-2 lg:p-8 lg:gap-4 xl:grid-cols-3 place-items-center"
        style={gradientStyle}
      >
        {data.map((player) => (
          <div
            key={player.id}
            className="bg-black text-white rounded shadow-lg overflow-hidden border-2 border-[#FF4500] flex w-[356px] h-[290px] lg:w-[450px] lg:h-[210px] xl:w-[400px]"
          >
            <div className="relative">
              <img
                src={player.image}
                alt={player.name}
                className="w-full h-32 sm:h-48 object-cover"
                style={{ width: '154px', height: '290px' }}
              />
            </div>
            <div className="p-4 flex-1 justify-center">
              <div className="flex justify-between items-start mb-2">
                <h2 className="text-xl font-bold">{player.name}</h2>
                <button className="text-gray-400 hover:text-white">
                  <svg 
                    className="w-6 h-6" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path 
                      strokeLinecap="round" 
                      strokeLinejoin="round" 
                      strokeWidth={2} 
                      d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z"
                    />
                  </svg>
                </button>
              </div>
              <p className="text-orange-500 text-sm">{player.role}</p>
              <p className="text-orange-500 font-bold mt-1">{player.value}</p>
              <p className="mt-2 text-sm text-gray-300 line-clamp-2">{player.description}</p>
              <div className="mt-4 flex gap-2 flex-col md:flex-row">
                <button className="bg-white text-black px-4 py-2 rounded text-sm">
                  Voir détails
                </button>
                <button className="bg-[#FF4500] px-2 py-2 rounded text-sm">
                  Faire une offre
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlayerCards;
