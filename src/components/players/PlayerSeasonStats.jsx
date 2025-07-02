import React from 'react';

const PlayerSeasonStats = () => {
  return (
    <div className="relative bg-[#D9D9D942] bg-opacity-60 p-4 rounded-lg shadow-lg text-white max-w-lg mx-auto">
     
      <div className="bg-[#D9D9D942] p-4 rounded-lg flex justify-between items-center">
        <div>
          <h3 className="text-lg font-semibold">Saison 2024/25</h3>
          <p className="text-gray-300 text-sm">Matchs Officiels</p>
        </div>
        <img 
          src={require('../../assets/Ball.png')} 
          alt="Chat Icon" 
          className="w-6 h-6 opacity-70 cursor-pointer"
        />
      </div>

      
      <div className="flex justify-around mt-4">
        {[
          { icon: require('../../assets/Soccer player.png'), value: '15', label: 'Matches Joués' },
          { icon: require('../../assets/Circular alarm clock tool.png'), value: '295', label: 'Minutes Jouées' },
          { icon: require('../../assets/Ball.png'), value: '35', label: 'Buts Marqués' },
          { icon: require('../../assets/Football.png'), value: '11', label: 'Passes Décisives' },
          { icon: require('../../assets/Cards.png'), value: '1', label: 'Carton Jaune' }
        ].map((stat, index) => (
          <div key={index} className="flex flex-col items-center">
            <div className="bg-white p-3 rounded-full flex items-center justify-center">
              <img src={stat.icon} alt={stat.label} className="w-8 h-8" />
            </div>
            <p className="text-xl font-bold mt-2 text-white">{stat.value}</p>
            <p className="text-xs text-white text-center">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PlayerSeasonStats;
