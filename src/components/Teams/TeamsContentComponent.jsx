import React, { useState } from 'react';
import { teams } from '../DataFront'; // Ton tableau d'équipes de base
import TeamComponent from './TeamComponent';

const TeamDetail = ( {team} ) => {

  return (
    <TeamComponent team={team} />
  );
};

// Composant principal qui affiche la liste des équipes et la sélection
const TeamsContentComponent = () => {
  const [selectedTeam, setSelectedTeam] = useState(null);

  // Exemple d'ajout des données détaillées dans l'équipe sélectionnée
  const detailedTeamData = {
    ranking: "2eme au classement de la Liga",
    season: "2024-2025",
    competition: "Toutes",
    nextMatch: {
      opponent: "Barca",
      date: "12/05/2025 à 19H00",
    },
    coach: {
      name: "Marie Leclerc",
      contact: "marie.leclerc@example.com",
    },
    teammates: [
      {
        id: 1,
        name: "Jude Bellingham",
        age: 21,
        role: "Gardien",
        photo: "https://randomuser.me/api/portraits/men/75.jpg",
      },
      {
        id: 2,
        name: "Lionel Messi",
        age: 36,
        role: "Attaquant",
        photo: "https://randomuser.me/api/portraits/men/76.jpg",
      },
      {
        id: 3,
        name: "Cristiano Ronaldo",
        age: 38,
        role: "Milieu",
        photo: "https://randomuser.me/api/portraits/men/77.jpg",
      },
    ],
  };

  return (
    <section>
      <div  
        className="relative px-4 overflow-hidden bg-transparent"
        style={{
          backgroundImage: "url(/assets/images/public/conceptimg.png)",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        {!selectedTeam ? (
          <div className="w-full p-8 mx-auto max-w-5xl">
            <h1 className="text-4xl font-bold text-white mb-3 title md:text-6xl uppercase">EQUIPES</h1>
            <p className="text-gray-300 text-xl md:text-2xl font-semibold subtitle md:mb-16 mb-12">
              Liste des équipes inscrits pour le tournois première classe soccer
            </p>

            <div className="overflow-x-auto">
              <table
                className="w-full table-fixed bg-transparent border-separate"
                style={{ borderSpacing: '0 15px' }}
              >
                <thead>
                  <tr className="text-white opacity-75 text-sm uppercase tracking-widest border-b-2 border-gray-400">
                    <th className="w-12 pl-4 text-left">#</th>
                    <th className="w-64 text-left">Équipe</th>
                    <th className="w-16 text-center">PTS</th>
                    <th className="w-12 text-center">J</th>
                    <th className="w-12 text-center">G</th>
                    <th className="w-12 text-center">N</th>
                    <th className="w-12 text-center">P</th>
                    <th className="w-12 pr-4 text-center">B</th>
                  </tr>
                </thead>

                <tbody>
                  {teams.map((team, index) => (
                    <tr
                      key={team.id}
                      className="bg-black/25 hover:bg-transparent cursor-pointer"
                      onClick={() => setSelectedTeam({ ...team, ...detailedTeamData })}
                    >
                      <td className="text-gray-300 pl-4 py-1 font-semibold">{index + 1}</td>
                      <td className="flex items-center space-x-4 text-white pl-4 py-1">
                        <img
                          src={team.flag}
                          alt={`Logo ${team.name}`}
                          className="w-10 h-10 object-cover rounded-full"
                        />
                        <span className="text-lg">{team.name}</span>
                      </td>
                      <td className="text-center font-bold text-white bg-orange-600">
                        {team.stats.PTS.toString().padStart(2, '0')}
                      </td>
                      <td className="text-center text-gray-300 font-mono py-1">
                        {team.stats.J.toString().padStart(2, '0')}
                      </td>
                      <td className="text-center text-gray-300 font-mono py-1">
                        {team.stats.G.toString().padStart(2, '0')}
                      </td>
                      <td className="text-center text-gray-300 font-mono py-1">
                        {team.stats.N.toString().padStart(2, '0')}
                      </td>
                      <td className="text-center text-gray-300 font-mono py-1">
                        {team.stats.P.toString().padStart(2, '0')}
                      </td>
                      <td className="text-center text-gray-300 font-mono pr-4 py-1">
                        {team.stats.B.toString().padStart(2, '0')}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <TeamDetail
            team={selectedTeam}
            onBack={() => setSelectedTeam(null)}
          />
        )}
      </div>
    </section>
  );
};

export default TeamsContentComponent;
