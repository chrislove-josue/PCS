import React from 'react';

const TournamentHeader = ({ title, description }) => {
  return (
    <div className="mb-8">
      <h1 className="text-4xl font-bold text-white mb-2">{title}</h1>
      <p className="text-gray-300 text-lg">{description}</p>
    </div>
  );
};

export default TournamentHeader;
