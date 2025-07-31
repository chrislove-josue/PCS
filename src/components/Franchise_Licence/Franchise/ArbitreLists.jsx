import React from 'react';

const ArbitreLists = () => {
  const arbitres = [
    {
      photo: 'https://randomuser.me/api/portraits/men/75.jpg',
      name: 'Xabi Alonzo',
      matchs: 22,
    },
    {
      photo: 'https://randomuser.me/api/portraits/men/12.jpg',
      name: 'Xabi Alonzo',
      matchs: 18,
    },
    {
      photo: 'https://randomuser.me/api/portraits/men/28.jpg',
      name: 'Xabi Alonzo',
      matchs: 14,
    },
    {
      photo: 'https://randomuser.me/api/portraits/men/44.jpg',
      name: 'Xabi Alonzo',
      matchs: 11,
    },
    {
      photo: 'https://randomuser.me/api/portraits/men/18.jpg',
      name: 'Xabi Alonzo',
      matchs: 9,
    },
  ];

  return (
    <section className="rounded-lg p-4 md:p-6 subtitle">
      {/* Header */}
      <div className="flex justify-between pb-2 border-b border-gray-600 mb-3 text-xl font-semibold text-orange-400">
        <span>Arbitres certifiés</span>
        <span>Matchs Arbitrés</span>
      </div>

      {/* Liste des arbitres */}
      {arbitres.map((arbitre, index) => (
        <div
          key={index}
          className="flex justify-between items-center py-3 border-b border-gray-700 "
        >
          <div className="flex items-center space-x-4">
            <img
              src={arbitre.photo}
              alt={arbitre.name}
              className="w-12 h-12 rounded-full object-cover bg-white"
            />
            <div>
              <p className="text-white">{arbitre.name}</p>
              <p className="text-sm text-gray-400">Arbitre</p>
            </div>
          </div>
          <div className="text-white">
            {arbitre.matchs} Matchs
          </div>
        </div>
      ))}
    </section>
  );
};

export default ArbitreLists;
