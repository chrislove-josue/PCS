import React from 'react';
import { useNavigate } from 'react-router-dom'; // ✅ import du hook

const TeamsList = () => {
  const navigate = useNavigate(); // ✅ hook de navigation

  const teamLists = [
    {
      logo: 'https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg',
      name: 'Bordeaux Bègles',
      points: 62,
    },
    {
      logo: 'https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg',
      name: 'Bordeaux Bègles',
      points: 57,
    },
    {
      logo: 'https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg',
      name: 'Bordeaux Bègles',
      points: 53,
    },
    {
      logo: 'https://upload.wikimedia.org/wikipedia/en/7/7a/Manchester_United_FC_crest.svg',
      name: 'Bordeaux Bègles',
      points: 51,
    },
    {
      logo: 'https://upload.wikimedia.org/wikipedia/en/4/47/FC_Barcelona_%28crest%29.svg',
      name: 'Bordeaux Bègles',
      points: 43,
    },
  ];

  return (
    <section className="md:p-6 text-white rounded-lg py-4 subtitle">
      <div className="flex justify-between border-b px-2 border-gray-600 pb-2 mb-2 text-orange-500 font-bold text-xl">
        <span>Equipes</span>
        <span>Points</span>
      </div>

      {teamLists.map((team, index) => (
        <div
          key={index}
          onClick={() => navigate('/teams')} // ✅ redirection au clic
          className="flex justify-between items-center py-2 border-b border-gray-700 cursor-pointer hover:bg-white/10 transition"
        >
          <div className="flex items-center space-x-4 px-2">
            <img
              src={team.logo}
              alt="team logo"
              className="w-12 h-12 rounded-full object-cover bg-white"
            />
            <div>
              <p className=" text-white">{team.name}</p>
              <p className="text-sm text-gray-400">Equipe</p>
            </div>
          </div>
          <div className="text-white font-medium ">{team.points} pts</div>
        </div>
      ))}
    </section>
  );
};

export default TeamsList;
