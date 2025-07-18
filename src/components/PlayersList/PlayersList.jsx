import React from 'react';
import PlayerItem from '../PlayerItem/PlayerItem';

const PlayersList = () => {
  const players = [
    { id: 1, name: 'Julio Bellegium', age: '21 ans', status: 'Gardien' },
    { id: 2, name: 'Julio Bellegium', age: '21 ans', status: 'Gardien' },
    { id: 3, name: 'Julio Bellegium', age: '21 ans', status: 'Gardien' },
    { id: 4, name: 'Julio Bellegium', age: '21 ans', status: 'Gardien' },
    { id: 5, name: 'Julio Bellegium', age: '21 ans', status: 'Gardien' },
    { id: 6, name: 'Julio Bellegium', age: '21 ans', status: 'Gardien' },
    { id: 7, name: 'Julio Bellegium', age: '21 ans', status: 'Gardien' },
    { id: 8, name: 'Julio Bellegium', age: '21 ans', status: 'Gardien' }
  ];

  return (
    <div>
      <h3 className="text-primary text-sm font-medium mb-4 text-orange-600">Coéquipiers</h3>
      <div className="space-y-2">
        {players.map((player) => (
          <PlayerItem key={player.id} player={player} />
        ))}
      </div>
      <p className="text-primary text-orange-600 text-sm mt-6 flex justify-end cursor-pointer hover:underline">
        Voir plus
      </p>
    </div>
  );
};

export default PlayersList;