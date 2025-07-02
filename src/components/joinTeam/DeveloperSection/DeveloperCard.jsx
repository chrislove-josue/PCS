import React from 'react';
import ArrowDownIcon from '../ArrowDownIcon/ArrowDownIcon';

const DeveloperCard = ({ text }) => {
  return (
    <div className="flex items-center p-4 border border-orange-500 rounded-lg shadow-lg bg-[#1e1e1e] text-white w-full">
      <ArrowDownIcon />
      <p className="ml-4">{text}</p>
    </div>
  );
};

export default DeveloperCard;
