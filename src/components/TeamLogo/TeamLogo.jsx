import React from 'react';

const TeamLogo = ({ src, alt, className = "" }) => {
  return (
    <div className={`w-8 h-8 rounded-full flex items-center justify-center overflow-hidden ${className}`}>
      {src ? (
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      ) : (
        <span className="text-white text-sm font-bold">{alt.charAt(0)}</span>
      )}
    </div>
  );
};

export default TeamLogo;
