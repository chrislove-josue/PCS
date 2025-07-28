import React from 'react';
import TeamRow from '../TeamRow/TeamRow';

const TournamentTable = ({ teams }) => {
  return (
    <div className="rounded-lg overflow-x-auto backdrop-blur-sm">
      <table className="min-w-full border-separate border-spacing-y-4 sm:border-spacing-y-6 md:border-spacing-y-8">
        <thead className="bg-black/50">
          <tr>
            <th className="px-3 sm:px-4 py-2 sm:py-3 text-left text-white text-sm sm:text-base font-medium">#</th>
            <th className="px-3 sm:px-4 py-2 sm:py-3 text-left text-white text-sm sm:text-base font-medium">Équipe</th>
            <th className="px-2 py-2 sm:py-3 text-center text-white text-sm sm:text-base font-medium">PTS</th>
            <th className="px-2 sm:px-4 py-2 sm:py-3 text-center text-white text-sm sm:text-base font-medium">J</th>
            <th className="px-2 sm:px-4 py-2 sm:py-3 text-center text-white text-sm sm:text-base font-medium">G</th>
            <th className="px-2 sm:px-4 py-2 sm:py-3 text-center text-white text-sm sm:text-base font-medium">N</th>
            <th className="px-2 sm:px-4 py-2 sm:py-3 text-center text-white text-sm sm:text-base font-medium">P</th>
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
