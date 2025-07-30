import React, { useState } from 'react';
import RecruitmentModal from './RecruitmentModal';

const TeamMembers = () => {
  const [showModal, setShowModal] = useState(false);

  const coach = {
    name: 'Marie Leclerc',
    email: 'marie.leclerc@example.com',
  };

  const teammates = [
    {
      name: 'Jude Bellingham',
      age: 21,
      photo: 'https://randomuser.me/api/portraits/men/75.jpg',
      position: 'Milieu',
    },
    {
      name: 'Kylian Mbappé',
      age: 25,
      photo: 'https://randomuser.me/api/portraits/men/12.jpg',
      position: 'Attaquant',
    },
    {
      name: 'N\'Golo Kanté',
      age: 33,
      photo: 'https://randomuser.me/api/portraits/men/28.jpg',
      position: 'Milieu',
    },
    {
      name: 'Achraf Hakimi',
      age: 26,
      photo: 'https://randomuser.me/api/portraits/men/44.jpg',
      position: 'Défenseur',
    },
    {
      name: 'Virgil van Dijk',
      age: 32,
      photo: 'https://randomuser.me/api/portraits/men/18.jpg',
      position: 'Défenseur central',
    },
    {
      name: 'Thibaut Courtois',
      age: 33,
      photo: 'https://randomuser.me/api/portraits/men/30.jpg',
      position: 'Gardien',
    },
  ];

  return (
    <>
      {/* Coach */}
      <section className="p-4 rounded-md mb-6 flex flex-wrap gap-4 items-center justify-between bg-[#2c1d1a]/60">
        <div className="flex items-center space-x-4 flex-grow sm:flex-grow-0">
          <div className="w-12 h-12 rounded-full border-2 border-orange-600 bg-transparent flex items-center justify-center text-orange-600 font-bold text-lg">
            {coach.name.charAt(0)}
          </div>
          <div>
            <p className="text-orange-600 font-semibold">Coach</p>
            <p className="font-medium">{coach.name}</p>
            <p className="text-gray-400 text-sm">Contact: {coach.email}</p>
          </div>
        </div>
        <button className="bg-orange-600 text-white px-4 py-2 rounded text-sm w-full sm:w-auto">
          Envoyer un message
        </button>
      </section>

      {/* Coéquipiers */}
      <section className="bg-[#2c1d1a]/60 p-4 rounded-md">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-4 gap-4">
          <p className="text-orange-600 font-semibold text-lg">Coéquipiers</p>
          <div className="flex flex-col sm:flex-row gap-2">
            <button className="bg-orange-600 text-white px-4 py-2 rounded text-sm w-full sm:w-auto">
              + Ajouter joueur
            </button>
            <button
              className="bg-gray-600 text-white px-4 py-2 rounded text-sm w-full sm:w-auto"
              onClick={() => setShowModal(true)}
            >
              Faire une annonce de recrutement
            </button>
          </div>
        </div>

        <div className="space-y-3 pt-8">
          {teammates.map((player, index) => (
            <div
              key={index}
              className="flex flex-col sm:flex-row sm:items-center sm:justify-between border-b border-gray-700 pb-3 gap-2"
            >
              <div className="flex items-center space-x-3">
                <img
                  src={player.photo}
                  alt={player.name}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium">{player.name}</p>
                  <p className="text-gray-400 text-sm">{player.age} ans</p>
                </div>
              </div>
              <div className="flex items-center justify-between sm:justify-end space-x-4">
                <p className="text-sm text-gray-200">{player.position}</p>
                <button className="border border-gray-600 px-3 py-1 rounded text-gray-400 hover:border-orange-600 hover:text-orange-600 transition">
                  Statistiques
                </button>
              </div>
            </div>
          ))}
        </div>

        <RecruitmentModal isOpen={showModal} onClose={() => setShowModal(false)} />
      </section>
    </>
  );
};

export default TeamMembers;
