import React from 'react';
import TeamRow from '../TeamRow/TeamRow';

const TournamentTable = ({ teams }) => {
  return (
    <div className="rounded-lg overflow-hidden backdrop-blur-sm">
      <table className="w-full border-separate border-spacing-y-8">
        <thead className="bg-black/50">
          <tr>
            <th className="px-4 py-3 text-left text-white font-medium">#</th>
            <th className="px-4 py-3 text-left text-white font-medium">Équipe</th>
            <th className="px-4 py-3 text-center text-white font-medium">PTS</th>
            <th className="px-4 py-3 text-center text-white font-medium">J</th>
            <th className="px-4 py-3 text-center text-white font-medium">G</th>
            <th className="px-4 py-3 text-center text-white font-medium">N</th>
            <th className="px-4 py-3 text-center text-white font-medium">P</th>
          </tr>
        </thead>
        <tbody>
          {teams.map((team, index) => (
            <TeamRow
              key={team.id}
              position={index + 1}
              teamName={team.name}
              logo={team.logo}
              points={team.points}
              played={team.played}
              won={team.won}
              drawn={team.drawn}
              lost={team.lost}
              isHighlighted={index < 3}
              className="hover:bg-gray-700"
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TournamentTable;
