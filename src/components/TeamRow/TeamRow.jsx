import React from 'react';
import TeamLogo from '../TeamLogo/TeamLogo';

const TeamRow = ({
  position,
  teamName,
  logo,
  points,
  played,
  won,
  drawn,
  lost,
  isHighlighted = false
}) => {
  return (
    <tr className={`border-b border-gray-700 bg-black/50 hover:bg-gray-700/50 transition-colors ${isHighlighted ? 'bg-gray-700/30' : ''}`}>
      <td className="px-4 py-3 text-white font-medium">{position}</td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <TeamLogo src={logo} alt={teamName} />
          <span className="text-white font-medium">{teamName}</span>
        </div>
      </td>
      <td className="px-4 py-3 text-center bg-orange-500">
        <span className="text-white px-2 py-1 rounded text-sm font-bold">
          {points}
        </span>
      </td>
      <td className="px-4 py-3 text-center text-gray-300">{String(played).padStart(2, '0')}</td>
      <td className="px-4 py-3 text-center text-gray-300">{String(won).padStart(2, '0')}</td>
      <td className="px-4 py-3 text-center text-gray-300">{String(drawn).padStart(2, '0')}</td>
      <td className="px-4 py-3 text-center text-gray-300">{String(lost).padStart(2, '0')}</td>
    </tr>
  );
};

export default TeamRow;
