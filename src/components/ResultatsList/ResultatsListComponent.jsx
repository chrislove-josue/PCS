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
    <section>
      <div className="relative w-full h-screen md:h-[450px] title">
        <div className="absolute inset-0 z-0 bg-black pointer-events-none bg-opacity-60">
          <Carousel className="object-cover w-full h-full" />
        </div>
        <div className="absolute inset-0 z-0 bg-black bg-opacity-60" />
        <section className="relative z-10 max-w-5xl mx-auto">
        <div className="flex flex-col p-8 text-white">
            {/* Première section - Title */}
            <div className="grid grid-cols-1 gap-6 px-4 mb-6 sm:grid-cols-2 md:px-8">
              {/* Left side - Title */}
              <div className="flex items-center justify-start">
                <h1 className="text-2xl font-bold uppercase md:text-3xl lg:text-4xl">
                  résultats
                </h1>
              </div>

              {/* Right side - Search bar */}
              <div className="flex items-center justify-end">
                <SearchBar />
              </div>
            </div>
          </div>
          {/* Passer selectedMatch, selectedPhase, et selectedDate à TournamentBanner */}
          
          {!selectedMatch ? (
  <TournamentBanner />
) : (
  <ResultatsBanner match={selectedMatch} />
)}
          
          {/* <TournamentBanner />

<ResultatsBanner match={selectedMatch}
           phase={selectedPhase} date={selectedDate}
            /> */}
        </section>
      </div>

      <section className="bg-gradient-to-r from-black/90 to-[#752102] pb-16 lg:pb-32">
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