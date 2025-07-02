import React from 'react';
import PlayerStatsCard from './PlayerStatsCard';
import PlayerInfoCard from './PlayerInfoCard';
import PlayerSeasonStats from './PlayerSeasonStats';
import PlayerDescription from './PlayerDescription';
import PlayerCard from './PlayerCard';
import playersData from '../Data/DataMohamed';
import mbappeImage from '../../assets/image 6.png';
import Carousel from '../../ui-components/Carousel/Carousel';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa';

const PlayerProfile = ({ player, onClose }) => {
  return (
    <div className="relative w-full min-h-screen bg-black bg-opacity-90 text-white px-4 md:p-8 overflow-hidden">
      <div className="absolute inset-0 z-0 opacity-55 blur-sm brightness-75">
        <Carousel />
      </div>

      <div className="relative z-10 w-full flex flex-col">
        <div className="flex items-center mb-6">
          <button
            onClick={onClose}
            className="flex items-center text-white bg-[#FF4500] px-4 py-2 rounded-md shadow-lg"
          >
            <FaChevronLeft className="mr-2" /> Voir tous les joueurs
          </button>
        </div>

        <div className="text-left mb-8">
          <h2 className="text-4xl lg:text-6xl font-bold uppercase">
            {player?.name || 'Kylian Mbappé'}
          </h2>
          <h3 className="text-[#FF4500] text-xl lg:text-3xl mt-2">
            {player?.position || 'Attaquant'}
          </h3>
          <button className="mt-4 lg:mt-6 bg-[#FF4500] text-white px-6 lg:px-8 py-2 lg:py-3 rounded-md text-base lg:text-lg font-semibold shadow-md">
            ACHETER
          </button>
        </div>

        {/* Modification de la grille principale */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mt-8">
          <div className="flex flex-col gap-8">
            <div className="p-4 md:p-6 bg-[#D9D9D942] rounded-lg shadow-lg h-auto lg:h-[320px] overflow-auto">
              <PlayerDescription />
            </div>
            <div className="p-4 md:p-6 bg-[#D9D9D942] rounded-lg shadow-lg h-auto lg:h-[320px]">
              <PlayerStatsCard />
            </div>
          </div>

          <div className="flex flex-col gap-8">
            <div className="p-4 md:p-6 bg-[#D9D9D942] rounded-lg shadow-lg h-auto lg:h-[320px]">
              <PlayerSeasonStats />
            </div>
            <div className="p-4 md:p-6 bg-[#D9D9D942] rounded-lg shadow-lg h-auto lg:h-[320px]">
              <PlayerInfoCard />
            </div>
          </div>

          <div className="flex items-center justify-center order-first lg:order-last">
            <img
              src={mbappeImage}
              alt="Kylian Mbappé"
              className="w-full max-h-[400px] lg:max-h-[500px] object-contain rounded-lg shadow-xl"
            />
          </div>
        </div>

        {/* Modification de la grille des autres joueurs */}
        <div className="mt-16">
          <div className="flex items-center gap-4">
            <div className="w-1 h-10 bg-[#FF4500]"></div>
            <h3 className="text-lg font-semibold uppercase">Autres Joueurs</h3>
          </div>

          <h2 className="text-center text-2xl lg:text-3xl font-bold mt-4">
            Des joueurs de la même équipe
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8 mt-8">
            {playersData.map((player, index) => (
              <PlayerCard key={index} player={player} />
            ))}
          </div>

          <div className="flex justify-end mt-8">
            <button
              onClick={() => console.log('Voir tous les joueurs')}
              className="flex items-center text-white text-lg font-semibold hover:underline"
            >
              Voir tous les joueurs <FaChevronRight className="ml-2" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerProfile;