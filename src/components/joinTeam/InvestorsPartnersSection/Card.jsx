import React from 'react';
import ArrowDownIcon from '../../joinTeam/ArrowDownIcon/ArrowDownIcon';

const Card = ({ title, withBackground }) => {
  return (
    <div className={`p-4 border-2 border-[#E3DBD8] rounded-xl shadow-md flex justify-between items-center h-full w-full overflow-hidden ${withBackground ? 'relative' : ''}`}>
      {!withBackground ? (
        <div className="flex items-center w-full text-sm subtitle">
          <p className="flex-grow px-4 leading-8 break-words whitespace-normal">{title}</p>
          <ArrowDownIcon />
        </div>
      ) : (
        <div 
          className="absolute top-0 left-0 w-full h-full bg-center bg-cover rounded-xl"
          style={{ backgroundImage: `url('/assets/images/public/kids_playing.png')` }}
        />
      )}
    </div>
  );
};

export default Card;
