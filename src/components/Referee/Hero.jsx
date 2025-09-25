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
import { referees } from "../Data/DataFront";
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
      <div className=" relative xl:min-h-screen sm:h-[660px] md:h-[600px] lg:h-[595px]  h-96 w-full overflow-hidden pb-16 lg:pb-32">
        <Carousel />
        {/* Contenu superposé sur le carrousel */}
        <div className="absolute left-0 z-20 w-full px-4 mx-auto mt-1 transform -translate-y-1/2 top-1/2 md:px-6 lg:px-8 xl:px-12 sm:px-10 md:mt-2 xl:mt-10">
          <div className="flex flex-col justify-center text-white title md:w-5/6">
            <h2 className="text-xl sm:text-2xl md:text-3xl">
              Si vous êtes passionné par le sport et souhaitez
            </h2>
            <h1 className="my-3 text-2xl font-bold uppercase sm:text-4xl lg:text-7xl text-custom-orange">
              jouer un rôle <span className="text-white">clé dans la</span>
            </h1>
            <h1 className="mb-3 text-2xl font-bold uppercase sm:text-4xl lg:text-7xl text-custom-orange">
              gestion et l’organisation
            </h1>
            <h1 className="text-2xl font-bold text-white uppercase sm:text-4xl lg:text-7xl">
              de compétitions
            </h1>
          </div>
          <div className="flex flex-col-reverse justify-between my-4 sm:flex-row gap-y-4 sm:gap-y-0">
            <p className="text-lg text-white sm:text-xl lg:text-2xl">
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
            <div className="grid gap-4 mx-auto mt-6 md:grid-cols-2 lg:grid-cols-3 md:gap-10 lg:gap-8">
              {cards.map((card) => (
                <div
                  key={card.id}
                  className="flex flex-col items-center text-center bg-transparent rounded-lg shadow-lg"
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
              className="flex flex-col items-center text-center bg-transparent rounded-lg shadow-lg"
              style={{ boxShadow: "0 2px 5px #FF4500" }}
            >
              <Card icon={card.icon} description={card.description} />
            </div>
          ))}
        </div>
      </div>

      {/* Section Recherche & Liste des arbitres */}
      <div className="mx-auto px-6 bg-[#232323] pt-20 pb-8">
        <div className="flex flex-col items-start justify-between w-full mx-auto mb-6 space-y-6 md:flex-row md:space-y-0">
          <h1 className="text-2xl font-semibold text-white uppercase title sm:text-3xl md:text-5xl">
            Trouver un arbitre
          </h1>
          <SearchBar className="w-full md:w-auto" />
        </div>

        <div className="hidden w-full grid-cols-2 gap-4 mx-auto space-y-8 md:grid md:space-y-0">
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

        <div className="container block mx-auto md:hidden">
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
