import React from "react";
import SearchBar from "../../ui-components/SearchBar";

const TournamentBanner = () => {
  return (
    
    <section>
    <div className="flex flex-col h-full px-8 py-16 text-white ">
    {/* Première section - Title */}
    <div className="grid grid-cols-1 gap-6 mb-6 sm:grid-cols-2">
      {/* Left side - Title */}
      <div className="flex items-center justify-start">
        <h1 className="text-2xl font-bold uppercase md:text-3xl lg:text-4xl">calendrier</h1>
      </div>

      {/* Right side - Search bar */}
      <div className="flex items-center justify-end">
        <SearchBar />
      </div>
    </div>
  </div>
    <div className="flex flex-col items-center justify-between w-full h-full px-6 py-4 mx-auto text-white bg-transparent md:px-16 bg-opacity-60 lg:flex-row">
      {/* Partie gauche */}
      <div className="space-y-2 text-center lg:text-left lg:space-y-4">
        <p className="text-sm font-semibold tracking-wide text-orange-500 uppercase">
          Tournois Premier Classe Soccer
        </p>
        <h2 className="text-4xl font-bold md:text-5xl">Du 10 au 15 Avril</h2>
        <p className="text-base md:text-lg">Stade Municipal de Cotonou</p>
        <p className="text-sm text-gray-300">18 équipes</p>
        <button className="px-5 py-2 mt-2 text-sm font-semibold text-white bg-red-600 rounded">
          En cours
        </button>
      </div>

      {/* Partie droite */}
      <div className="mt-10 text-center lg:mt-0">
        {/* Logo en haut */}
        <div className="mb-3">
          <img
            src="/path/to/logo.png"
            alt="Soccer Logo"
            className="w-20 mx-auto"
          />
        </div>

        {/* Score + Drapeaux */}
        <div className="flex items-center justify-center gap-8 text-lg font-semibold text-white">
          {/* Argentine */}
          <div className="flex flex-col items-center">
            <img
              src="https://flagcdn.com/w40/ar.png"
              alt="Argentine"
              className="h-6 mb-1 w-9"
            />
            <span className="text-sm uppercase">Argentine</span>
            <span className="text-xs text-gray-400">73%</span>
          </div>

          {/* Score */}
          <div className="flex items-center text-3xl font-bold">
            <span>4</span>
            <span className="mx-2">-</span>
            <span>1</span>
          </div>

          {/* Italy */}
          <div className="flex flex-col items-center">
            <img
              src="https://flagcdn.com/w40/it.png"
              alt="Italy"
              className="h-6 mb-1 w-9"
            />
            <span className="text-sm uppercase">Italy</span>
            <span className="text-xs text-gray-400">27%</span>
          </div>
        </div>

        {/* Date */}
        <p className="mt-2 text-sm text-gray-300">17/09/2025</p>
      </div>
    </div>
    </section>
  );
};

export default TournamentBanner;
