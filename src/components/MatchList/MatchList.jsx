import React from 'react';
import { matchesData } from '../DataFront';
import { Link } from 'react-router-dom';

const MatchList = () => {
  return (
    <div className="bg-[#3D3D3D] text-white min-h-screen px-4 flex items-center lg:h-auto">
      <div className="w-full max-w-6xl mx-auto md:px-12 lg:px-24">

        {/* Titre */}
        <div className="flex items-center gap-2 mb-6">
          {/* <img src={world} alt="World" className="w-6 h-6 rounded-full" /> */}
          <h1 className="text-xl font-semibold title">Résultas récent du tournois PCS</h1>
        </div>


        {/* Liste des matchs */}
        <div className="w-full mt-12 space-y-4">
          {matchesData.map((match, index) => {
            const bgColor =
              index % 2 === 0
                ? 'bg-gradient-to-r from-[#FF4500]/20 to-[#FF4500]/5 lg:bg-gradient-to-r lg:from-[#FF4500]/20 lg:via-[#FF4500]/5 lg:to-transparent'
                : 'bg-gradient-to-r from-[#FF4500]/20 to-[#FF4500]/5 lg:bg-[#3D3D3D]';

            return (
              <div
                key={match.id}
                className={`${bgColor} subtitle p-4 flex lg:flex-nowrap items-center justify-between rounded gap-4`}
                style={{ marginBottom: '1rem' }}
              >
                {/* Date + Heure */}
                <Link to="/resultsList" className="flex flex-shrink-0 px-3 py-2 mb-2 transition-colors rounded-full lg:mb-0 hover:bg-white/10">
                  <span className="block px-3 py-2 text-xs text-center text-white rounded-full bg-white/10 whitespace-nowrap">
                    {match.date} – {match.time}
                  </span>
                </Link>

                {/* Home Team */}
                <div className="flex items-center gap-2 min-w-[120px]">
                  <img
                    src={`https://flagcdn.com/24x18/${match.homeTeam.flag}.png`}
                    alt={match.homeTeam.name}
                    className="object-cover w-5 h-5 rounded-full shadow-sm"
                  />
                  <span className="text-sm truncate md:text-base">{match.homeTeam.name}</span>
                </div>

                {/* Score */}
                <div className="bg-[#FF4500]/15 px-5 py-1 rounded-full text-sm text-[#FF4500] font-semibold min-w-[70px] text-center">
                  {match.homeTeam.score} - {match.awayTeam.score}
                </div>

                {/* Away Team */}
                <div className="flex items-center gap-2 min-w-[120px] justify-end">
                  <span className="text-sm truncate md:text-base">{match.awayTeam.name}</span>
                  <img
                    src={`https://flagcdn.com/24x18/${match.awayTeam.flag}.png`}
                    alt={match.awayTeam.name}
                    className="object-cover w-5 h-5 rounded-full shadow-sm"
                  />
                </div>

                {/* Venue */}
                <div className="text-sm text-gray-400 hidden lg:block min-w-[150px] text-right truncate">
                  {match.venue}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MatchList;
