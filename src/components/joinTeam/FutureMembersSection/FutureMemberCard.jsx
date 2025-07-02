import React from 'react';
import ArrowDownIcon from '../ArrowDownIcon/ArrowDownIcon';

const FutureMemberCard = ({ text }) => {
  return (
    <div className="relative bg-[#1e1e1e] text-white p-6 rounded-lg border border-orange-500 shadow-lg w-full flex flex-col items-start">
     
      <div className="absolute top-4 left-4">
        <ArrowDownIcon />
      </div>

     
      <p className="mt-16 text-left">
        {text}
      </p>
    </div>
  );
};

export default FutureMemberCard;
