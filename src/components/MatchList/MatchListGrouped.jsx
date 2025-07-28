import React from "react";
import { matchesData } from "../DataFront";
import world from "../../assets/world.svg";

const MatchListGrouped = () => {
  // Groupement des matchs par journée
  const groupedByDay = matchesData.reduce((acc, match) => {
    const journee = match.matchday || "Journée inconnue";
    if (!acc[journee]) acc[journee] = [];
    acc[journee].push(match);
    return acc;
  }, {});

  return (
    <div className="text-white px-8 flex items-center lg:h-auto">
      <div className="w-full">
        <div className="flex items-center mb-6 gap-2">
          <img src={world} alt="World" className="w-6 h-6 rounded-full" />
          <h1 className="text-lg font-semibold">
            {matchesData[0].competition}
          </h1>
        </div>

        <div className="mt-6 space-y-6 w-full">
          {Object.entries(groupedByDay).map(([journee, matches]) => (
            <div key={journee}>
              <p className="text-sm text-white font-bold mb-2">{journee}</p>
              <div className="space-y-4">
                {matches.map((match, index) => {
                  const bgColor =
                    index % 2 === 0
                      ? "bg-gradient-to-r from-[#FF4500]/20 to-[#FF4500]/5 lg:bg-gradient-to-r lg:from-[#FF4500]/20 lg:via-[#FF4500]/5 lg:to-transparent"
                      : "bg-gradient-to-r from-[#FF4500]/20 to-[#FF4500]/5 lg:bg-[#3D3D3D]";

                  return (
                    <div
                      key={match.id}
                      className={`${bgColor} p-4 flex flex-col lg:flex-row items-center justify-between rounded gap-6`}
                    >
                      <div className="mb-4 lg:mb-0">
                        <span className="text-sm text-white w-14 bg-white/10 text-center rounded-[40px] p-2">
                          {match.time}
                        </span>
                      </div>

                      <div className="name flex lg:flex-row items-center justify-between gap-4 lg:gap-32">
                        <div className="flex items-center gap-2">
                          <img
                            src={`https://flagcdn.com/24x18/${match.homeTeam.flag}.png`}
                            alt={match.homeTeam.name}
                            className="w-6 h-6 rounded-full overflow-hidden shadow-sm object-cover"
                          />
                          <span className="text-sm md:text-base">
                            {match.homeTeam.name}
                          </span>
                        </div>

                        <div className="flex items-center justify-center">
                          <div className="bg-[#FF4500]/15 px-3 py-1 rounded-[40px] text-sm text-[#FF4500]">
                            {match.homeTeam.score} - {match.awayTeam.score}
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-sm md:text-base">
                            {match.awayTeam.name}
                          </span>
                          <img
                            src={`https://flagcdn.com/24x18/${match.awayTeam.flag}.png`}
                            alt={match.awayTeam.name}
                            className="w-6 h-6 rounded-full overflow-hidden shadow-sm object-cover"
                          />
                        </div>
                      </div>

                      <div className="text-sm text-gray-400">{match.venue}</div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MatchListGrouped;
