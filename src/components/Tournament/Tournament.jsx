import React from 'react';
import TournamentHeader from '../TournamentHeader/TournamentHeader';
import TournamentTable from '../TournamentTable/TournamentTable';

const Tournament = () => {
  const teams = [
    {
      id: 1,
      name: "Bordeaux Bègles",
      logo: "/assets/images/equipe1.png",
      points: 0,
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0
    },
    {
      id: 2,
      name: "Lou Rugby",
      logo: "/assets/images/equipe2.png",
      points: 0,
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0
    },
    {
      id: 3,
      name: "Castres Olympique",
      logo: "/assets/images/equipe3.png",
      points: 0,
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0
    },
    {
      id: 4,
      name: "Montpellier",
      logo: "/assets/images/equipe4.png",
      points: 0,
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0
    },
    {
      id: 5,
      name: "Lou Rugby",
      logo: "/assets/images/equipe5.png",
      points: 0,
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0
    },
    {
      id: 6,
      name: "Castres Olympique",
      logo: "/assets/images/equipe6.png",
      points: 0,
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0
    },
    {
      id: 7,
      name: "Montpellier",
      logo: "/assets/images/equipe7.png",
      points: 0,
      played: 0,
      won: 0,
      drawn: 0,
      lost: 0
    }
  ];

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        <TournamentHeader 
          title="ÉQUIPES" 
          description="Liste des équipes inscrits pour le tournois première classe soccer"
        />
        <TournamentTable teams={teams} />
      </div>
    </div>
  );
};

export default Tournament;
