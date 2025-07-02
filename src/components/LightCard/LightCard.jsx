import React from 'react';

const LightCard = ({ 
  text = "Des Commissions sur les Ventes et Reventes de Joueurs avec une prise en charge financière minimale."
}) => {
  return (
    <div className="bg-red-50 rounded-3xl p-6 max-w-xl flex items-center justify-between">
      <p className="text-gray-600 text-sm leading-relaxed pr-4">
        {text}
      </p>
      <div className="w-12 h-12 bg-orange-500 rounded-full flex-shrink-0 flex items-center justify-center">
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          className="w-6 h-6 text-white"
          fill="none" 
          viewBox="0 0 24 24" 
          stroke="currentColor"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M19 14l-7 7m0 0l-7-7m7 7V3" 
          />
        </svg>
      </div>
    </div>
  );
};

export default LightCard;