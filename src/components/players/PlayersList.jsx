import React, { useState } from 'react';
import PlayerCard from './PlayerCard';
import SearchBar from '../../ui-components/SearchBar';
import Pagination from './Pagination';
import playersData from '../Data/DataMohamed';

const PlayersList = ({ onShowProfile }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const playersPerPage = 6;

  const filteredPlayers = playersData.filter(player =>
    player.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const indexOfLastPlayer = currentPage * playersPerPage;
  const indexOfFirstPlayer = indexOfLastPlayer - playersPerPage;
  const currentPlayers = filteredPlayers.slice(indexOfFirstPlayer, indexOfLastPlayer);

  return (
    <div className="w-full min-h-screen bg-black bg-opacity-90 text-white px-4 md:p-8">
      <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
        <h2 className="text-xl md:text-3xl font-bold text-center md:text-left">LISTE DES JOUEURS DE L'ÉQUIPE</h2>
        <SearchBar setSearchQuery={setSearchQuery} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-2 gap-4 md:gap-8">
        {currentPlayers.map(player => (
          <PlayerCard key={player.id} player={player} onShowProfile={onShowProfile} />
        ))}
      </div>

      <div className="mt-8 flex justify-end">
        <Pagination
          totalItems={filteredPlayers.length}
          itemsPerPage={playersPerPage}
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
        />
      </div>
    </div>
  );
};

export default PlayersList;
