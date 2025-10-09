import React from "react";
const TournamentBanner = () => {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between w-full max-w-6xl gap-6 p-6 mx-auto text-white shadow-lg bg-white/15 bg-opacity-60 rounded-lg backdrop-blur-sm">
      {/* Partie Tournoi */}
      <div className="flex-1 text-left space-y-2">
        <h3 className="text-lg font-semibold text-orange-700 uppercase md:text-3xl">
          Tournois Premier Classe Soccer
        </h3>
        <h2 className="text-2xl font-bold md:text-5xl">DU 10 AU 15 AVRIL</h2>
        <p className="text-base font-medium text-white md:text-xl">Stade Municipal de Cotonou</p>
        <p className="text-base font-medium text-white">18 équipes</p>
        <span className="inline-block px-4 py-1 text-sm font-semibold uppercase bg-green-600 rounded-md md:text-lg">
          Terminé
        </span>
      </div>

      {/* Partie Match */}
      <div className="flex-1 text-center">
        <div className="flex justify-center mb-3">
          <img
            src="/assets/images/public/logo_matchs.png"
            alt="Soccer Logo"
            className="h-24 w-24 md:h-36 md:w-36"
          />
        </div>

        <div className="flex items-center justify-center gap-4 md:gap-6 mb-2 text-base font-semibold">
          {/* Argentine */}
          <div className="flex items-center space-x-2 text-right">
            <div>
              <div className="text-sm md:text-lg">ARGENTINE</div>
              <div className="mt-1 text-xs md:text-sm">73%</div>
            </div>
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/1/1a/Flag_of_Argentina.svg"
              alt="Argentine"
              className="object-cover w-10 h-10 md:w-12 md:h-12 rounded-full"
            />
          </div>

          {/* Score */}
          <div className="text-xl font-bold md:text-3xl">3 - 2</div>

          {/* Italy */}
          <div className="flex items-center space-x-2 text-start">
            <img
              src="https://upload.wikimedia.org/wikipedia/en/0/03/Flag_of_Italy.svg"
              alt="Italy"
              className="object-cover w-10 h-10 md:w-12 md:h-12 rounded-full"
            />
            <div>
              <div className="text-sm md:text-lg">ITALY</div>
              <div className="mt-1 text-xs md:text-sm">27%</div>
            </div>
          </div>
        </div>

        <div className="text-sm font-semibold md:text-lg">17/09/2025</div>
      </div>
    </div>
  );
};

export default TournamentBanner;
