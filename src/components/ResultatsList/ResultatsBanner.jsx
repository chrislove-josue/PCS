import React from "react";

const ResultatsBanner = ({ match }) => {
  if (!match) return null;

  const { teamA, teamB, time, period, status, phase } = match;

  return (
    <div className="w-full max-w-4xl py-6 px-4 mx-auto text-center text-white shadow-lg bg-white/10 backdrop-blur-sm rounded-lg">
      {/* Phase */}
      <div className="text-lg font-bold tracking-widest text-white uppercase mb-4 text-left md:text-xl">
        {phase}
      </div>

      {/* Match row */}
      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 mb-4">
        {/* Team A */}
        <div className="flex flex-col items-center sm:items-end sm:text-right">
          <div className="text-lg font-semibold md:text-2xl">{teamA.name.toUpperCase()}</div>
          <div className="text-sm text-white">{teamA.percentage}</div>
        </div>

        <img src={teamA.flag} alt={teamA.name} className="w-16 h-16 md:w-24 md:h-24 rounded-full" />

        {/* Score */}
        <div className="text-2xl font-bold md:text-4xl">
          {teamA.score} <span className="mx-1">-</span> {teamB.score}
        </div>

        <img src={teamB.flag} alt={teamB.name} className="w-16 h-16 md:w-24 md:h-24 rounded-full" />

        {/* Team B */}
        <div className="flex flex-col items-center sm:items-start sm:text-left">
          <div className="text-lg font-semibold md:text-2xl">{teamB.name.toUpperCase()}</div>
          <div className="text-sm text-white">{teamB.percentage}</div>
        </div>
      </div>

      {/* Date + heure */}
      <div className="text-sm md:text-lg tracking-wide text-white uppercase mb-2">
        {period} · {time}
      </div>

      {/* Match status */}
      <button className="px-4 py-1 mt-2 text-sm md:text-lg font-semibold text-white uppercase bg-green-700 rounded-md">
        {status}
      </button>
    </div>
  );
};


export default ResultatsBanner;
