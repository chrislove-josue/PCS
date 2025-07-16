import React, { useState } from "react";
import TournamentBanner from "./TournamentBanner";
import Carousel from "../../ui-components/Carousel/Carousel";
import MatchSchedule from "./MatchSchedule";
import MatchDetails from "./MatchDetails";
import img1 from '../../assets/carosel1.jpg';
import img2 from '../../assets/carosel2.jpg';

function CalendarComponent() {
  const [selectedMatch, setSelectedMatch] = useState(null);

  const imageList = [img1, img2];

  return (
    <section>
      <div className="relative w-full h-screen md:h-[450px]">
        <div className="absolute inset-0 z-0 bg-black pointer-events-none bg-opacity-60">
          <Carousel images={imageList} className="object-cover w-full h-full" />
        </div>
        <div className="absolute inset-0 z-0 bg-black bg-opacity-60" />
        <section className="relative max-w-6xl mx-auto z-00">
          {/* Passer selectedMatch à TournamentBanner */}
          <TournamentBanner match={selectedMatch} />
        </section>
      </div>

      <section className="bg-gradient-to-r from-black/90 to-[#752102]">
        <div className="max-w-6xl px-4 py-6 mx-auto text-white">
          {selectedMatch ? (
            <MatchDetails
              match={selectedMatch}
              onBack={() => setSelectedMatch(null)}
            />
          ) : (
            <MatchSchedule onMatchClick={(match) => setSelectedMatch(match)} />
          )}
        </div>
      </section>
    </section>
  );
}

export default CalendarComponent;
