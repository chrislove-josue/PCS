import React, { useState } from 'react';
import TournamentsList from './TournamentsList';

function FranchiseDetails({ franchise, onBack }) {
  const [activeTab, setActiveTab] = useState('tournois'); // 'tournois' par défaut

  const renderTabContent = () => {
    switch (activeTab) {
      case 'tournois':
  return <TournamentsList />;

  
      case 'equipes':
        return <p className="mt-6 text-sm">Liste des équipes affiliées à cette franchise...</p>;
      case 'arbitres':
        return <p className="mt-6 text-sm">Liste des arbitres certifiés rattachés...</p>;
      case 'membres':
        return <p className="mt-6 text-sm">Tous les membres inscrits dans la franchise...</p>;
      default:
        return null;
    }
  };
  

  return (
    <div className="relative min-h-screen text-white bg-black">
      {/* Bannière */}
      <div
        className="relative bg-cover bg-center h-[350px] flex items-center px-6"
        style={{
          backgroundImage: "url('/assets/images/public/franchise_banner.jpg')",
        }}
      >
        <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
        <div className="relative z-10 flex flex-col items-start justify-between w-full md:flex-row md:items-center">
          {/* Logo & Infos */}
          <div className="flex items-start space-x-5 md:items-center">
            <img
              src={franchise.logo}
              alt="Logo Franchise"
              className="w-20 h-20 p-2 bg-white border-2 border-orange-500 rounded-md"
            />
            <div className="space-y-2">
              <h1 className="text-2xl font-bold">{franchise.title}</h1>
              <div className="space-y-1 text-sm">
                <p><span className="font-semibold">Création :</span> {franchise.date}</p>
                <p>
                  <span className="font-semibold">Propriétaire :</span> {franchise.owner}
                  {' / '}
                  <span className="font-semibold">Tournois :</span> {franchise.tournament}
                </p>
              </div>
            </div>
          </div>

          {/* Localisation & bouton */}
          <div className="flex flex-col items-end mt-6 space-y-2 md:mt-0">
            <div>
              <p className="text-sm font-semibold">Nombres d’équipe : {franchise.teams} Equipes</p>
              <p className="text-sm font-semibold">
                Localisation:{' '}
                <span className="text-orange-500">{franchise.location}</span>
              </p>
            </div>
            <button className="px-4 py-2 text-sm text-white bg-orange-500 rounded hover:bg-orange-600">
              Rejoindre
            </button>
          </div>
        </div>
      </div>

      {/* Onglets */}
      <div className="border-b border-gray-700 bg-[#0a0a0a] px-6">
        <div className="flex pt-3 space-x-8 text-sm font-semibold text-white">
          <button
            onClick={() => setActiveTab('tournois')}
            className={`pb-2 ${activeTab === 'tournois' ? 'border-b-2 border-orange-500 text-orange-400' : ''
              }`}
          >
            Tournois actifs
          </button>
          <button
            onClick={() => setActiveTab('equipes')}
            className={`pb-2 ${activeTab === 'equipes' ? 'border-b-2 border-orange-500 text-orange-400' : ''
              }`}
          >
            Equipes
          </button>
          <button
            onClick={() => setActiveTab('arbitres')}
            className={`pb-2 ${activeTab === 'arbitres' ? 'border-b-2 border-orange-500 text-orange-400' : ''
              }`}
          >
            Arbitres certifiés
          </button>
          <button
            onClick={() => setActiveTab('membres')}
            className={`pb-2 ${activeTab === 'membres' ? 'border-b-2 border-orange-500 text-orange-400' : ''
              }`}
          >
            Tous les membres
          </button>
        </div>
      </div>

      {/* Contenu dynamique selon le tab */}
      <div className="px-6 py-4">
        {renderTabContent()}
      </div>

      {/* Retour */}
      <div className="bg-[#111] px-6 py-4 mt-4">
        <button
          onClick={onBack}
          className="text-sm font-semibold text-orange-500 cursor-pointer hover:underline"
        >
          ← Retour à la liste des franchises
        </button>
      </div>
    </div>
  );
}

export default FranchiseDetails;