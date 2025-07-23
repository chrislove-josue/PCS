import React from "react";

const ResultatsBanner = ({ match }) => {
  if (!match) return null;

  const {
    teamA,
    teamB,
    time,
    period,
    status,
    phase,
  } = match;

  return (
    <div className="w-full max-w-4xl px-6 py-8 mx-auto text-center text-white rounded-lg shadow-lg bg-white/10 backdrop-blur-sm">
      {/* Phase */}
      <div className="mb-4 text-lg font-bold tracking-widest text-white uppercase md:text-xl">
        {phase}
      </div>

      {/* Match row */}
      <div className="flex items-center justify-center gap-6 mb-4">
        {/* Team A */}
        <div className="flex flex-col items-end text-right">
          <div className="text-xl font-semibold md:text-3xl">{teamA.name.toUpperCase()}</div>
          <div className="text-lg text-white">{teamA.percentage}</div>
        </div>

        <img
          src={teamA.flag}
          alt={teamA.name}
          className="w-24 h-24 rounded-full"
        />

        {/* Score */}
        <div className="mx-2 text-3xl font-bold md:text-4xl">
          {teamA.score} <span className="mx-1">-</span> {teamB.score}
        </div>

        <img
          src={teamB.flag}
          alt={teamB.name}
          className="w-24 h-24 rounded-full"
        />

        {/* Team B */}
        <div className="flex flex-col items-start text-left">
          <div className="text-xl font-semibold md:text-3xl">{teamB.name.toUpperCase()}</div>
          <div className="text-lg text-white">{teamB.percentage}</div>
        </div>
      </div>

      {/* Date + heure */}
      <div className="mb-2 text-lg tracking-wide text-white uppercase ">
        {period} · {time}
      </div>

      {/* Match status */}
      <button className="px-4 py-1 mt-2 text-lg font-semibold text-white uppercase bg-green-700 rounded-md ">
        {status}
      </button>
    </div>
  );
};

export default ResultatsBanner;
