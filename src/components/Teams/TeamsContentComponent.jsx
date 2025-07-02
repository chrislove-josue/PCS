import React from 'react';
import { teams } from '../DataFront'; // Assure-toi que `matchesData` contient les données


const TeamsContentComponent = ({ categorie }) => {
  // Données des équipes (ajout de 6 équipes pour chaque catégorie)
 

  // Filtrer les équipes par catégorie
  const filteredTeams = teams.filter((team) => team.category === categorie);

  return (
    <div className="p-6 bg-black   w-full container mx-auto">
      <h1 className="text-2xl font-semibold text-white mb-6">Teams Stats</h1>

      {/* Tableau */}
      <div className="overflow-x-auto">
        <table className="w-full bg-slate-800  overflow-hidden">
          {/* En-tête du tableau */}
          <thead className="bg-slate-700">
            <tr>
              <th className="p-3 text-left text-gray-300">ID</th>
              <th className="p-3 text-left text-gray-300">{categorie}</th>
              <th className="p-3 text-center text-gray-300">PTS</th>
              <th className="p-3 text-center text-gray-300">J</th>
              <th className="p-3 text-center text-gray-300">G</th>
              <th className="p-3 text-center text-gray-300">P</th>
              <th className="p-3 text-center text-gray-300">N</th>
              <th className="p-3 text-center text-gray-300">B</th>
            </tr>
          </thead>

          {/* Corps du tableau */}
          <tbody>
            {filteredTeams.length === 0 ? (
              <tr>
                <td colSpan="8" className="text-center p-4 text-gray-400">
                  Aucune équipe trouvée pour cette catégorie.
                </td>
              </tr>
            ) : (
              filteredTeams.map((team, index) => (
                <>
                 {/* Ligne supplémentaire pour l'espace */}
                 {index !== filteredTeams.length - 1 && (
                    <tr className=''>
                      <td colSpan="8" className="border-8 border-transparent"></td>
                    </tr>
                  )}

                  <tr
                    key={team.id}
                    className="border-b border-slate-700 hover:bg-slate-600 max-h-4"
                  >
                    {/* ID */}
                    <td className="p-3 font-bold text-white">{team.id}</td>

                    {/* Nom de l'équipe avec drapeau */}
                    <td className="p-3 flex items-center">
                      <img
                        src={team.flag}
                        alt={`${team.name} flag`}
                        className="w-6 h-6 object-cover rounded-full mr-2"
                      />
                      <span className="text-white">{team.name}</span>
                    </td>

                    {/* Statistiques */}
                    <td className="p-3 text-center text-gray-300 bg-custom-orange  w-8">{team.stats.PTS}</td>
                    <td className="p-3 text-center text-gray-300">{team.stats.J}</td>
                    <td className="p-3 text-center text-gray-300">{team.stats.G}</td>
                    <td className="p-3 text-center text-gray-300">{team.stats.P}</td>
                    <td className="p-3 text-center text-gray-300">{team.stats.N}</td>
                    <td className="p-3 text-center text-gray-300">{team.stats.B}</td>
                  </tr>

                  {/* Ligne supplémentaire pour l'espace */}
                  {index !== filteredTeams.length - 1 && (
                    <tr>
                      <td colSpan="8" className="border-8 border-transparent"></td>
                    </tr>
                  )}
                </>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TeamsContentComponent;
