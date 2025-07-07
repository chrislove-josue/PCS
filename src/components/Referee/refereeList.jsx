import React from "react";
import RefereeCard from "./refereeCard";
import { referees } from "../Data/DataFront"; 

const RefereeList = ({ setSelectedReferee, selectedReferee, openModal }) => {
  return (
    <div className="flex flex-wrap justify-center gap-6">
      {referees.map((referee) => (
        <RefereeCard
          key={referee.id}
          referee={referee}
          isSelected={selectedReferee?.id === referee.id}
          onSelect={() => {
            setSelectedReferee(referee); 
            openModal(referee);  // Open modal when a referee is selected
          }}
        />
      ))}
    </div>
  );
};

export default RefereeList;
