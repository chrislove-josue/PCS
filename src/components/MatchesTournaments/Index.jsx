import { useState } from "react";
import SearchBar from "../../ui-components/SearchBar";
import Carousel from "../../ui-components/Carousel/Carousel";
import Button from "../../ui-components/Button/Button";
import Pagination from "../players/Pagination";
import TournamentList from "./tournamentList";
import TournamentDetail from "./tournamentDetail";
import { tournaments } from "../Data/DataJosue";
import ShowDetailModal from "./showDetailModal";

function Index() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedTournament, setSelectedTournament] = useState(tournaments[0]); // Sélection par défaut du premier tournoi
  const [isModalOpen, setIsModalOpen] = useState(false); // Gérer l'état d'ouverture du modal

  const totalItems = tournaments.length;
  const itemsPerPage = 5;

  // Fonction pour ouvrir le modal
  const openModal = (tournament) => {
    setSelectedTournament(tournament); // Mise à jour correcte de l'état
    setIsModalOpen(true);
  };
  
  

  // Fonction pour fermer le modal
  const closeModal = () => {
    setIsModalOpen(false);
  };
  return (
    <div>
      {/* Carrousel avec texte superposé */}
      <div className="relative xl:min-h-screen h-96 md:h-[450px] w-full overflow-hidden">
        <Carousel />

        {/* Contenu superposé sur le carrousel */}
        <div className="absolute top-1/2 left-0 transform -translate-y-1/2 w-full px-4 md:px-6 lg:px-8 xl:px-12 mt-1  sm:px-10  z-20 mx-auto container">
          <div className="text-white  flex flex-col justify-center ">
            <h1 className="text-2xl title sm:text-3xl lg:text-4xl my-2 text-custom-orange uppercase font-bold">
              Proposer ou trouver un
            </h1>
            <h1 className="text-4xl title sm:text-5xl lg:text-8xl text-white uppercase font-bold">
              Match ou tournoi
            </h1>
            <p className="text-white my-2 sm:my-8 text-lg sm:text-xl font-serif">
              Rejoignez-nous pour vivre des moments inoubliables, révéler <br />
              votre talent et faire partie d'une communauté passionnée.
            </p>
            {/* Bouton */}
            <div className="my-4 justify-start flex w-72">
              <Button
                text="Proposer un match ou un tournois"
                backgroundColor="bg-[#FF4500]"
                textColor="text-white"
                padding="p-3"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Section Recherche & Liste des tournois */}
      <div className="mx-auto px-3 sm:px-6 lg:px-12 bg-[#232323] py-8">
        <div className="my-4 sm:space-x-2 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0 container mx-auto">
          <h1 className="text-white title text-2xl uppercase md:text-4xl lg:text-5xl font-bold">
            Tous les évènements
          </h1>
          <SearchBar />
        </div>

        <div className="md:grid hidden md:mt-8 grid-cols-2 gap-4 space-y-8 md:space-y-0 w-full container mx-auto">
          {/* Liste des tournois */}
          <div className="space-y-6">
            <TournamentList 
              setSelectedTournament={setSelectedTournament} 
              selectedTournament={selectedTournament} // Ajout pour gestion du style
              openModal={openModal} // Passer la fonction openModal

            />
            <div className="flex justify-center mt-12">
              <Pagination
                totalItems={totalItems}
                itemsPerPage={itemsPerPage}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
              />
            </div>
          </div>

          {/* Détails du tournoi sélectionné */}
          <div>
            {selectedTournament ? (
              <TournamentDetail tournament={selectedTournament} />
            ) : (
              <p className="text-white text-center">Sélectionnez un tournoi pour voir les détails.</p>
            )}
          </div>
        </div>

        <div className="md:hidden block container mx-auto">
          {/* Liste des terrains */}
          <div className="space-y-6">
            <TournamentList 
              setSelectedTournament={setSelectedTournament} 
              selectedTournament={selectedTournament} // Ajout pour gestion du style
              openModal={openModal} // Passer la fonction openModal

            />
            {/* Pagination */}
            <div className="flex justify-center mt-12">
              <Pagination
                totalItems={totalItems}
                itemsPerPage={itemsPerPage}
                currentPage={currentPage}
                setCurrentPage={setCurrentPage}
                
              />
            </div>
          </div>
        </div>
      </div>
       {/* Modal pour afficher le détail de l'arbitre sélectionné */}
       {isModalOpen && (
        <ShowDetailModal tournament={selectedTournament} closeModal={closeModal} />
      )}
    </div>
  );
}

export default Index;
