import React from 'react';

const TeamMatches = ({ matches }) => (
  <section className="p-6 rounded-md text-gray-300">
    <h3 className="text-orange-600 font-semibold mb-4">Matchs à venir</h3>
    {matches && matches.length > 0 ? (
      <ul className="space-y-3">
        {matches.map((match, index) => (
          <li key={index} className="flex justify-between border-b border-gray-500 pb-2">
            <span>{match.date}</span>
            <span className="font-semibold">{match.opponent}</span>
            <span>{match.location}</span>
          </li>
        ))}
      </ul>
    ) : (
      <p>Aucun match prévu pour le moment.</p>
    )}
  </section>
);

export default TeamMatches;
