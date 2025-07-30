import React from 'react';

const TeamStats = ({ stats }) => (
  <section className="p-6 rounded-md text-gray-300">
    <h3 className="text-orange-600 font-semibold mb-4">Statistiques de l'équipe</h3>
    {stats ? (
      <ul className="space-y-2">
        <li>Victoires : <span className="font-bold">{stats.wins}</span></li>
        <li>Défaites : <span className="font-bold">{stats.losses}</span></li>
        <li>Égalités : <span className="font-bold">{stats.draws}</span></li>
        <li>Buts marqués : <span className="font-bold">{stats.goalsFor}</span></li>
        <li>Buts encaissés : <span className="font-bold">{stats.goalsAgainst}</span></li>
      </ul>
    ) : (
      <p>Statistiques non disponibles.</p>
    )}
  </section>
);

export default TeamStats;
