import React from "react";
import { NavLink } from "react-router-dom";

const PlayerItem = ({ player }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case "Gardien":
        return "bg-white/15";
      case "Statistiques":
        return "bg-muted";
      default:
        return "bg-muted";
    }
  };

  return (
    <div className="flex items-center justify-between bg-card p-3 mb-2 border-b-2">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-muted rounded-full overflow-hidden flex items-center justify-center">
          <img
            src="/assets/images/judebeligam.jpg"
            alt="Player Picture"
            className="w-full h-full object-cover"
          />
        </div>
        <NavLink to='/playerdetails'>
          <p className="text-white text-sm font-medium">{player.name}</p>
          <p className="text-muted-foreground text-xs text-white">
            {player.age}
          </p>
        </NavLink>
      </div>

      <div className="flex items-center gap-2">
        <span className="text-white text-sm">{player.status}</span>
        <button
          className={`px-3 py-1 rounded text-xs text-white ${getStatusColor(
            player.status
          )}`}
        >
          Statistiques
        </button>
      </div>
    </div>
  );
};

export default PlayerItem;
