import React from "react";

const MatchTournamentBanner = () => {
  return (
    <div className="flex flex-col items-center justify-between w-full max-w-5xl gap-6 p-6 mx-auto text-white rounded-lg shadow-lg title bg-white/15 bg-opacity-60 md:flex-row">
      {/* Partie Tournoi */}
      <div className="flex-1 text-left">
        <h3 className="mb-1 text-xl font-semibold text-orange-700 uppercase md:text-3xl">
          Tournois Premier Classe Soccer
        </h3>
        <h2 className="mb-2 text-3xl font-semibold md:text-6xl">
          DU 10 AU 15 AVRIL
        </h2>
        <p className="text-lg font-medium text-white md:text-2xl">Stade Municipal de Cotonou</p>
        <p className="mb-3 text-lg font-medium text-white">18 équipes</p>
        <span className="inline-block px-4 py-1 text-lg font-semibold uppercase bg-green-600 rounded-md md:text-xl">
          terminé
        </span>
      </div>

      {/* Partie Match */}
      <div className="flex-1 text-center">
        {/* Logo */}
        <div className="flex justify-center mb-3">
          <img
            src="/assets/images/public/logo_matchs.png"
            alt="Soccer Logo"
            className="mx-auto h-36 w-36"
          />
        </div>

        {/* Match */}
        <div className="flex items-center justify-center gap-6 mb-1 text-lg font-semibold">
          {/* Argentine */}
          <div className="flex items-center space-x-2 text-right">
            <div >
              <div className="text-lg">ARGENTINE</div>
              <div className="mt-1 text-sm ">73%</div>
            </div>

            <img
              src="https://upload.wikimedia.org/wikipedia/commons/1/1a/Flag_of_Argentina.svg"
              alt="Argentine"
              className="object-cover w-12 h-12 mx-auto mt-1 border rounded-full"
            />
          </div>

          {/* Score */}
          <div className="text-3xl font-bold">
            1 - <span className="">2</span>
          </div>

          {/* Italy */}
          <div className="flex items-center space-x-2 text-end">
            <img
              src="https://upload.wikimedia.org/wikipedia/en/0/03/Flag_of_Italy.svg"
              alt="Italy"
              className="object-cover w-12 h-12 mx-auto mt-1 border rounded-full"
            />
            <div >
              <div className="text-lg">ITALY</div>
              <div className="mt-1 text-sm ">27%</div>
            </div>
          </div>
        </div>

        <div className="pl-6 mt-2 text-lg font-semibold md:text-xl">17/09/2025</div>
      </div>
    </div>
  );
};

export default MatchTournamentBanner;
