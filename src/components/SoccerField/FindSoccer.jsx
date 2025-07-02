import { useState } from "react";
import SearchBar from "../../ui-components/SearchBar";
import Carousel from "../../ui-components/Carousel/Carousel";
import SoccerList from "./soccerList";
import SoccerDetail from "./soccerDetail";
import Button from "../../ui-components/Button/Button";
import Pagination from "../players/Pagination";
import { stadiums } from "../Data/DataJosue";
import ShowDetailModal from "./showDetailModal";
function FindSoccer() {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedSoccer, setSelectedSoccer] = useState(stadiums[0]); // Sélection par défaut du premier stade
  const [isModalOpen, setIsModalOpen] = useState(false); // Gérer l'état d'ouverture du modal
  const totalItems = stadiums.length;
  const itemsPerPage = 3;

  // Fonction pour ouvrir le modal
  const openModal = (soccer) => {
    setSelectedSoccer(soccer);
    setIsModalOpen(true);
  };

  // Fonction pour fermer le modal
  const closeModal = () => {
    setIsModalOpen(false);
  };
  return (
    <div>
      {/* Carrousel avec texte superposé */}
      <div className="relative xl:min-h-screen h-96 md:h-[480px] w-full overflow-hidden">
        <Carousel />

        {/* Contenu superposé sur le carrousel */}
        <div className="absolute top-1/2 left-0 transform -translate-y-1/2 w-full px-4 md:px-6 lg:px-8 xl:px-12 mt-1  sm:px-10 z-20 mx-auto container">
          <div className="text-white flex flex-col justify-center">
            <h1 className="text-2xl sm:text-4xl title lg:text-7xl my-3 text-custom-orange uppercase font-bold">
              Proposer ou trouver un
            </h1>
            <h1 className="text-2xl sm:text-5xl title lg:text-8xl text-white uppercase font-bold">
              Terrain
            </h1>
            <p className="text-white my-4 sm:my-6 text-lg md:text-xl font-serif">
              Rejoignez-nous pour vivre des moments inoubliables, révéler <br />{" "}
              votre talent et faire partie d'une communauté passionnée.
            </p>
            {/* Bouton */}
            <div className="my-4 justify-start flex w-44">
              <Button
                text="Proposer un terrain"
                backgroundColor="bg-[#FF4500]"
                textColor="text-white"
                padding="p-3"
              />
            </div>
          </div>
          <div className="mx-auto  hidden xl:hidden my-4 md:flex flex-col md:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <h1 className="text-white title uppercase text-2xl sm:text-3xl md:text-5xl lg:text-4xl font-bold">
              Tous les terrains
            </h1>
            <SearchBar />
          </div>
        </div>
      </div>

      {/* Section Recherche & Liste des terrains */}
      <div className="mx-auto px-3 sm:px-6 lg:px-12 bg-[#232323] py-8 ">
        <div className="md:hidden xl:flex my-4 flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0 container mx-auto">
          <h1 className="text-white title uppercase text-3xl  font-bold">
            Tous les terrains
          </h1>
          <SearchBar />
        </div>

        <div className="md:grid hidden md:mt-8 grid-cols-2 gap-4 space-y-8 md:space-y-0 w-full container mx-auto">
          {/* Liste des terrains */}
          <div className="space-y-6">
            <SoccerList
              setSelectedSoccer={setSelectedSoccer}
              selectedSoccer={selectedSoccer} // Ajout pour gestion du style
              openModal={openModal}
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
          {/* Détails du terrain sélectionné */}
          <div className="space-y-6">
            <SoccerDetail soccer={selectedSoccer} />
          </div>
        </div>

        <div className="md:hidden block container mx-auto">
          {/* Liste des terrains */}
          <div className="space-y-6">
            <SoccerList
              setSelectedSoccer={setSelectedSoccer}
              selectedSoccer={selectedSoccer} // Ajout pour gestion du style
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
        <ShowDetailModal soccer={selectedSoccer} closeModal={closeModal} />
      )}
    </div>
  );
}

export default FindSoccer;
