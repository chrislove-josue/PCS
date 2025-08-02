import React, { useState } from 'react';
import HeroSection from './Herosection';
import Carousel from '../../../ui-components/Carousel/Carousel';
import ModalOffre from './ModalOffre';
import Licence_List from '../Licence/Licence_List';
import TransfertsSearch from '../../TransfertsSearch/TransfertsSearch';

function Franchise_List({ onSelect }) {
  const mockFranchises = Array(6).fill({
    title: 'FOOTBALL FRANCHISE',
    region: "Région De L'île De France",
    teams: 22,
    date: 'Novembre 2024',
    tournament: 'Tournoi Régionale',
    owner: 'Youngteam Group',
    logo: '/assets/images/public/icone_franchise_list.png',
    location: 'Île de France - France',
  });

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedFranchise, setSelectedFranchise] = useState(null);
  const [showLicence, setShowLicence] = useState(false);

  const handleOpenModal = (licence) => {
    setSelectedFranchise(licence);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedFranchise(null);
  };


  if (showLicence) {
    return <Licence_List onSelect={onSelect} />;
  }


  return (
    <section>
      <section className="bg-black text-white">
        <div className="relative w-full bg-black">
          {/* Carousel arrière-plan */}
          <div className="absolute inset-0 z-0 h-full">
            <Carousel className="w-full h-full opacity-25" />
          </div>

          {/* Contenu au-dessus */}
          <div className="relative z-10 max-w-6xl px-4 mx-auto">
            <HeroSection
              onLicenceClick={() => setShowLicence(true)}
              onScrollToFranchise={() => {
                const element = document.getElementById("franchise");
                if (element) {
                  element.scrollIntoView({ behavior: "smooth" });
                }
              }}
            />

          </div>
        </div>

 {/* Zone de recherche */}
 <div className="flex flex-col items-start justify-between gap-4 px-4 pt-8 md:flex-row mx-auto max-w-7xl py-6">
            <h1 className="text-4xl font-semibold text-white title">Trouver une franchise</h1>
            <TransfertsSearch />
          </div>

        {/* Franchises Grid */}
        <div className="pb-6" id="franchise" tabIndex="-1">
          <div className="grid grid-cols-1 gap-6 px-4 py-12 mx-auto max-w-7xl sm:grid-cols-2 lg:grid-cols-3">
            {mockFranchises.map((item, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-[#0a0a0a] via-[#121212] to-[#1c1c1c] border border-orange-500 text-white p-5"
              >
                <div className="flex items-center mb-4 space-x-4">
                  <img src={item.logo} alt="Logo" className="object-contain w-12 h-12" />
                  <div className="space-y-1">
                    <h2 className="text-lg font-bold">{item.title}</h2>
                    <p className="text-xs text-orange-400">{item.region}</p>
                  </div>
                </div>

                <div className="space-y-2 text-xs text-neutral-300">
                  <div className="flex justify-between">
                    <p>
                      <span className="font-semibold text-orange-500">Nombre D’équipes:</span>{' '}
                      {item.teams}
                    </p>
                    <p>
                      <span className="font-semibold text-orange-500">Création:</span>{' '}
                      {item.date}
                    </p>
                  </div>
                  <div className="flex justify-between">
                    <p>
                      <span className="font-semibold text-orange-500">Tournoi:</span>{' '}
                      {item.tournament}
                    </p>
                    <p>
                      <span className="font-semibold text-orange-500">Propriétaire:</span>{' '}
                      {item.owner}
                    </p>
                  </div>
                </div>

                <div className="flex justify-start mt-4 space-x-3">
                  <button
                    onClick={() => onSelect(item)}
                    className="bg-white text-black text-xs font-medium px-4 py-1.5 rounded hover:bg-gray-200 transition"
                  >
                    Voir détails
                  </button>
                  <button
                    className="bg-[#FF4500] text-white px-2 py-1 text-[15px]"
                    onClick={() => handleOpenModal(item)}
                  >
                    Rejoindre
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Modal d'offre */}
        <ModalOffre
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          selectedFranchise={selectedFranchise}
        />
      </section>
    </section>
  );
}

export default Franchise_List;
