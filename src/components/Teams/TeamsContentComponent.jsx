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
          <div className="w-full max-w-6xl p-8 mx-auto">
            <h1 className="mb-3 text-4xl font-bold text-white uppercase title md:text-6xl">EQUIPES</h1>
            <p className="mb-12 text-xl font-semibold text-gray-300 md:text-2xl subtitle md:mb-16">
              Liste des équipes inscrits pour le tournois première classe soccer
            </p>

            <div className="overflow-x-auto">
              <table
                className="w-full bg-transparent border-separate table-fixed"
                style={{ borderSpacing: '0 15px' }}
              >
                <thead>
                  <tr className="text-2xl tracking-widest text-white uppercase border-b-2 border-gray-400 opacity-75 title">
                    <th className="w-10 pl-4 text-left">#</th>
                    <th className="text-left w-80">Équipe</th>
                    <th className="w-6 text-center">PTS</th>
                    <th className="w-10 text-center">J</th>
                    <th className="w-10 text-center">G</th>
                    <th className="w-10 text-center">N</th>
                    <th className="w-10 text-center">P</th>
                    <th className="w-10 pr-4 text-center">B</th>
                  </tr>
                </thead>

                <tbody>
                  {teams.map((team, index) => (
                    <tr
                      key={team.id}
                      className="cursor-pointer bg-black/25 hover:bg-transparent"
                      onClick={() => setSelectedTeam({ ...team, ...detailedTeamData })}
                    >
                      <td className="py-1 pl-6 font-semibold text-gray-300">{index + 1}</td>
                      <td className="flex items-center py-1 space-x-4 text-white">
                        <img
                          src={team.flag}
                          alt={`Logo ${team.name}`}
                          className="object-cover w-10 h-10 rounded-full"
                        />
                        <span className="text-lg">{team.name}</span>
                      </td>
                      <td className="font-bold text-center text-white bg-orange-600">
                        {team.stats.PTS.toString().padStart(2, '0')}
                      </td>
                      <td className="py-1 font-mono text-center text-gray-300">
                        {team.stats.J.toString().padStart(2, '0')}
                      </td>
                      <td className="py-1 font-mono text-center text-gray-300">
                        {team.stats.G.toString().padStart(2, '0')}
                      </td>
                      <td className="py-1 font-mono text-center text-gray-300">
                        {team.stats.N.toString().padStart(2, '0')}
                      </td>
                      <td className="py-1 font-mono text-center text-gray-300">
                        {team.stats.P.toString().padStart(2, '0')}
                      </td>
                      <td className="py-1 pr-4 font-mono text-center text-gray-300">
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
