import React from 'react';

const FeatureCard = ({ 
  text = "Une Plateforme Innovante pour organiser et gérer des compétitions sportives.",
  bgColor = "bg-gray-900",
  textColor = "text-white"
}) => {
  return (
    <div className={`${bgColor} rounded-lg p-6 max-w-xs transition-colors duration-300`}>
      <div className="flex flex-col gap-4">
        <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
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
        <p className={`${textColor} text-sm leading-relaxed`}>
          {text}
        </p>
      </div>
    </div>
  );
};

export default FeatureCard;