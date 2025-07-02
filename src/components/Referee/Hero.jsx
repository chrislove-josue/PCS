import { useState, React } from "react";
import Carousel from "../../ui-components/Carousel/Carousel";
import Button from "../../ui-components/Button/Button";
import SearchBar from "../../ui-components/SearchBar";
import Card from "../../ui-components/cardJosue/Card";
import Accuracy from "../../assets/Accuracy.png";
import RefereeList from "./refereeList";
import Layout from "../../layouts/LayoutComponent";
import RefereeDetail from "./refereeDetail";
import Pagination from "../players/Pagination";
import { referees } from "../Data/DataJosue";
import ShowDetailModal from "./showDetailModal"; // Importer le modal

const Index = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedReferee, setSelectedReferee] = useState(referees[0]);
  const [isModalOpen, setIsModalOpen] = useState(false); // Gérer l'état d'ouverture du modal

  const totalItems = referees.length;
  const itemsPerPage = 3;
  const cards = [
    {
      id: 1,
      icon: Accuracy,
      description:
        "Participer Activement à la gestion et à la supervision des matchs et tournois.",
    },
    {
      id: 2,
      icon: Accuracy,
      description:
        "Bénéficier d'une Rémunération Attrayante pour vos services et votre expertise.",
    },
    {
      id: 3,
      icon: Accuracy,
      description:
        "Accéder à une Formation Continue pour perfectionner vos compétences.",
    },
  ];

  // Fonction pour ouvrir le modal
  const openModal = (referee) => {
    setSelectedReferee(referee);
    setIsModalOpen(true);
  };

  // Fonction pour fermer le modal
  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <Layout>
      {/* Section Carrousel en pleine page */}
      <div className=" relative xl:min-h-screen sm:h-[660px] md:h-[600px] lg:h-[595px]  h-96 w-full overflow-hidden">
        <Carousel />
        {/* Contenu superposé sur le carrousel */}
        <div className="absolute top-1/2 left-0 transform -translate-y-1/2 w-full px-4 md:px-6 lg:px-8 xl:px-12 mt-1  sm:px-10 md:mt-2 xl:mt-10 z-20 mx-auto">
          <div className="text-white title md:w-5/6 flex flex-col justify-center">
            <h2 className="text-xl sm:text-2xl md:text-3xl">
              Si vous êtes passionné par le sport et souhaitez
            </h2>
            <h1 className="text-2xl sm:text-4xl lg:text-7xl my-3 text-custom-orange uppercase font-bold">
              jouer un rôle <span className="text-white">clé dans la</span>
            </h1>
            <h1 className="text-2xl sm:text-4xl lg:text-7xl mb-3 text-custom-orange uppercase font-bold">
              gestion et l’organisation
            </h1>
            <h1 className="text-2xl sm:text-4xl lg:text-7xl text-white uppercase font-bold">
              de compétitions
            </h1>
          </div>
          <div className="my-4 flex flex-col-reverse sm:flex-row justify-between gap-y-4 sm:gap-y-0">
            <p className="text-white text-lg sm:text-xl lg:text-2xl">
              Premier Class Soccer vous offre une opportunité unique.
              <br /> Vous pourrez :
            </p>
            <div className="w-36">
              <Button
                text="Devenir Arbitre"
                backgroundColor="bg-[#FF4500]"
                textColor="text-white"
                padding="p-3"
              />
            </div>
          </div>
          <div className="hidden md:flex">
            <div className="grid md:grid-cols-2 mt-6 lg:grid-cols-3 gap-4 md:gap-10 lg:gap-8 mx-auto">
              {cards.map((card) => (
                <div
                  key={card.id}
                  className="rounded-lg bg-transparent shadow-lg flex flex-col items-center text-center"
                  style={{ boxShadow: "0 2px 5px #FF4500" }}
                >
                  <Card icon={card.icon} description={card.description} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="w-full flex  md:hidden bg-[#232323] py-16 px-4 mx-auto">
        <div className="grid grid-cols-1 gap-6 mx-auto">
          {cards.map((card) => (
            <div
              key={card.id}
              className="rounded-lg bg-transparent shadow-lg flex flex-col items-center text-center"
              style={{ boxShadow: "0 2px 5px #FF4500" }}
            >
              <Card icon={card.icon} description={card.description} />
            </div>
          ))}
        </div>
      </div>

      {/* Section Recherche & Liste des arbitres */}
      <div className="mx-auto px-6 bg-[#232323] pt-20 pb-8">
        <div className="flex flex-col md:flex-row justify-between space-y-6 md:space-y-0 items-start w-full mb-6 mx-auto">
          <h1 className="text-white uppercase title text-2xl sm:text-3xl md:text-5xl font-semibold">
            Trouver un arbitre
          </h1>
          <SearchBar className="w-full md:w-auto" />
        </div>

        <div className="md:grid hidden  grid-cols-2 gap-4 space-y-8 md:space-y-0 w-full mx-auto">
          <div className="space-y-6">
            <RefereeList
              setSelectedReferee={setSelectedReferee}
              selectedReferee={selectedReferee}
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

          <RefereeDetail referee={selectedReferee} />
        </div>

        <div className="md:hidden block container mx-auto">
          <div className="space-y-6 ">
            <RefereeList
              setSelectedReferee={setSelectedReferee}
              selectedReferee={selectedReferee}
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
        <ShowDetailModal referee={selectedReferee} closeModal={closeModal} />
      )}
    </Layout>
  );
};

export default Index;
