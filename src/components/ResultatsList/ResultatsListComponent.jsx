import React, { useState } from "react";
import TournamentBanner from "./TournamentBanner";
import Carousel from "../../ui-components/Carousel/Carousel";
import PlayedMatch from "./PlayedMatch";
import MatchDetails from "./MatchDetails";
import ResultatsBanner from "./ResultatsBanner";
import SearchBar from "../../ui-components/SearchBar";

function ResultatsListComponent() {
  const [selectedMatch, setSelectedMatch] = useState(null);
  const [selectedPhase, setSelectedPhase] = useState(null);
  const [selectedDate, setSelectedDate] = useState(null);

  const handleMatchClick = (match, phase, date) => {
    setSelectedMatch(match);
    setSelectedPhase(phase);
    setSelectedDate(date);
  };

  const handleBack = () => {
    setSelectedMatch(null);
    setSelectedPhase(null);
    setSelectedDate(null);
  };

  return (
    <section className="flex flex-col min-h-screen bg-gradient-to-r from-black/90 to-[#752102]">
      {/* ======= SECTION 1 : En-tête + Carousel ======= */}
      <div className="relative w-full min-h-[400px]">
        {/* Image de fond */}
        <div className="absolute inset-0">
          <Carousel className="object-cover w-full h-full" />
          <div className="absolute inset-0 bg-black bg-opacity-60" />
        </div>

        {/* Contenu principal */}
        <div className="relative z-10 max-w-6xl px-4 py-8 mx-auto text-white">
          {/* Titre principal */}
          <h1 className="text-4xl font-extrabold uppercase mb-3 title">
            RÉSULTATS
          </h1>

          {/* Description + filtres */}
          <div className="flex flex-col sm:flex-row  sm:items-center sm:justify-between gap-4 py-4">
            {/* Texte descriptif */}
            <p className="text-xl text-white/70 ">
              Résultats des matchs PCS en cours par franchise
            </p>

            {/* Zone filtre + recherche */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto">
              {/* Sélecteur de franchise */}
              <div className="relative w-full sm:w-44">
                <select
                  name="franchise"
                  id="franchise"
                  className="border border-orange-600 bg-transparent text-white px-6 py-2 rounded-xs w-full appearance-none focus:outline-none focus:ring-orange-500"
                >
                  <option className="bg-[#ff4500]" value="france">France</option>
                  <option className="bg-[#ff4500]" value="espagne">Espagne</option>
                  <option className="bg-[#ff4500]" value="italie">Italie</option>
                  <option className="bg-[#ff4500]" value="allemagne">Allemagne</option>
                </select>

                {/* Icône flèche */}
                <span className="absolute right-3 top-3 text-orange-500 pointer-events-none">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.21 8.27a.75.75 0 01.02-1.06z"
                      clipRule="evenodd"
                    />
                  </svg>
                </span>
              </div>

              {/* Barre de recherche */}
              <div className="w-full sm:w-64">
                <SearchBar />
              </div>
            </div>
          </div>

          {/* ===== Bannière dynamique ===== */}
          <div className="mt-4">
            {!selectedMatch ? (
              <TournamentBanner />
            ) : (
              <ResultatsBanner match={selectedMatch} />
            )}
          </div>
        </div>
      </div>

      {/* ======= SECTION 2 : Liste des matchs ======= */}
      <section className="flex-1 w-full pb-16 lg:pb-32">
        <div className="max-w-6xl px-4 py-6 mx-auto text-white">
          {selectedMatch ? (
            <MatchDetails
              match={selectedMatch}
              phase={selectedPhase}
              date={selectedDate}
              onBack={handleBack}
            />
          ) : (
            <PlayedMatch onMatchClick={handleMatchClick} />
          )}
        </div>
      </section>
    </section>
  );
}

export default ResultatsListComponent;
