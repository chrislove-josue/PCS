import React from 'react';
import ellipse72 from '../../assets/Ellipse 72.png';
import ellipse75 from '../../assets/Ellipse 75.png';


const PlayerStatsCard = () => {
  
  const stats = [
    { value: "26", label: "Ans", icon: ellipse72, iconType: 'image', extra: "France" },
    { value: "78", label: "Kgs", icon: "ATT", iconType: 'text', extra: "Position" },
    { value: "185", label: "Cms", icon: "7", iconType: 'text', extra: "Dosard" },
    { value: "78,5", label: "Endurance", icon: ellipse75, iconType: 'image', extra: "Équipe" }
  ];

  return (
    <div className="bg-[#D9D9D942] bg-opacity-60 p-4 rounded-lg shadow-lg max-w-lg mx-auto text-white">
      
      <div className="bg-[#D9D9D942] p-4 rounded-t-lg w-full text-center">
        <h3 className="text-xl font-bold">Kylian Mbappé</h3>
      </div>

     
      <div className="grid grid-cols-4 gap-4 mt-3">
        {stats.map((stat, index) => (
          <div key={index} className="flex flex-col items-center">
            <p className="text-2xl font-bold text-[#FF4500]">{stat.value}</p>
            <p className="text-sm">{stat.label}</p>
            {stat.iconType === 'text' ? (
              <div className="bg-gray-700 text-white flex items-center justify-center rounded-full w-10 h-10 mt-2">
                {stat.icon}
              </div>
            ) : (
              <img src={stat.icon} alt={stat.label} className="w-10 h-10 mx-auto mt-2" />
            )}
            {stat.extra && <p className="text-sm mt-2">{stat.extra}</p>}
          </div>
        ))}
      </div>

      
      <div className="border-t border-white mt-4 pt-2 text-center">
        <p className="text-sm">Né le 29 Novembre 1988</p>
      </div>
    </div>
  );
};

export default PlayerStatsCard;
