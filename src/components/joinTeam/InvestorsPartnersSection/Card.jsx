import React from 'react';
import ArrowDownIcon from '../../joinTeam/ArrowDownIcon/ArrowDownIcon';

const Card = ({ title, withBackground }) => {
  return (
    <div className={`p-4 border-2 border-[#E3DBD8] rounded-xl shadow-md flex justify-between items-center h-full w-full overflow-hidden ${withBackground ? 'relative' : ''}`}>
      {!withBackground ? (
        <div className="flex items-center w-full">
          <p className="mr-4 whitespace-normal break-words flex-grow">{title}</p>
          <ArrowDownIcon />
        </div>
      ) : (
        <div 
          className="absolute top-0 left-0 w-full h-full bg-cover bg-center rounded-xl"
          style={{ backgroundImage: `url('/assets/images/public/kids_playing.png')` }}
        />
      )}
    </div>
  );
};

export default Card;
