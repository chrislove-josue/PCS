import React, { useState } from "react";
import MatchBanner from "./MatchBanner";
import Carousel from "../../ui-components/Carousel/Carousel";
import MatchSchedule from "./MatchSchedule";
import MatchDetails from "./MatchDetails";
import SearchBar from "../../ui-components/SearchBar";
import MatchTournamentBanner from "./TournamentBanner";

function CalendarComponent() {
  const [selectedMatch, setSelectedMatch] = useState(null);

  return (
    <section>
      <div className="relative w-full h-screen md:h-[450px] ">
        <div className="absolute inset-0 z-0 pointer-events-none bg-black/60">
          <Carousel className="object-cover w-full h-full" />
        </div>
        <div className="absolute inset-0 z-0 mx-auto max-w-7xl" />
        <section className="relative mx-auto max-w-7xl z-00">
          <div className="flex flex-col p-8 text-white">
            {/* Première section - Title */}
            <div className="grid grid-cols-1 gap-6 px-4 mb-6 sm:grid-cols-2 md:px-8">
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

          {/* Affichage conditionnel */}
          {!selectedMatch ? (
            <MatchTournamentBanner />
          ) : (
            <MatchBanner match={selectedMatch} />
          )}
        </section>

      </div>

      <section className="bg-gradient-to-r from-black/90 to-[#752102] pb-16 lg:pb-32">
        <div className="max-w-6xl px-4 py-6 mx-auto text-white">
          {selectedMatch ? (
            <MatchDetails match={selectedMatch} onBack={() => setSelectedMatch(null)} />
          ) : (
            <MatchSchedule onMatchClick={(match) => setSelectedMatch(match)} />
          )}
        </div>
      </section>
    </section>
  );
}

export default CalendarComponent;
