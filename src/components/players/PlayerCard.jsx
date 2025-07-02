import React from 'react';
import maillotMbappe from '../../assets/maillotMbappe.svg';

const PlayerCard = ({ player, onShowProfile }) => {
  return (
    <div className="border-2 border-[#FF4500] p-2 md:p-4 rounded-lg shadow-md bg-black bg-opacity-80 flex flex-col md:flex-row">
      <div className="w-full md:w-1/2 flex justify-center items-center p-2 md:p-4">
        <img 
          src={maillotMbappe} 
          alt={player.name} 
          className="w-full max-h-48 md:max-h-none h-auto object-cover rounded-md" 
        />
      </div>

      <div className="w-full md:w-1/2 flex flex-col justify-between p-2 md:p-6 text-white">
        <div className="text-center md:text-left">
          <h3 className="text-xl md:text-2xl font-bold">{player.name}</h3>
          <p className="text-[#FF4500] text-base md:text-lg font-semibold mt-1">{player.nationality}</p>
        </div>

        <div className="flex flex-wrap justify-center gap-2 md:gap-0 md:justify-between items-center mt-3 text-base md:text-lg font-medium">
          <div className="flex flex-col items-center">
            {player.age}<br />
            <span className="text-xs md:text-sm font-light">ANS</span>
          </div>
          <div className="hidden md:block border-l-4 border-gray-500 h-10 mx-2"></div>
          <div className="flex flex-col items-center">
            {player.matches}<br />
            <span className="text-xs md:text-sm font-light">MATCHES</span>
          </div>
          <div className="hidden md:block border-l-4 border-gray-500 h-10 mx-2"></div>
          <div className="flex flex-col items-center">
            07<br />
            <span className="text-xs md:text-sm font-light">N° MAILLOT</span>
          </div>
          <div className="hidden md:block border-l-4 border-gray-500 h-10 mx-2"></div>
          <div className="flex flex-col items-center">
            {player.goals}<br />
            <span className="text-xs md:text-sm font-light">BUTS</span>
          </div>
        </div>

        <p className="mt-2 md:mt-4 text-xs md:text-sm text-gray-300 line-clamp-3">
          {player.description}
        </p>

        <div className="mt-4 md:mt-6">
          <button
            onClick={() => onShowProfile(player)}
            className="w-full md:w-auto px-4 md:px-6 py-2 md:py-3 bg-white text-black font-semibold rounded-lg shadow-lg hover:bg-gray-300 transition text-sm md:text-base"
          >
            Voir plus
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard; //recupère 