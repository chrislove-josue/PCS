import React from "react";

const MatchBanner = ({ match }) => {
  if (!match) return null;

  const {
    teamA,
    teamB,
    time,
    period,
    status,
    phase,
    // location,
  } = match;

  return (
    <div className="w-full max-w-3xl p-8 mx-auto text-center text-white rounded-lg shadow-lg title bg-white/10 bg-opacity-60">
      <div className="mb-4 text-xl font-semibold tracking-wide uppercase md:text-2xl">
        {phase}
      </div>

      <div className="flex items-center justify-between mb-4 text-xl font-bold md:text-4xl">
        {/* Équipe A */}
        <div className="flex-1">
          <img
            src={teamA.flag}
            alt={teamA.name}
            className="object-cover w-12 h-12 mx-auto mb-2 rounded-full"
          />
          <div>{teamA.name.toUpperCase()}</div>
        </div>

        {/* Score / Séparateur */}
        <div className="mx-4 text-3xl font-extrabold flex-0"> - </div>

        {/* Équipe B */}
        <div className="flex-1">
          <img
            src={teamB.flag}
            alt={teamB.name}
            className="object-cover w-12 h-12 mx-auto mb-2 rounded-full"
          />
          <div>{teamB.name.toUpperCase()}</div>
        </div>
      </div>

      <div className="mb-3 text-lg font-semibold">
        {period} · {time}
      </div>

      {/* <div className="mb-1 text-md text-white/80">{location}</div> */}

      <button className="px-4 py-1 text-lg font-semibold text-white uppercase bg-green-700 rounded-md md:text-xl">
        {status}
      </button>
    </div>
  );
};

export default MatchBanner;
