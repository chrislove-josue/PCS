import React, { useState } from "react";
import TournamentBanner from "./TournamentBanner";
import Carousel from "../../ui-components/Carousel/Carousel";
import PlayedMatch from "./PlayedMatch";
import MatchDetails from "./MatchDetails";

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
      <div className="relative w-full h-screen md:h-[450px]">
        <div className="absolute inset-0 z-0 bg-black pointer-events-none bg-opacity-60">
          <Carousel className="object-cover w-full h-full" />
        </div>
        <div className="absolute inset-0 z-0 bg-black bg-opacity-60" />
        <section className="relative z-10 max-w-6xl mx-auto">
          {/* Passer selectedMatch, selectedPhase, et selectedDate à TournamentBanner */}
          <TournamentBanner match={selectedMatch}
           phase={selectedPhase} date={selectedDate}
            />
        </section>
      </div>

      <section className="bg-gradient-to-r from-black/90 to-[#752102]">
        <div className="max-w-6xl px-4 py-6 mx-auto text-white">
          {selectedMatch ? (
            <MatchDetails
              match={selectedMatch}
              // phase={selectedPhase}
              // date={selectedDate}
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