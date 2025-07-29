import React, { useState } from 'react';

const TeamComponent = ({ team }) => {
  const [activeTab, setActiveTab] = useState('Membres');

  if (!team) return null; // sécurité si aucune équipe

  return (
    <div className="p-6 rounded-md w-full max-w-5xl mx-auto text-white">
      {/* En-tête équipe */}
      <div className="flex items-center space-x-6 mb-6 p-4 rounded-md">
        <div className="w-24 h-24 rounded-md border-2 border-orange-600 p-1">
          <img src={team.flag} alt={`${team.name} logo`} className="w-full h-full object-contain" />
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-bold">{team.name}</h2>
          <p className="text-gray-400">{team.ranking || 'Classement indisponible'}</p>
          <div className="flex space-x-8 mt-3">
            <div>
              <label className="block text-gray-400 text-sm mb-1">Saison</label>
              <select className="bg-gray-700 text-white rounded px-3 py-1 cursor-pointer">
                <option>{team.season || "2024-2025"}</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">Compétition</label>
              <select className="bg-gray-700 text-white rounded px-3 py-1 cursor-pointer">
                <option>{team.competition || "Toutes"}</option>
              </select>
            </div>
          </div>
        </div>
        <div className="text-right">
          <p className="font-bold mb-1">Prochain Match</p>
          <p>
            VS <span className="text-orange-600 font-semibold">{team.nextMatch?.opponent || '-'}</span>
          </p>
          <p className="text-gray-400 text-sm">{team.nextMatch?.date || '-'}</p>
        </div>
      </div>

      {/* Navigation onglets */}
      <nav className="flex space-x-8 border-b-2 border-gray-400 mb-6 text-gray-300 text-sm font-semibold">
        {['Membres', 'Matchs', 'Statistique', 'Entrainements'].map((tab) => (
          <button
            key={tab}
            className={`${activeTab === tab ? 'text-orange-600 border-b-2 border-orange-600 pb-2' : ''}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </nav>

      {/* Contenu dynamique selon l'onglet */}
      {activeTab === 'Membres' && (
        <>
          <section className="p-4 rounded-md mb-6 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 rounded-full border-2 border-orange-600 bg-transparent flex items-center justify-center text-orange-600 font-bold">
                {/* Initiale du coach */}
                {team.coach?.name?.charAt(0) || '?'}
              </div>
              <div>
                <p className="text-orange-600 font-semibold">Coach</p>
                <p>{team.coach?.name || 'Non renseigné'}</p>
                <p className="text-gray-400 text-sm">Contact: {team.coach?.contact || '-'}</p>
              </div>
            </div>
            <button className="bg-orange-600 text-white px-4 py-2 rounded">Envoyer un message</button>
          </section>

          <section>
            <p className="text-orange-600 font-semibold mb-4">Coéquipiers</p>
            <div>
              {(team.teammates || []).map((player) => (
                <div
                  key={player.id}
                  className="flex items-center justify-between py-1 border-b-2 border-gray-400"
                >
                  <div className="flex items-center space-x-4">
                    <img
                      src={player.photo}
                      alt={player.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-semibold text-white">{player.name}</p>
                      <p className="text-gray-400 text-sm">{player.age} ans</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-6">
                    <p className="text-gray-400">{player.role}</p>
                    <button className="border border-gray-600 px-3 py-1 rounded text-gray-400 hover:border-orange-600 hover:text-orange-600 transition">
                      Statistiques
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {activeTab === 'Matchs' && (
        <section className="p-6 rounded-md text-gray-300">
          <h3 className="text-orange-600 font-semibold mb-4">Matchs à venir</h3>
          <p>Liste des matchs à venir sera affichée ici.</p>
        </section>
      )}

      {activeTab === 'Statistique' && (
        <section className="p-6 rounded-md text-gray-300">
          <h3 className="text-orange-600 font-semibold mb-4">Statistiques de l'équipe</h3>
          <p>Affichage des statistiques détaillées ici.</p>
        </section>
      )}

      {activeTab === 'Entrainements' && (
        <section className="p-6 rounded-md text-gray-300">
          <h3 className="text-orange-600 font-semibold mb-4">Planning des entraînements</h3>
          <p>Informations sur les entraînements seront affichées ici.</p>
        </section>
      )}
    </div>
  );
};

export default TeamComponent;
