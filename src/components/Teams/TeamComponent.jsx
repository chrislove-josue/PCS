import React, { useState } from 'react';
import TeamMembers from './TeamMembers';
import TeamMatches from './TeamMatches';
import TeamStats from './TeamStats';
import TeamTrainings from './TeamTrainings';

const TeamComponent = ({ team }) => {
  const [activeTab, setActiveTab] = useState('Membres');

  if (!team) return null;

  const renderTabContent = () => {
    switch (activeTab) {
      case 'Membres':
        return <TeamMembers coach={team.coach} teammates={team.teammates} />;
      case 'Matchs':
        return <TeamMatches matches={team.matches} />;
      case 'Statistique':
        return <TeamStats stats={team.stats} />;
      case 'Entrainements':
        return <TeamTrainings trainings={team.trainings} />;
      default:
        return null;
    }
  };

  return (
    <div className="p-2 md:p-6 rounded-md w-full max-w-6xl mx-auto text-white">
      {/* En-tête équipe */}
      <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6 mb-6 p-4 rounded-md bg-[#2c1d1a]/60">
        {/* Logo */}
        <div className="w-20 h-20 md:w-24 md:h-24 rounded-md border-2 border-orange-600 p-1 shrink-0">
          <img
            src={team.flag}
            alt={`${team.name} logo`}
            className="w-full h-full object-contain"
          />
        </div>

        {/* Infos principales */}
        <div className="flex-1 w-full">
          <h2 className="text-2xl md:text-5xl title font-bold">{team.name}</h2>
          <p className="text-gray-300 text-sm md:text-base">{team.ranking || 'Classement indisponible'}</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-3">
            <div>
              <label className="block text-gray-400 text-sm mb-1">Saison</label>
              <select className="bg-white/40 text-white rounded px-3 py-1 text-sm w-full cursor-pointer">
                <option>{team.season || '2024-2025'}</option>
              </select>
            </div>
            <div>
              <label className="block text-gray-400 text-sm mb-1">Compétition</label>
              <select className="bg-white/40 text-white rounded px-3 py-1 text-sm w-full cursor-pointer">
                <option>{team.competition || 'Toutes'}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Prochain match */}
        <div className="text-sm md:text-right w-full md:w-auto mt-4 md:mt-0 subtitle">
          <p className="font-bold subtitle text-xl mb-1">Prochain Match</p>
          <p>
            VS{' '}
            <span className="text-orange-600 font-semibold">
              {team.nextMatch?.opponent || '-'}
            </span>
          </p>
          <p className="text-gray-400 text-sm">
            {team.nextMatch?.date || '-'}
          </p>
        </div>
      </div>

      {/* Navigation onglets */}
      <nav className="overflow-x-auto">
        <div className="flex md:space-x-8 space-x-4 border-b-2 border-gray-400 mb-6 text-gray-300 text-sm md:text-base font-semibold whitespace-nowrap">
          {['Membres', 'Matchs', 'Statistique', 'Entrainements'].map((tab) => (
            <button
              key={tab}
              className={`transition-colors ${
                activeTab === tab
                  ? 'text-orange-600 border-b-2 border-orange-600 '
                  : 'hover:text-white'
              }`}
              onClick={() => setActiveTab(tab)}
            >
              {tab}
            </button>
          ))}
        </div>
      </nav>

      {/* Contenu selon l'onglet sélectionné */}
      <div>{renderTabContent()}</div>
    </div>
  );
};

export default TeamComponent;
