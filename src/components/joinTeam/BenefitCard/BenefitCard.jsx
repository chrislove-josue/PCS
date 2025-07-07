import React from 'react';

const BenefitCard = ({ title, children }) => {
  return (
    <div className="relative flex flex-col items-start text-left p-4 md:p-6 border-2 mx-auto border-[#FF4500] rounded-lg shadow-md hover:shadow-lg transition duration-300 max-w-sm w-full bg-opacity-80">
    
      <div className="absolute top-2 md:top-4 left-3">
        {children}
      </div>

      
      <div className="mt-12 md:mt-14 text-sm font-serif">
        {title}
      </div>
    </div>
  );
};

export default BenefitCard;
