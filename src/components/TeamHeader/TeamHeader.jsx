import React from "react";
import realLogo from "../../assets/realLogo.png";

const TeamHeader = () => {
  return (
    <div className="flex flex-wrap md:flex-nowrap items-center justify-between bg-gradient-to-br bg-white/10 p-6 rounded-lg shadow-lg mb-4 gap-6">

      <div className="w-24 h-24 sm:w-28 sm:h-28 md:w-32 md:h-32 rounded-lg border-[3px] border-orange-500 overflow-hidden bg-white flex items-center justify-center mx-auto md:mx-0">
        <img
          src={realLogo}
          alt="Real Madrid"
          className="w-full h-full object-contain"
        />
      </div>

      <div className="flex-1 items-center text-center md:text-left min-w-[250px]">
        <h1 className="text-white text-xl sm:text-2xl font-bold">Réal Madrid</h1>
        <p className="text-gray-400 text-sm mb-4">2eme au classement de la Liga</p>

        <div className="flex flex-wrap justify-center md:justify-start gap-4 text-sm">
          <div>
            <span className="text-gray-400 block mb-1">Saison</span>
            <select className="w-40 bg-white/10 border border-gray-600 text-white rounded px-3 py-2">
              <option>2024–2025</option>
            </select>
          </div>
          <div>
            <span className="text-gray-400 block mb-1">Compétition</span>
            <select className="w-40 bg-white/10 border border-gray-600 text-white rounded px-3 py-2">
              <option>Toutes</option>
            </select>
          </div>
        </div>
      </div>

      <div className="text-center md:text-right min-w-[200px]">
        <h2 className="text-white font-semibold text-lg mb-1">Prochain Match</h2>
        <p className="text-gray-300 text-sm">
          VS <span className="text-orange-500 font-medium">Barca</span>
        </p>
        <p className="text-gray-400 text-sm">12/05/2025 à 19H00</p>
      </div>
    </div>
  );
};

export default TeamHeader;
