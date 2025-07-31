import React, { useState } from 'react';

import Carousel from '../../../ui-components/Carousel/Carousel';
import TournamentsList from '../Franchise/TournamentsList';
import TeamsList from '../Franchise/TeamsList';
import ArbitreLists from '../Franchise/ArbitreLists';

function FranchiseDetails({ franchise }) {
  const [activeTab, setActiveTab] = useState('tournois');

  const renderTabContent = () => {
    switch (activeTab) {
      case 'tournois':
        return <TournamentsList />;
      case 'equipes':
        return <TeamsList />;
      case 'arbitres':
        return <ArbitreLists />;
      case 'partenaires':
        return <TeamsList />;
      case 'statistiques':
        return <ArbitreLists />;
      default:
        return null;
    }
  };

  return (
    <div className="relative min-h-screen  text-white">
      {/* Carousel en arrière-plan, plus visible */}
      <div className="absolute inset-0 -z-10">
        <Carousel className="w-full h-full object-cover opacity-70" />
      </div>

      {/* Overlay sombre sur tout sauf contenu dynamique */}
      <div className="absolute inset-0 -z-5 bg-black/80" />

      {/* CONTAINER CENTRÉ */}
      <div className="relative z-10 max-w-5xl mx-auto">
        {/* Header Franchise */}
        <div className="w-full py-6 bg-white/10 text-white rounded-md px-4">
          <div className="flex flex-col md:flex-row md:justify-between w-full space-y-6 md:space-y-0">

            {/* Partie gauche : Logo + Infos */}
            <div className="flex flex-col sm:flex-row items-start sm:space-x-5 space-y-4 sm:space-y-0">
              <img
                src={franchise.logo}
                alt="Logo Franchise"
                className="w-24 h-24 sm:w-28 sm:h-28 p-2 bg-white border-2 border-orange-500 rounded-md self-center sm:self-start"
              />
              <div className="space-y-2 text-center sm:text-left w-full">
                <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold title">{franchise.title}</h1>
                <div className="space-y-1 text-sm text-white/80 pt-2">
                  <p>
                    <span className="font-semibold">Création :</span> {franchise.date}
                    <br className="sm:hidden" />
                    <span className="pl-0 sm:pl-8 font-semibold">Nombre d’équipes :</span> {franchise.teams} équipes
                  </p>
                  <p>
                    <span className="font-semibold">Propriétaire :</span> {franchise.owner} /
                    <span className="font-semibold"> Tournois :</span> {franchise.tournament}
                  </p>
                </div>
              </div>
            </div>

            {/* Partie droite : Localisation */}
            <div className="text-center md:text-right pt-4 md:pt-10">
              <div className="space-y-1 text-sm font-semibold">
                <p>
                  <span className="text-xl font-normal subtitle">Localisation:</span>
                  <br />
                  <span className="text-orange-500 title text-2xl">{franchise.location}</span>
                </p>
              </div>
            </div>

          </div>
        </div>

        <div className='flex justify-end px-4'>
          <button className="self-end mt-4 px-4 py-2 text-sm text-white bg-[#b43e13] hover:bg-orange-800">
            Rejoindre
          </button>
        </div>
        {/* Onglets */}
        <div className="border-b border-gray-700 px-6">
          <div className="flex pt-3 space-x-8 text-sm font-semibold text-white">
            {[
              ['tournois', 'Tournois actifs'],
              ['equipes', 'Équipes'],
              ['arbitres', 'Arbitres certifiés'],
              ['partenaires', 'Partenaires'],
              ['statistiques', 'Statistiques'],
            ].map(([key, label]) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`pb-2 ${activeTab === key
                  ? 'border-b-2 border-orange-500 text-orange-400'
                  : ''
                  }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="px-4  mt-10 min-h-screen  bg-white/10">
          {renderTabContent()}
        </div>
      </div>
    </div>
  );
}

export default FranchiseDetails;
