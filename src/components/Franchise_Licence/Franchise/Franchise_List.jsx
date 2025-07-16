import React from 'react';

function Franchise_List({ onSelect }) {
  const franchises = Array(6).fill({
    title: 'FOOTBALL FRANCHISE',
    region: "Région De L'île De France",
    teams: 22,
    date: 'Novembre 2024',
    tournament: 'Tournoi Régionale',
    owner: 'Youngteam Group',
    logo: '/assets/images/public/icone_franchise_list.png',
    location: 'Île de France - France',
  });

  return (
    <div className="grid grid-cols-1 gap-6 px-4 py-12 bg-black sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
      {franchises.map((item, index) => (
        <div
          key={index}
          className="bg-gradient-to-br from-[#0a0a0a] via-[#121212] to-[#1c1c1c] border border-orange-500 rounded-xl shadow-md text-white p-5"
        >
          <div className="flex items-center mb-4 space-x-4">
            <img src={item.logo} alt="Logo" className="object-contain w-12 h-12" />
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-white">{item.title}</h2>
              <p className="text-xs text-orange-400">{item.region}</p>
            </div>
          </div>

          <div className="space-y-2 text-xs text-neutral-300">
            <div className="flex justify-between">
              <p>
                <span className="font-semibold text-orange-500">Nombre D’équipes:</span>{' '}
                {item.teams} Equipes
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
            <button className="bg-orange-500 text-white text-xs font-medium px-4 py-1.5 rounded hover:bg-orange-600 transition">
              Rejoindre
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Franchise_List;
