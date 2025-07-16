// components/ActiveTournamentsList.js

import React from 'react';

function ActiveTournamentsList({ tournaments }) {
  if (!tournaments || tournaments.length === 0) {
    return <p className="mt-4 text-sm text-gray-400">Aucun tournoi actif pour le moment.</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full mt-4 text-sm text-left text-white">
        <thead className="bg-gray-800 text-gray-300 uppercase">
          <tr>
            <th className="px-4 py-2">Date</th>
            <th className="px-4 py-2">Nom</th>
            <th className="px-4 py-2">Équipe</th>
            <th className="px-4 py-2">Statut</th>
            <th className="px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody className="bg-[#111] divide-y divide-gray-700">
          {tournaments.map((tournament, index) => (
            <tr key={index}>
              <td className="px-4 py-2">{tournament.date}</td>
              <td className="px-4 py-2">{tournament.name}</td>
              <td className="px-4 py-2">{tournament.team}</td>
              <td className="px-4 py-2 text-green-400">{tournament.result}</td>
              <td className="px-4 py-2">
                <button className="text-orange-500 hover:underline">Détails</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ActiveTournamentsList;
