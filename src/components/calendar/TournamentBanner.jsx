import React from "react";
import SearchBar from "../../ui-components/SearchBar";
const defaultData = {
  phase: "Tournois Premier Classe Soccer",
  period: "Du 10 au 15 Avril",
  location: "Stade Municipal de Cotonou",
  teamsCount: 18,
  status: "Terminé",
  // logoSrc: "/path/to/logo.png",
  teamA: {
    name: "Argentine",
    flag: "https://flagcdn.com/w40/ar.png",
    percentage: "73%",
    score: 4,
  },
  teamB: {
    name: "Italy",
    flag: "https://flagcdn.com/w40/it.png",
    percentage: "27%",
    score: 1,
  },
  date: "17/09/2025",
};

const TournamentBanner = ({ match }) => {
  const data = match || defaultData;

  return (
    <section className="">
      <div className="flex flex-col p-8 text-white">
        {/* Première section - Title */}
        <div className="grid grid-cols-1 gap-6 mb-6 sm:grid-cols-2">
          {/* Left side - Title */}
          <div className="flex items-center justify-start">
            <h1 className="text-2xl font-bold uppercase md:text-3xl lg:text-4xl">
              calendrier
            </h1>
          </div>

          {/* Right side - Search bar */}
          <div className="flex items-center justify-end">
            <SearchBar />
          </div>
        </div>
      </div>

      {/* Détails match ou par défaut */}
      <div className="flex flex-col items-center justify-between w-full h-full px-6 py-4 mx-auto text-white bg-transparent lg:px-16 bg-opacity-90 md:flex-row">
        {/* Partie gauche */}
        <div className="space-y-2 text-center lg:text-left lg:space-y-4">
          <p className="text-sm font-semibold tracking-wide text-orange-500 uppercase">
            {data.phase || "Phase inconnue"}
          </p>
          <h2 className="text-4xl font-bold md:text-5xl">
            {data.period || "Période non précisée"}
          </h2>
          <p className="text-base md:text-lg">{data.location}</p>
          <p className="text-sm text-gray-300">
            {data.teamsCount || "–"} équipes
          </p>
          <button className="px-5 py-2 mt-2 text-sm font-semibold text-white bg-red-600 rounded">
            {data.status || "À venir"}
          </button>
        </div>

        {/* Partie droite */}
        <div className="mt-10 text-center lg:mt-0">
          {/* Logo en haut */}
          <div className="mb-3">
            <img
              src="/assets/images/public/logo_matchs.png"
              alt="Soccer Logo"
              className="mx-auto h-36 w-36"
            />
          </div>

          {/* Infos équipes */}
          <div className="flex items-center justify-center gap-8 text-lg font-semibold text-white">
            {/* Équipe A */}
            <div className="flex flex-col items-center">
              <img
                src={data.teamA?.flag}
                className="w-16 h-12 mb-1"
                alt={data.teamA?.name}
              />
              <span className="text-sm uppercase">{data.teamA?.name}</span>
              <span className="text-xs text-gray-400">
                {data.teamA?.percentage}
              </span>
            </div>

            {/* Détail central */}
            <div className="flex flex-col items-center justify-center px-4 text-center text-white">
              <div className="text-3xl font-bold">
                {data.teamA?.score} <span className="mx-1">-</span>{" "}
                {data.teamB?.score}
              </div>
              <div className="text-sm text-white/90">
                🕒 {data.time || "22:00"}
              </div>
              {/* <div className="text-sm text-white/70">📍 {data.location || "–"}</div> */}
            </div>

            {/* Équipe B */}
            <div className="flex flex-col items-center">
              <img
                src={data.teamB?.flag}
                className="w-16 h-12 mb-1"
                alt={data.teamB?.name}
              />
              <span className="text-sm uppercase">{data.teamB?.name}</span>
              <span className="text-xs text-gray-400">
                {data.teamB?.percentage}
              </span>
            </div>
          </div>

          {/* Date */}
          <p className="mt-2 text-sm text-gray-300">{data.date}</p>
        </div>
      </div>
    </section>
  );
};

export default TournamentBanner;
