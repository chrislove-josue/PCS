import React from "react";
import SoccerCard from "./soccerCard";
import { stadiums } from "../Data/DataFront";

const SoccerList = ({ setSelectedSoccer, selectedSoccer, openModal }) => {
  return (
    <div className="flex flex-wrap justify-center gap-6 w-full">
      {stadiums.map((stadium) => (
        <SoccerCard
          key={stadium.id}
          stadium={stadium}
          isSelected={selectedSoccer?.id === stadium.id}
          onSelect={() =>{
            setSelectedSoccer(stadium);
            openModal(stadium);
          }} 
        />
      ))}
    </div>
  );
};

export default SoccerList;
