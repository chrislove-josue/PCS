import React from 'react';

const ArrowDownIcon = () => {
  return (
    <div className="arrow-down-icon flex items-center justify-center w-12 h-12 rounded-full bg-[#FF4500] text-white">
      {/* Nouveau SVG pour la flèche */}
      <svg xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60" fill="none">
        <path d="M30 60C46.5685 60 60 46.5685 60 30C60 13.4315 46.5685 0 30 0C13.4315 0 0 13.4315 0 30C0 46.5685 13.4315 60 30 60Z" fill="#FF4500" />
        <path d="M29.2812 36.6875L24.2812 31.6875C24.0938 31.5 24 31.25 24 31C24 30.7188 24.0938 30.4688 24.2812 30.2812C24.6562 29.875 25.3125 29.875 25.6875 30.2812L29 33.5625V24C29 23.4375 29.4375 23 30 23C30.5312 23 31 23.4375 31 24V33.5625L34.2812 30.2812C34.6562 29.875 35.3125 29.875 35.6875 30.2812C36.0938 30.6562 36.0938 31.3125 35.6875 31.6875L30.6875 36.6875C30.3125 37.0938 29.6562 37.0938 29.2812 36.6875Z" fill="white" />
      </svg>
    </div>
  );
};

export default ArrowDownIcon;
